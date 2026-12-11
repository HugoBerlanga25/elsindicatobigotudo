import { json, NOMBRE_RE, limpiarNombre, ofensivo, validarCargo, fechaHoy, hashIP, ipDe, dentroDelLimite, preparar } from "../_lib/comun.js";

const buscar = (db, nombre) => db.prepare("SELECT n, nombre, cargo, fecha FROM carnets WHERE nombre = ?").bind(nombre).first();

/* GET /api/carnet?nombre=@x -> su carnet */
export async function onRequestGet({ request, env }) {
  await preparar(env.DB);
  const nombre = limpiarNombre(new URL(request.url).searchParams.get("nombre"));
  if (!NOMBRE_RE.test(nombre)) return json({ error: "nombre" }, 400);
  const c = await buscar(env.DB, nombre);
  return c ? json({ carnet: c }, 200, "public, max-age=30") : json({ error: "no-existe" }, 404, "public, max-age=10");
}

/* POST /api/carnet {nombre, cargo} -> carnet nuevo, o el que ya tenía ese nombre */
export async function onRequestPost({ request, env }) {
  const db = env.DB;
  let body;
  try { body = await request.json(); } catch { return json({ error: "datos" }, 400); }
  const nombre = limpiarNombre(body?.nombre);
  if (!NOMBRE_RE.test(nombre)) return json({ error: "nombre", mensaje: "Usa tu nombre de TikTok: de 2 a 24 letras, números, puntos o guiones bajos." }, 400);
  if (ofensivo(nombre)) return json({ error: "ofensivo", mensaje: "Ese nombre no entra en el sindicato. Prueba con otro." }, 400);
  const vc = validarCargo(body?.cargo);
  if (vc.error) return json({ error: "cargo", mensaje: vc.error }, 400);

  await preparar(db);
  const existente = await buscar(db, nombre);
  if (existente) return json({ carnet: existente, nuevo: false });

  /* Anti-spam: 3 carnets nuevos por conexión cada 24 h */
  const ip = await hashIP(ipDe(request));
  if (!(await dentroDelLimite(db, "carnet/" + ip, Number(env.LIMITE_CARNETS) || 3, 864e5))) return json({ error: "limite", mensaje: "Ya has sacado 3 carnets hoy. Vuelve mañana." }, 429);

  /* El número se calcula dentro de la misma sentencia: sin huecos ni duplicados */
  const r = await db.prepare(
    "INSERT INTO carnets (n, nombre, cargo, fecha) SELECT COALESCE(MAX(n), 0) + 1, ?1, ?2, ?3 FROM carnets WHERE true ON CONFLICT (nombre) DO NOTHING"
  ).bind(nombre, vc.cargo, fechaHoy()).run();
  const carnet = await buscar(db, nombre);
  if (!carnet) return json({ error: "ocupado", mensaje: "La sede está a tope ahora mismo. Prueba otra vez en unos segundos." }, 503);
  return json({ carnet, nuevo: r.meta.changes > 0 }, r.meta.changes > 0 ? 201 : 200);
}

export const onRequest = () => json({ error: "metodo" }, 405);
