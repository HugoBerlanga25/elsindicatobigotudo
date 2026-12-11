import { json, POR_PAGINA, preparar } from "../_lib/comun.js";

/* GET /api/muro            -> total y la última página (los más recientes)
   GET /api/muro?pagina=0   -> nº 1 a 100 (los primeros), y así sucesivamente */
export async function onRequestGet({ request, env }) {
  const db = env.DB;
  await preparar(db);
  const total = (await db.prepare("SELECT COUNT(*) AS c FROM carnets").first("c")) || 0;
  const ultima = Math.max(0, Math.floor((total - 1) / POR_PAGINA));
  const q = new URL(request.url).searchParams.get("pagina");
  const pagina = q === null ? ultima : Math.max(0, Math.min(ultima, parseInt(q, 10) || 0));
  const { results } = await db.prepare("SELECT n, nombre, cargo, fecha FROM carnets WHERE n > ? AND n <= ? ORDER BY n").bind(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA).all();
  return json({ total, pagina, ultima, porPagina: POR_PAGINA, carnets: results }, 200, "public, max-age=15");
}
export const onRequest = () => json({ error: "metodo" }, 405);
