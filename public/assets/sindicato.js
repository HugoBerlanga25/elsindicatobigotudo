/* =========================================================
   El Sindicato Bigotudo: récords para los juegos
   Uso en cualquier juego:
     const rec = Sindicato.records({ juego: "snake-bigotudo", titulo: "Snake bigotudo",
                                     unidad: "puntos", orden: "mayor", donde: "#records" });
     rec.guardar(puntos);   // al terminar cada partida
   orden: "mayor" (más es mejor) o "menor" (menos es mejor, p. ej. segundos)
   ========================================================= */
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const leer = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const num4 = (n) => String(n).padStart(4, "0");

  const CSS = `
  .sbr{--red:#ff2b2b;--ink:#f3e7df;--mut:#a99a95;--line:#3a1517;font:16px/1.5 "Chakra Petch",system-ui,sans-serif;color:var(--ink);background:linear-gradient(160deg,#1c0b0d,#080404);border:1px solid var(--line);padding:20px;max-width:520px}
  .sbr h3{margin:0 0 4px;font:900 30px/1 "Big Shoulders Display",Impact,sans-serif;text-transform:uppercase}
  .sbr .tu{color:var(--mut);margin:0 0 14px}.sbr .tu b{color:var(--red);font:900 24px "Big Shoulders Display",Impact,sans-serif}
  .sbr .aviso{min-height:1.5em;margin:0 0 12px;font-weight:600}
  .sbr .aviso.top{color:var(--red);text-shadow:0 0 12px rgba(255,43,43,.6)}
  .sbr ol{list-style:none;margin:0 0 16px;padding:0;border-top:1px solid var(--line)}
  .sbr li{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:baseline;padding:8px 2px;border-bottom:1px solid var(--line)}
  .sbr li .p{font:900 22px "Big Shoulders Display",Impact,sans-serif;color:var(--mut)}
  .sbr li:first-child .p{color:#ffcf66}
  .sbr li .q{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sbr li .q small{color:var(--mut);margin-left:6px}
  .sbr li .v{font:800 20px "Big Shoulders Display",Impact,sans-serif;white-space:nowrap}
  .sbr li.yo{background:rgba(255,43,43,.12)}
  .sbr .vacio{color:var(--mut);padding:10px 0 16px}
  .sbr .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
  .sbr button{min-height:46px;padding:0 20px;border:0;background:var(--red);color:#000;font:700 15px "Chakra Petch",sans-serif;cursor:pointer;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
  .sbr button:focus-visible,.sbr a:focus-visible{outline:2px solid var(--red);outline-offset:3px}
  .sbr a{color:var(--ink)}
  .sbr .sin{color:var(--mut);font-size:14px;margin:12px 0 0}
  .sbr textarea{width:100%;margin-top:10px;min-height:80px;background:#000;color:var(--ink);border:1px solid var(--line);font:14px "Chakra Petch",sans-serif;padding:8px}`;

  function records(op) {
    const juego = op.juego, titulo = op.titulo || op.juego, unidad = op.unidad || "puntos", orden = op.orden === "menor" ? "menor" : "mayor";
    const fmt = op.formato || ((v) => Number(v).toLocaleString("es-ES"));
    const mejor = (a, b) => (b == null ? true : orden === "menor" ? a < b : a > b);
    const clave = "sb-rec-" + juego;
    const carnet = leer("sb-carnet");
    let top = [];

    if (!document.getElementById("sbr-css")) { const st = document.createElement("style"); st.id = "sbr-css"; st.textContent = CSS; document.head.appendChild(st); }
    const caja = typeof op.donde === "string" ? document.querySelector(op.donde) : op.donde;
    caja.innerHTML = `<section class="sbr" aria-label="Récords de ${esc(titulo)}">
      <h3>Récords</h3>
      <p class="tu">Tu mejor marca: <b data-tu>Sin jugar</b></p>
      <p class="aviso" data-aviso role="status"></p>
      <div data-top><p class="vacio">Cargando ranking...</p></div>
      <div class="row"><button type="button" data-reto>Copiar reto</button></div>
      <div data-copia></div>
      <p class="sin">Para salir en el ranking solo necesitas tu usuario de TikTok.</p>
    </section>`;
    const $ = (s) => caja.querySelector(s);

    function pintarTu() { const m = leer(clave); $("[data-tu]").textContent = m == null ? "Sin jugar" : `${fmt(m)} ${unidad}`; }
    function pintarTop() {
      if (!top.length) { $("[data-top]").innerHTML = `<p class="vacio">Nadie ha marcado todavía. El primero se queda el trono.</p>`; return; }
      $("[data-top]").innerHTML = `<ol>${top.map((r, i) => `<li class="${(carnet && r.nombre === carnet.nombre) || r.nombre === (localStorage.getItem("sb-usuario") || "-") ? "yo" : ""}"><span class="p">${i + 1}</span><span class="q">${esc(r.nombre)}${r.n != null ? `<small>Nº ${num4(r.n)}</small>` : ""}</span><span class="v">${esc(fmt(r.puntos))}</span></li>`).join("")}</ol>`;
    }
    function aviso(t, destacado) { const a = $("[data-aviso]"); a.textContent = t; a.className = "aviso" + (destacado ? " top" : ""); }

    fetch("/api/record?juego=" + encodeURIComponent(juego) + "&v=" + Date.now()).then((r) => r.json()).then((d) => { top = d.top || []; pintarTop(); }).catch(() => { $("[data-top]").innerHTML = `<p class="vacio">El ranking no responde ahora mismo.</p>`; });
    pintarTu();

    $("[data-reto]").addEventListener("click", async () => {
      const m = leer(clave);
      const url = location.origin + location.pathname;
      const txt = m == null
        ? `Te reto a ${titulo} en El Sindicato Bigotudo. A ver cuánto haces: ${url}`
        : `He hecho ${fmt(m)} ${unidad} en ${titulo} de El Sindicato Bigotudo. ¿Quién me supera? ${url}`;
      try { await navigator.clipboard.writeText(txt); aviso("Reto copiado. Pégalo en los comentarios del vídeo."); }
      catch (e) { $("[data-copia]").innerHTML = `<textarea readonly aria-label="Texto del reto">${esc(txt)}</textarea>`; $("[data-copia] textarea").select(); aviso("Copia este texto y pégalo en TikTok."); }
    });

    async function guardar(puntos) {
      puntos = Number(puntos); if (!Number.isFinite(puntos)) return;
      const previo = leer(clave);
      if (!mejor(puntos, previo)) { aviso(`${fmt(puntos)} ${unidad}. Tu récord sigue en ${fmt(previo)}.`); return; }
      escribir(clave, puntos); pintarTu();
      aviso(`Nuevo récord personal: ${fmt(puntos)} ${unidad}`, true);
      if (!carnet) return;
      try {
        const r = await fetch("/api/record", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ juego, nombre: carnet.nombre, puntos, orden }) });
        const d = await r.json();
        if (d.top) { top = d.top; pintarTop(); }
        if (d.posicion) aviso(d.posicion === 1 ? `Nuevo récord del sindicato: ${fmt(puntos)} ${unidad}` : `Nuevo récord: vas el ${d.posicion}º del ranking`, true);
        else if (d.mensaje) aviso(d.mensaje);
      } catch (e) {}
    }
    return { guardar, mejor: () => leer(clave) };
  }

  window.Sindicato = { records };
})();
