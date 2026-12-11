import { json, NOMBRE_RE, limpiarNombre, fechaHoy, hashIP, ipDe, dentroDelLimite, ofensivo, preparar } from "../_lib/comun.js";

const SLUG_RE = /^[a-z0-9-]{2,48}$/;
const TOP = 10;

async function top(db, juego) {
  const orden = (await db.prepare("SELECT orden FROM juegos WHERE juego = ?").bind(juego).first("orden")) || null;
  if (!orden) return { orden: "mayor", top: [] };
  const { results } = await db.prepare(`SELECT nombre, n, puntos, fecha FROM records WHERE juego = ? ORDER BY puntos ${orden === "menor" ? "ASC" : "DESC"}, fecha ASC LIMIT ${TOP}`).bind(juego).all();
  return { orden, top: results };
}

/* GET  /api/record?juego=slug                       -> top 10 del juego */
export async function onRequestGet({ request, env }) {
  const juego = new URL(request.url).searchParams.get("juego") ?? "";
  if (!SLUG_RE.test(juego)) return json({ error: "juego" }, 400);
  await preparar(env.DB);
  return json(await top(env.DB, juego), 200, "public, max-age=10");
}

/* POST /api/record {juego, nombre, puntos, orden} -> guarda la marca si mejora la de esa persona (basta el usuario de TikTok) */
export async function onRequestPost({ request, env }) {
  const db = env.DB;
  let b;
  try { b = await request.json(); } catch { return json({ error: "datos" }, 400); }
  const juego = String(b?.juego ?? "");
  const nombre = limpiarNombre(b?.nombre);
  const puntos = Number(b?.puntos);
  if (!SLUG_RE.test(juego) || !Number.isFinite(puntos) || puntos < 0 || puntos > 1e9) return json({ error: "datos" }, 400);
  if (!NOMBRE_RE.test(nombre)) return json({ error: "nombre", mensaje: "Escribe tu usuario de TikTok (letras, números, puntos o guiones bajos)." }, 400);
  if (ofensivo(nombre)) return json({ error: "nombre", mensaje: "Ese nombre no pasa el filtro de la asamblea." }, 400);

  await preparar(db);
  const ip = await hashIP(ipDe(request));
  if (!(await dentroDelLimite(db, "record/" + ip, 60, 36e5))) return json({ error: "limite", mensaje: "Demasiados intentos. Descansa un rato." }, 429);

  /* El primero que guarda en un juego decide si gana el menor (tiempos) o el mayor (puntos) */
  await db.prepare("INSERT OR IGNORE INTO juegos (juego, orden) VALUES (?, ?)").bind(juego, b?.orden === "menor" ? "menor" : "mayor").run();
  const orden = await db.prepare("SELECT orden FROM juegos WHERE juego = ?").bind(juego).first("orden");
  const n = await db.prepare("SELECT n FROM carnets WHERE nombre = ?").bind(nombre).first("n");
  const mejor = orden === "menor" ? "excluded.puntos < records.puntos" : "excluded.puntos > records.puntos";
  await db.prepare(
    `INSERT INTO records (juego, nombre, n, puntos, fecha) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (juego, nombre) DO UPDATE SET puntos = excluded.puntos, fecha = excluded.fecha, n = excluded.n WHERE ${mejor}`
  ).bind(juego, nombre, n ?? null, puntos, fechaHoy()).run();
  const r = await top(db, juego);
  const posicion = r.top.findIndex((x) => x.nombre === nombre) + 1;
  return json({ ...r, posicion });
}
export const onRequest = () => json({ error: "metodo" }, 405);
