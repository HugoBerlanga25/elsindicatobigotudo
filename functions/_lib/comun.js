/* Código común de la API del sindicato (Cloudflare Pages Functions + base de datos D1) */
import SEMILLA from "./semilla.json";

export function json(data, status = 200, cache = "no-store") {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache },
  });
}

/* Nombres como los de TikTok: letras, números, punto y guion bajo */
export const NOMBRE_RE = /^@[a-z0-9._]{2,24}$/;
export function limpiarNombre(raw) {
  let n = String(raw ?? "").trim().toLowerCase().replace(/\s+/g, "");
  if (!n.startsWith("@")) n = "@" + n;
  return n;
}

const MALAS = ["puta", "puto", "maricon", "marica", "nazi", "hitler", "polla", "coño", "zorra", "subnormal", "retrasad", "negrata", "sudaca", "violad", "pedofil", "follar", "mierda", "gilipoll", "cabron", "fuck", "nigg", "niga", "nlgg", "negrat", "fag", "whore", "porn", "sexo", "pene", "vagina"];
const LEET = { 0: "o", 1: "i", 2: "z", 3: "e", 4: "a", 5: "s", 6: "g", 7: "t", 8: "b", 9: "g", "$": "s", "!": "i", "|": "l" };
const desleet = (t) => t.replace(/[0-9$!|]/g, (c) => LEET[c]);
export const ofensivo = (n) => {
  const base = n.replace(/[@._]/g, "");
  const plano = desleet(base), sinNum = base.replace(/[0-9]/g, "");
  return MALAS.some((w) => plano.includes(w) || sinNum.includes(w) || plano.replace(/l/g, "i").includes(w));
};

/* Cargo libre: lo escribe cada afiliado */
export const CARGO_DEFECTO = "Afiliado raso";
const CARGO_RE = /^[\p{L}\p{N} .,'¡!¿?&()-]{2,28}$/u;
const sinAcentos = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const PALABRAS_MALAS = ["puta", "puto", "maricon", "marica", "nazi", "hitler", "polla", "coño", "zorra", "subnormal", "retrasad", "negrata", "sudaca", "violad", "pedofil", "follad", "follar", "mierda", "gilipoll", "cabron", "fuck", "nigg", "niga", "fag", "whore", "porn", "sexo", "pene", "vagina", "chupa", "mamon"];
/* En textos libres se mira palabra a palabra, para no bloquear "disputa" o "reconocido" */
export function ofensivoTexto(t) {
  const plano = desleet(sinAcentos(t));
  const palabras = plano.split(/[^a-zñ]+/).filter(Boolean);
  const junto = plano.replace(/[^a-zñ]/g, "");
  return palabras.some((w) => PALABRAS_MALAS.some((m) => w.startsWith(m))) || ["hijodeputa", "hdp"].some((m) => junto.includes(m));
}
/* Devuelve {cargo} o {error} */
export function validarCargo(raw) {
  const c = String(raw ?? "").trim().replace(/\s+/g, " ");
  if (!c) return { cargo: CARGO_DEFECTO };
  if (!CARGO_RE.test(c)) return { error: "De 2 a 28 caracteres: letras, números, espacios y signos básicos." };
  if (sinAcentos(c).replace(/[^a-z]/g, "").includes("fundador")) return { error: "Ese cargo está reservado para Hugo. Elige otro." };
  if (ofensivoTexto(c)) return { error: "Ese cargo no entra en el sindicato. Prueba con otro." };
  return { cargo: c };
}


export function fechaHoy() {
  return new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date());
}

export async function hashIP(ip) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("sb-sal-2026-" + (ip || "?")));
  return [...new Uint8Array(d)].slice(0, 10).map((b) => b.toString(16).padStart(2, "0")).join("");
}
export const ipDe = (request) => request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "";

export const POR_PAGINA = 100;
export const FUNDADOR = { n: 1, nombre: "@hugo.bigotudo", cargo: "Fundador", fecha: "09/12/2026" };

/* Crea las tablas la primera vez y mete los datos que venían de Netlify */
let listo = null;
export function preparar(db) {
  if (!listo) listo = (async () => {
    await db.batch([
      db.prepare("CREATE TABLE IF NOT EXISTS carnets (n INTEGER PRIMARY KEY, nombre TEXT NOT NULL UNIQUE, cargo TEXT NOT NULL, fecha TEXT NOT NULL)"),
      db.prepare("CREATE TABLE IF NOT EXISTS juegos (juego TEXT PRIMARY KEY, orden TEXT NOT NULL)"),
      db.prepare("CREATE TABLE IF NOT EXISTS records (juego TEXT NOT NULL, nombre TEXT NOT NULL, n INTEGER, puntos REAL NOT NULL, fecha TEXT NOT NULL, PRIMARY KEY (juego, nombre))"),
      db.prepare("CREATE INDEX IF NOT EXISTS records_puntos ON records (juego, puntos)"),
      db.prepare("CREATE TABLE IF NOT EXISTS limites (clave TEXT PRIMARY KEY, desde INTEGER NOT NULL, n INTEGER NOT NULL)"),
    ]);
    const hay = await db.prepare("SELECT COUNT(*) AS c FROM carnets").first("c");
    if (hay === 0) {
      const carnets = SEMILLA.carnets.length ? SEMILLA.carnets : [FUNDADOR];
      const ops = carnets.map((c) => db.prepare("INSERT OR IGNORE INTO carnets (n, nombre, cargo, fecha) VALUES (?, ?, ?, ?)").bind(c.n, c.nombre, c.cargo, c.fecha));
      for (const [juego, r] of Object.entries(SEMILLA.records)) {
        ops.push(db.prepare("INSERT OR IGNORE INTO juegos (juego, orden) VALUES (?, ?)").bind(juego, r.orden));
        for (const x of r.top) ops.push(db.prepare("INSERT OR IGNORE INTO records (juego, nombre, n, puntos, fecha) VALUES (?, ?, ?, ?, ?)").bind(juego, x.nombre, x.n ?? null, x.puntos, x.fecha));
      }
      await db.batch(ops);
    }
  })().catch((e) => { listo = null; throw e; });
  return listo;
}

/* Límite de peticiones por persona (por IP, guardada solo como hash). Devuelve false si se ha pasado. */
export async function dentroDelLimite(db, clave, max, ventanaMs) {
  const ahora = Date.now();
  const n = await db.prepare(
    `INSERT INTO limites (clave, desde, n) VALUES (?1, ?2, 1)
     ON CONFLICT (clave) DO UPDATE SET
       n = CASE WHEN ?2 - desde > ?3 THEN 1 ELSE n + 1 END,
       desde = CASE WHEN ?2 - desde > ?3 THEN ?2 ELSE desde END
     RETURNING n`
  ).bind(clave, ahora, ventanaMs).first("n");
  return n <= max;
}
