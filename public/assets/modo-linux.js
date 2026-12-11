/* =========================================================
   El Sindicato Bigotudo: MODO LINUX (conquista)
   Uso: <script src="/assets/modo-linux.js"></script>
        ModoLinux.lanzar(botonQueVuelveElFoco)
   Para escapar: salir de Vim con :q! y luego la contraseña "soyunbigotudo".
   ========================================================= */
(function () {
  const CSS = 'body.apagando{animation:apagar .55s cubic-bezier(.7,0,.84,0) forwards}\n@keyframes apagar{0%{transform:scale(1,1);filter:brightness(1)}40%{transform:scale(1,.006);filter:brightness(4)}70%{transform:scale(.25,.006);filter:brightness(6)}100%{transform:scale(0,0);filter:brightness(8)}}\nbody.encendiendo{animation:encender .5s cubic-bezier(.16,1,.3,1) forwards}\n@keyframes encender{0%{transform:scale(0,.006);filter:brightness(6)}45%{transform:scale(1,.006);filter:brightness(4)}100%{transform:scale(1,1);filter:brightness(1)}}\n#mlcapa #term{position:fixed;inset:0;z-index:40;display:none;flex-direction:column;background:#050505;color:#d8d8d8;font:15px/1.45 var(--mono)}\n#mlcapa #term::after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px);mix-blend-mode:overlay}\n#mlcapa #reloj{position:fixed;top:30px;right:12px;display:none;z-index:45;font:700 13px var(--mono);color:#ffcf3a;background:#000;padding:2px 8px;border:1px solid #333}\n#mlcapa #pantalla{flex:1;overflow:auto;padding:14px 14px 8px;white-space:pre-wrap;word-break:break-word;cursor:text}\n#mlcapa #pantalla .ok{color:#5fd75f}\n#mlcapa .r{color:var(--red)}\n#mlcapa .y{color:#ffcf3a}\n#mlcapa .c{color:#5fafff}\n#mlcapa .m{color:#888}\n#mlcapa .prompt{color:#5fd75f}\n#mlcapa .prompt b{color:#5fafff;font-weight:400}\n#mlcapa #linea .cursor,#mlcapa #vimcmd .cursor{display:inline-block;width:.6em;background:#d8d8d8;color:#000;animation:parp 1s steps(1) infinite}\n@keyframes parp{50%{background:transparent;color:inherit}}\n#mlcapa #entrada{position:fixed;left:-9999px;top:0;opacity:0;width:1px;height:1px}\n#mlcapa #vim{position:fixed;inset:0;z-index:41;display:none;flex-direction:column;background:#0b0b0b;color:#d0d0d0;font:15px/1.45 var(--mono)}\n#mlcapa #vimbuf{flex:1;overflow:hidden;padding:6px 0 0}\n#mlcapa #vimbuf div{white-space:pre;padding:0 10px;min-height:1.45em}\n#mlcapa #vimbuf .n{display:inline-block;width:3.2ch;text-align:right;color:#666;margin-right:1ch}\n#mlcapa #vimbuf .til{color:#5f87ff}\n#mlcapa #vimbuf .cm{color:#6c9}\n#mlcapa #vimbuf .cur{background:#d0d0d0;color:#000}\n#mlcapa #vimestado{display:flex;justify-content:space-between;background:#303030;color:#e4e4e4;padding:0 10px}\n#mlcapa #vimestado b{font-weight:400;color:#ffcf3a}\n#mlcapa #vimcmd{min-height:1.45em;padding:0 10px;white-space:pre-wrap}\n#mlcapa #vimcmd.err{color:#fff;background:#b00010;display:inline-block}\n#mlcapa #vimcmd.taunt{color:#ffcf3a}\n#mlcapa #pista{position:absolute;right:12px;bottom:76px;max-width:min(360px,80vw);background:#1a1400;border:1px solid #ffcf3a;color:#ffcf3a;font:700 13px/1.4 var(--mono);padding:8px 12px;display:none;z-index:3}\n#mlcapa .teclas{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px;background:#161616;border-top:1px solid #2a2a2a}\n#mlcapa .teclas .et{flex:0 0 auto;color:#888;font:700 12px var(--mono);padding:0 4px}\n#mlcapa .teclas button.cmd{background:#13250f;border-color:#2f5a25;color:#8fe07a}\n#mlcapa .teclas button{flex:1 1 70px;padding:10px 0;background:#262626;color:#e4e4e4;border:1px solid #3a3a3a;border-radius:6px;font:700 15px var(--mono)}\n#mlcapa #nano{position:fixed;inset:0;z-index:41;display:none;flex-direction:column;background:#0b0b0b;color:#d0d0d0;font:15px/1.45 var(--mono)}\n#mlcapa #nanotop{display:flex;justify-content:space-between;background:#d0d0d0;color:#000;padding:0 10px}\n#mlcapa #nanobuf{flex:1;overflow:hidden;padding:4px 10px;white-space:pre}\n#mlcapa #nanobuf .cur{background:#d0d0d0;color:#000}\n#mlcapa #nanomsg{text-align:center;min-height:1.45em}\n#mlcapa #nanomsg span{background:#d0d0d0;color:#000;padding:0 6px}\n#mlcapa .nanoat{display:grid;grid-template-columns:repeat(5,1fr);padding:0 10px}\n#mlcapa .nanoat b{background:#d0d0d0;color:#000;font-weight:400;margin-right:6px}\n#mlcapa #fuga{position:fixed;inset:0;z-index:60;display:none;place-items:center;background:rgba(0,0,0,.82);padding:20px}\n#mlcapa #fuga .caja{background:#0d0606;border:1px solid var(--line);border-top:6px solid var(--red);padding:28px;max-width:440px;width:100%;text-align:center}\n#mlcapa #fuga h2{font:900 56px/.9 "Big Shoulders Display";text-transform:uppercase;margin:0 0 8px}\n#mlcapa #fuga .tiempo{font:700 40px var(--mono);color:var(--red);margin:6px 0}\n#mlcapa #fuga p{color:var(--mut);margin:0 0 18px}\n#mlcapa #fuga form{display:flex;gap:8px}\n#mlcapa #fuga input{flex:1;background:#000;border:1px solid var(--line);color:var(--ink);padding:12px;font:16px "Chakra Petch"}\n#mlcapa #fuga button{background:var(--red);border:0;color:#fff;font:900 20px "Big Shoulders Display";text-transform:uppercase;padding:0 18px}\n#mlcapa #fuga .volver{display:block;width:100%;margin-top:12px;background:transparent;border:1px solid var(--line);color:var(--ink);padding:10px}\n@media (prefers-reduced-motion:reduce){body.apagando,body.encendiendo{animation-duration:.01s}\n#mlcapa #linea .cursor{animation:none}}\nhtml.ml-activo body>*:not(#mlcapa){display:none!important}\nhtml.ml-activo,html.ml-activo body{overflow:hidden!important;background:#000}\n#mlcapa{font:16px/1.6 "Chakra Petch",system-ui,sans-serif;color:#f3e7df;--red:#ff2b2b;--ink:#f3e7df;--mut:#a99a95;--line:#3a1517;--mono:ui-monospace,"Cascadia Mono","JetBrains Mono",Menlo,Consolas,monospace}\n#mlcapa *{box-sizing:border-box}\n#mlcapa #fuga form[hidden]{display:none}\n#mlcapa #fuga form{margin:0 0 6px;flex-wrap:wrap}\n#mlcapa #fuga #fugaNom{flex:1 1 auto}\n#mlcapa #fuga .res{min-height:1.5em;font-weight:700;margin:0 0 14px;color:var(--ink)}\n#mlcapa #fuga .res.top{color:var(--red)}\n#mlcapa #fuga a.btnml{display:block;background:var(--red);color:#000;text-decoration:none;font:900 22px "Big Shoulders Display",Impact,sans-serif;text-transform:uppercase;padding:12px;margin-top:8px}\n';
  const HTML = '<div id="reloj" aria-hidden="true">⏱ 00:00</div>\n<div id="term" role="application" aria-label="Terminal">\n  <div id="pantalla" aria-live="polite"></div>\n  <div id="teclas" class="teclas"></div>\n</div>\n\n<div id="vim" role="application" aria-label="Editor Vim">\n  <div id="vimbuf"></div>\n  <div id="vimestado"><span id="vimnom">"salida.txt" [solo lectura]</span><span id="vimpos">1,1 Todo</span></div>\n  <div><span id="vimcmd"></span></div>\n  <div id="pista" role="status"></div>\n  <div id="teclas2" class="teclas"></div>\n</div>\n\n<div id="nano" role="application" aria-label="Editor nano">\n  <div id="nanotop"><span>GNU nano 7.2</span><span>salida.txt</span><span id="nanomod"></span></div>\n  <div id="nanobuf"></div>\n  <div id="nanomsg"></div>\n  <div class="nanoat"><span><b>^G</b>Ayuda</span><span><b>^O</b>Guardar</span><span><b>^W</b>Buscar</span><span><b>^K</b>Cortar</span><span><b>^X</b>Salir</span></div>\n  <div class="nanoat"><span><b>^C</b>Salir</span><span><b>^R</b>Leer fich.</span><span><b>^\\</b>Reemplazar</span><span><b>^U</b>Pegar</span><span><b>^T</b>Ejecutar</span></div>\n  <div id="teclas3" class="teclas"></div>\n</div>\n\n<input id="entrada" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Escribe aquí">\n\n<div id="fuga" role="dialog" aria-modal="true" aria-labelledby="fugaTit">\n  <div class="caja">\n    <h2 id="fugaTit">Has escapado</h2>\n    <div class="tiempo" id="fugaT">00:00,0</div>\n    <p id="fugaP">Sin pistas. Respeto.</p>\n    <p class="res" id="fugaRes" role="status"></p>\n    <form id="fugaRecup" hidden><input id="fugaNom" placeholder="@tu_usuario_de_tiktok" maxlength="25" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tu nombre de TikTok"><button>Guardar</button></form>\n    <button class="volver" id="fugaVolver" type="button">Volver a la web</button>\n    <a class="btnml" id="fugaRank" href="/conquistas/modo-linux/#records">Ver el ranking</a>\n  </div>\n</div>\n\n';
  let listo = false;
  function montar() {
    if (listo) return; listo = true;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    const capa = document.createElement("div"); capa.id = "mlcapa"; capa.innerHTML = HTML; document.body.appendChild(capa);
    const $ = (s) => capa.querySelector(s);
    

const web = document.body, term = $("#term"), pant = $("#pantalla"), vim = $("#vim"), ent = $("#entrada");
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

let modo = "off";          // off | arranque | shell | vim | fuera
let t0 = 0, relojId = 0, pistas = 0, pistaId = 0, fallos = 0;


/* ---------- Reloj y pistas ---------- */
function fmt(ms, dec) { const s = ms / 1000; const m = Math.floor(s / 60); const r = s - m * 60; return String(m).padStart(2, "0") + ":" + (dec ? r.toFixed(1).padStart(4, "0").replace(".", ",") : String(Math.floor(r)).padStart(2, "0")); }
function tic() { $("#reloj").textContent = "⏱ " + fmt(performance.now() - t0); }
const CONTRASENA = "soyunbigotudo";
let fase = "inicio";   // inicio -> vim -> clave
const PISTAS = {
  inicio: ["Pista: para salir de un sitio, lo normal es escribir exit. Lo normal."],
  vim: ["Pista: para salir de Vim, escribe : (dos puntos) y luego q de quit.", "Pista: si dice que no se puede, añade ! al final. Fuerza la salida.", "Pista: escribe :q! y pulsa Enter."],
  clave: ["Pista: la contraseña está en un archivo. Toca 'ls' para verlos.", "Pista: toca 'cat lema.txt' y escribe el lema todo junto."],
};
const dadas = { inicio: 0, vim: 0, clave: 0 };
function siguientePista() {
  if (!["vim", "shell", "clave", "nano"].includes(modo)) return;
  const lista = PISTAS[fase]; if (dadas[fase] >= lista.length) return;
  const txt = lista[dadas[fase]++]; pistas++;
  const p = $("#pista"); p.textContent = txt; p.style.display = modo === "vim" ? "block" : "none";
  if (modo === "shell") { imprimir(`<span class="y">${esc(txt)}</span>`); pintarLinea(); }
  if (modo === "clave") imprimir(`<span class="y">${esc(txt)}</span>`);
}

/* ---------- Transición CRT ---------- */
async function apagar(el) { if (reducido) return; el.classList.remove("encendiendo"); el.classList.add("apagando"); await espera(560); el.classList.remove("apagando"); }
async function encender(el) { if (!reducido) { el.classList.add("encendiendo"); await espera(500); el.classList.remove("encendiendo"); } }

/* ---------- Terminal ---------- */
const PROMPT = '<span class="prompt">afiliado@sindicato:<b>~</b>$ </span>';
let buffer = "", historial = [], hIdx = 0;
function imprimir(html) { const d = document.createElement("div"); d.innerHTML = html; pant.insertBefore(d, $("#linea")); pant.scrollTop = pant.scrollHeight; }
function pintarLinea() { $("#linea").innerHTML = PROMPT + esc(buffer) + '<span class="cursor"> </span>'; pant.scrollTop = pant.scrollHeight; }

const FICHEROS = {
  "reglas.txt": "1. Que se pueda hacer.\n2. Que no sea ofensivo.\n3. (oculta) No se sale del modo Linux sin sufrir.",
  "carnet.txt": "No tienes carnet todavía.\nSácalo en la web... si consigues volver a ella.",
  "salida.txt": "Para volver a la web, sal de este archivo.\nÁbrelo con: vim salida.txt",
  "lema.txt": "El lema de todo afiliado:\n\n    soy un bigotudo\n\n(Dicen que también abre puertas. Todo junto.)",
};
const SALIR = /^(exit|quit|salir|logout|q|:q|:q!|volver|web|cd web|cd \.\.\/web|ctrl\+c|esc|escape|shutdown.*|reboot|poweroff|halt)$/i;

function ejecutar(cmd) {
  const c = cmd.trim();
  imprimir(PROMPT + esc(cmd));
  if (!c) return;
  historial.push(c); hIdx = historial.length;
  const [n, ...args] = c.split(/\s+/); const a = args.join(" ");
  if (SALIR.test(c) || /^sudo (salir|exit)$/i.test(c)) {
    if (fase === "clave") return pedirClave();
    return irAVim(c.startsWith(":") ? "Eso es de Vim, listillo. Ya que lo mencionas..." : "¿Salir? Claro. Solo tienes que cerrar el archivo de salida.");
  }
  switch (n.toLowerCase()) {
    case "help": case "ayuda": case "man":
      return imprimir("<span class='y'>Tu objetivo: volver a la web. Empieza escribiendo exit.</span>\n\nComandos del sindicato:\n  <span class='c'>ls</span>        ver qué hay\n  <span class='c'>cat</span> FICH  leer un archivo\n  <span class='c'>whoami</span>    quién eres (nadie)\n  <span class='c'>vim</span> FICH  editar un archivo\n  <span class='c'>nano</span> FICH editar (para cobardes)\n  <span class='c'>ping</span> HOST  molestar a alguien\n  <span class='c'>clear</span>     limpiar\n  <span class='c'>exit</span>      salir (ja)\nSi algo se queda pillado: <span class='y'>Ctrl+C</span>.");
    case "ls": case "dir": case "ll":
      return imprimir("<span class='c'>conquistas/</span>  <span class='c'>muro/</span>  carnet.txt  lema.txt  reglas.txt  <span class='y'>salida.txt</span>");
    case "cat": case "less": case "more": case "type":
      if (!a) return imprimir("cat: ¿qué archivo? Prueba: cat reglas.txt");
      if (FICHEROS[a]) return imprimir(esc(FICHEROS[a]));
      if (/conquistas|muro/.test(a)) return imprimir(`cat: ${esc(a)}: Es un directorio`);
      return imprimir(`cat: ${esc(a)}: No existe el archivo o el directorio`);
    case "cd":
      if (!a || a === "~") return;
      if (/conquistas/.test(a)) return imprimir("cd: conquistas: Permiso denegado. Las conquistas se ganan, no se visitan.");
      if (/muro/.test(a)) return imprimir("cd: muro: Necesitas carnet para entrar al muro.");
      return imprimir("cd: cambiar de carpeta no te saca de aquí.");
    case "pwd": return imprimir("/home/afiliado/sindicato");
    case "whoami": return imprimir("afiliado_sin_carnet");
    case "date": return imprimir(new Date().toString());
    case "echo": return imprimir(esc(a));
    case "clear": case "cls": [...pant.querySelectorAll("div:not(#linea)")].forEach((d) => d.remove()); return;
    case "sudo": return imprimir("afiliado no está en el archivo sudoers. Este incidente será reportado a Hugo.");
    case "rm": return imprimir(/-rf/.test(a) ? "Buen intento. El bigote es indestructible." : "rm: no puedes borrar nada aquí. Solo la asamblea borra.");
    case "nano": case "pico":
      return abrirNano();
    case "emacs": case "code": case "notepad":
      return imprimir(`${esc(n)}: orden no encontrada. Aquí hay vim y nano, como en los 70.`);
    case "vim": case "vi": case "nvim":
      return irAVim(null);
    case "history": return imprimir(historial.map((h, i) => `  ${i + 1}  ${esc(h)}`).join("\n"));
    case "neofetch": case "uname":
      return imprimir("<span class='r'>   ▄▄▄▄▄▄   </span>  afiliado@sindicato\n<span class='r'>  ▀██████▀  </span>  SO: Sindicato OS 0.0.1 (bigotudo)\n<span class='r'>   ▀▀  ▀▀   </span>  Kernel: bigote-6.9\n               Shell: no tienes escapatoria");
    case "ping": return correr("ping", a || "hugobigotudo_");
    case "yes": return correr("yes", a || "bigote");
    case "top": case "htop": return correr("top", "");
    case "ayudame": case "ayúdame": case "socorro": case "auxilio": case "hola": case "como": case "cómo": case "que": case "qué":
      return imprimir("Tranquilo. Para salir de aquí escribe <span class='c'>exit</span> y pulsa Enter. O toca el botón verde de abajo.");
    default:
      fallos++;
      return imprimir(`bash: ${esc(n)}: orden no encontrada. <span class='m'>Escribe <span class='c'>help</span> para ver lo que puedes hacer.</span>`);
  }
}

/* ---------- Vim ---------- */
const TEXTO = [
  ["cm", "# Bienvenido al modo Linux del Sindicato Bigotudo."],
  ["cm", "# Para volver a la web, solo tienes que salir de este archivo."],
  ["cm", "#"],
  ["cm", "# Fácil, ¿no?  (Y luego te pediremos la contraseña.)"],
  ["", ""],
  ["", "Firmado: la asamblea"],
];
let lineas = [], cy = 0, cx = 0, vmodo = "normal", cmd = "", insertado = false, mensajeVim = "";
const BURLAS = ["Sigues aquí.", "Vim nunca suelta a nadie.", "Hay gente que lleva años aquí dentro.", "¿Has probado a apagar y encender? Tampoco.", "El bigote te observa.", "Los grandes programadores también lloraron aquí."];

function pintarVim() {
  const filas = Math.max(8, Math.floor(($("#vimbuf").clientHeight || 400) / 21.75));
  let h = "";
  for (let i = 0; i < filas; i++) {
    if (i < lineas.length) {
      const [cl, tx] = lineas[i];
      let t = tx;
      if (i === cy) { const ch = t[cx] ?? " "; t = esc(t.slice(0, cx)) + `<span class="cur">${esc(ch)}</span>` + esc(t.slice(cx + 1)); } else t = esc(t);
      h += `<div><span class="n">${i + 1}</span><span class="${cl}">${t}</span></div>`;
    } else h += `<div><span class="til">~</span></div>`;
  }
  $("#vimbuf").innerHTML = h;
  $("#vimnom").innerHTML = `"salida.txt" [solo lectura]${insertado ? "[+]" : ""} ${vmodo === "insert" ? "<b>-- INSERTAR --</b>" : ""}`;
  $("#vimpos").textContent = `${cy + 1},${cx + 1}   Todo`;
  const vc = $("#vimcmd");
  vc.className = "";
  if (vmodo === "cmd") vc.innerHTML = ":" + esc(cmd) + '<span class="cursor"> </span>';
  else if (mensajeVim) { vc.textContent = mensajeVim.t; vc.className = mensajeVim.c || ""; }
  else vc.textContent = vmodo === "insert" ? "-- INSERTAR --" : "";
}
function msg(t, c) { mensajeVim = { t, c }; }

async function irAVim(aviso) {
  if (aviso) imprimir(`<span class="y">${aviso}</span>`);
  imprimir("<span class='m'>abriendo salida.txt...</span>");
  modo = "transicion"; await espera(700);
  term.style.display = "none";
  lineas = TEXTO.map((l) => [...l]); cy = 0; cx = 0; vmodo = "normal"; cmd = ""; insertado = false; mensajeVim = { t: '"salida.txt" [solo lectura] 6L, 171B', c: "" };
  vim.style.display = "flex"; modo = "vim"; pintarVim(); ent.focus();
  if (fase === "inicio") fase = "vim";
  palabrasVim = "";
  if (!dadas.vim) msg("Estás en Vim, el editor del que nadie sabe salir. Pista gratis: las órdenes empiezan por  :", "taunt");
  pintarVim();
  $("#pista").style.display = dadas.vim ? "block" : "none";
  if (dadas.vim) $("#pista").textContent = PISTAS.vim[dadas.vim - 1];
}

function ejecutarVim(c) {
  const k = c.trim();
  vmodo = "normal"; cmd = "";
  if (/^(q!|quit!|qa!|qall!|cq!?)$/.test(k)) return salirDeVim();
  if (/^(q|quit|qa|qall|clo|close)$/.test(k)) return msg("E37: No se ha guardado desde el último cambio (añade ! para forzar)  →  o sea:  :q!", "err");
  if (/^(salir|exit|ayuda|help)$/i.test(k)) return msg(`Vim no habla español ni sabe qué es "${k}". Prueba :q`, "taunt");
  if (/^(w|wq|x|wa|wqa|xa|up|update|exit|exi|sav.*)$/.test(k)) return msg("E45: La opción 'readonly' está activada (añade ! para forzar)", "err");
  if (/^(wq!|x!|w!|wqa!|xa!|exit!)$/.test(k)) return msg('E212: No se puede abrir el archivo para escribir. Buen intento.', "err");
  if (/^(h|help)\b/.test(k)) return msg("Aquí nadie te va a ayudar. Bueno, las pistas sí.", "taunt");
  if (/^(salir|exit|volver|sal)$/i.test(k)) return msg(`E492: No es una orden del editor: ${k}`, "err");
  if (!k) return msg("", "");
  fallos++;
  msg(`E492: No es una orden del editor: ${k}`, "err");
}

function teclaVim(key, ev) {
  if (vmodo === "cmd") {
    if (key === "Enter") { ejecutarVim(cmd); }
    else if (key === "Escape") { vmodo = "normal"; cmd = ""; msg("", ""); }
    else if (key === "Backspace") { if (!cmd) { vmodo = "normal"; msg("", ""); } else cmd = cmd.slice(0, -1); }
    else if (key.length === 1) cmd += key;
    return pintarVim();
  }
  if (vmodo === "insert") {
    if (key === "Escape") { vmodo = "normal"; cx = Math.max(0, cx - 1); msg("", ""); }
    else if (key === "Enter") { const [cl, t] = lineas[cy]; lineas.splice(cy + 1, 0, ["", t.slice(cx)]); lineas[cy] = [cl, t.slice(0, cx)]; cy++; cx = 0; insertado = true; }
    else if (key === "Backspace") { if (cx > 0) { const [cl, t] = lineas[cy]; lineas[cy] = [cl, t.slice(0, cx - 1) + t.slice(cx)]; cx--; insertado = true; } }
    else if (key.length === 1) { const [cl, t] = lineas[cy]; lineas[cy] = [cl === "cm" ? "" : cl, t.slice(0, cx) + key + t.slice(cx)]; cx++; insertado = true; }
    return pintarVim();
  }
  // normal
  mensajeVim = "";
  if (key === ":") { vmodo = "cmd"; cmd = ""; }
  else if ("iaAIoO".includes(key) && key.length === 1) {
    vmodo = "insert"; msg("-- INSERTAR --  (estás escribiendo en el archivo; pulsa Esc para dejar de escribir)", "");
    if (key === "a") cx = Math.min(lineas[cy][1].length, cx + 1);
    if (key === "A") cx = lineas[cy][1].length;
    if (key === "I") cx = 0;
    if (key === "o" || key === "O") { const at = key === "o" ? cy + 1 : cy; lineas.splice(at, 0, ["", ""]); cy = at; cx = 0; insertado = true; }
  }
  else if (key === "h" || key === "ArrowLeft") cx = Math.max(0, cx - 1);
  else if (key === "l" || key === "ArrowRight") cx = Math.min(Math.max(0, lineas[cy][1].length - 1), cx + 1);
  else if (key === "j" || key === "ArrowDown") { cy = Math.min(lineas.length - 1, cy + 1); cx = Math.min(cx, Math.max(0, lineas[cy][1].length - 1)); }
  else if (key === "k" || key === "ArrowUp") { cy = Math.max(0, cy - 1); cx = Math.min(cx, Math.max(0, lineas[cy][1].length - 1)); }
  else if (key === "x") { const [cl, t] = lineas[cy]; if (t) { lineas[cy] = [cl, t.slice(0, cx) + t.slice(cx + 1)]; insertado = true; cx = Math.min(cx, Math.max(0, t.length - 2)); } }
  else if (key === "u") msg("Ya en el cambio más antiguo. Como tu forma de salir de aquí.", "taunt");
  else if (key === "Z") { if (ev && ev._zz) msg("E45: La opción 'readonly' está activada (añade ! para forzar)", "err"); else { zPend = true; } }
  else if (key === "Escape") { fallos++; vim.animate([{ filter: "brightness(1.6)" }, { filter: "none" }], { duration: 120 }); if (fallos % 3 === 0) msg(BURLAS[(fallos / 3 - 1) % BURLAS.length], "taunt"); }
  else if (key.length === 1) {
    fallos++; palabrasVim = (palabrasVim + key.toLowerCase()).slice(-12);
    if (/(exit|salir|quit|ayuda|help|socorro)$/.test(palabrasVim)) { msg("Casi. En Vim hay que escribir dos puntos antes. Prueba con  :q", "taunt"); palabrasVim = ""; }
    else if (fallos % 6 === 0) msg(BURLAS[(fallos / 6 - 1) % BURLAS.length], "taunt");
  }
  if (key !== "Z") zPend = false;
  pintarVim();
}
let zPend = false, palabrasVim = "";

/* ---------- Nano ---------- */
let nl = [], ny = 0, nx = 0, nmod = false;
function abrirNano() {
  modo = "nano"; term.style.display = "none";
  nl = ["# Bienvenido al modo Linux del Sindicato Bigotudo.", "# Para volver a la web, sal de este archivo...", "# ...pero ojo: salir de nano no te saca del sindicato.", "", "Firmado: la asamblea"];
  ny = 0; nx = 0; nmod = false; $("#nanomsg").innerHTML = '<span>[ Leídas 5 líneas (solo lectura) ]</span>';
  $("#nano").style.display = "flex"; pintarNano(); ent.focus();
}
function pintarNano() {
  $("#nanobuf").innerHTML = nl.map((t, i) => i === ny ? esc(t.slice(0, nx)) + `<span class="cur">${esc(t[nx] ?? " ")}</span>` + esc(t.slice(nx + 1)) : esc(t)).join("\n");
  $("#nanomod").textContent = nmod ? "Modificado" : "";
}
function cerrarNano() {
  $("#nano").style.display = "none"; term.style.display = "flex"; modo = "shell";
  imprimir("<span class='y'>Has salido de nano. Pero sigues en el sindicato: la salida de verdad es cerrar salida.txt con vim.</span>");
  pintarLinea(); ent.focus();
}
function teclaNano(key) {
  const nmsg = (t) => ($("#nanomsg").innerHTML = t ? `<span>${esc(t)}</span>` : "");
  if (key === "Ctrl+X" || key === "Ctrl+C") return cerrarNano();
  if (key === "Ctrl+O" || key === "Ctrl+S") { nmsg("[ Error escribiendo salida.txt: Permiso denegado ]"); return; }
  if (key === "Ctrl+G") { nmsg("[ La ayuda está en huelga. Pregunta a la asamblea ]"); return; }
  if (key.startsWith("Ctrl+")) return;
  nmsg("");
  if (key === "ArrowUp") ny = Math.max(0, ny - 1);
  else if (key === "ArrowDown") ny = Math.min(nl.length - 1, ny + 1);
  else if (key === "ArrowLeft") nx = Math.max(0, nx - 1);
  else if (key === "ArrowRight") nx = Math.min(nl[ny].length, nx + 1);
  else if (key === "Enter") { nl.splice(ny + 1, 0, nl[ny].slice(nx)); nl[ny] = nl[ny].slice(0, nx); ny++; nx = 0; nmod = true; }
  else if (key === "Backspace") { if (nx > 0) { nl[ny] = nl[ny].slice(0, nx - 1) + nl[ny].slice(nx); nx--; nmod = true; } }
  else if (key.length === 1) { nl[ny] = nl[ny].slice(0, nx) + key + nl[ny].slice(nx); nx++; nmod = true; }
  nx = Math.min(nx, nl[ny].length);
  pintarNano();
}

/* ---------- Comandos que no paran (Ctrl+C para cortarlos) ---------- */
let corrId = 0, corrN = 0, corrTipo = "", corrArg = "";
function correr(tipo, arg) {
  modo = "corriendo"; corrTipo = tipo; corrArg = arg; corrN = 0;
  $("#linea").innerHTML = "";
  if (tipo === "ping") imprimir(`PING ${esc(arg)} (10.0.0.1) 56(84) bytes de datos.`);
  if (tipo === "top") imprimir("<span class='m'>top - procesos del sindicato (Ctrl+C para salir)</span>\n  PID USUARIO   %CPU  ORDEN\n    1 hugo      99.9  grabando_tiktok\n   42 asamblea  50.0  votando\n  666 afiliado   0.1  intentando_salir");
  corrId = setInterval(() => {
    corrN++;
    if (tipo === "ping") imprimir(`64 bytes de ${esc(arg)}: icmp_seq=${corrN} ttl=64 tiempo=${(Math.random() * 40 + 8).toFixed(1)} ms${corrN % 4 === 0 ? " <span class='m'>(Ctrl+C para parar)</span>" : ""}`);
    else if (tipo === "yes") imprimir(Array(6).fill(esc(arg)).join("\n"));
    else if (tipo === "top" && corrN % 3 === 0) imprimir(`<span class='m'>  666 afiliado   ${(Math.random()).toFixed(1)}  sigue_intentando_salir</span>`);
  }, tipo === "yes" ? 80 : 700);
}
function pararCorrer() {
  clearInterval(corrId); imprimir("^C");
  if (corrTipo === "ping") imprimir(`--- estadísticas de ping ${esc(corrArg)} ---\n${corrN} paquetes transmitidos, ${corrN} recibidos, 0% perdidos`);
  modo = "shell"; pintarLinea();
}

/* ---------- Fase 2: contraseña ---------- */
function salirDeVim() {
  vim.style.display = "none"; $("#pista").style.display = "none";
  if (fase === "clave") { modo = "shell"; term.style.display = "flex"; pintarLinea(); return ent.focus(); }
  fase = "clave"; modo = "shell"; term.style.display = "flex";
  imprimir("<span class='ok'>Has salido de Vim. Pocos lo consiguen.</span>");
  imprimir("<span class='y'>Pero la web sigue cerrada con contraseña. Está escondida en uno de los archivos: escribe ls para verlos.</span>");
  imprimir("<span class='m'>Cuando la tengas, escribe salir.</span>");
  barraShell();
  pintarLinea(); ent.focus();
}
let intentos = 0, clave = "";
function pedirClave() {
  modo = "clave"; clave = ""; intentos = 0;
  imprimir("<span class='m'>Escribe la contraseña y pulsa Enter (por seguridad se ve con puntos).</span>");
  $("#linea").innerHTML = "[sudo] contraseña para afiliado: <span class='cursor'> </span>";
}
function teclaClave(key) {
  if (key === "Ctrl+C") { imprimir("[sudo] contraseña para afiliado: ^C"); modo = "shell"; return pintarLinea(); }
  if (key === "Backspace") { clave = clave.slice(0, -1); $("#linea").innerHTML = "[sudo] contraseña para afiliado: " + "•".repeat(clave.length) + "<span class='cursor'> </span>"; return; }
  if (key !== "Enter") { if (key.length === 1) { clave += key; $("#linea").innerHTML = "[sudo] contraseña para afiliado: " + "•".repeat(clave.length) + "<span class='cursor'> </span>"; } return; }
  imprimir("[sudo] contraseña para afiliado: ");
  if (clave.trim().toLowerCase().replace(/\s+/g, "") === CONTRASENA) { imprimir("<span class='ok'>Contraseña correcta. Bienvenido de vuelta, bigotudo.</span>"); modo = "transicion"; $("#linea").innerHTML = ""; return setTimeout(escapar, 700); }
  intentos++; clave = "";
  if (intentos >= 3) { imprimir("sudo: 3 intentos incorrectos de contraseña. Un bigotudo de verdad se la sabría."); modo = "shell"; return pintarLinea(); }
  imprimir(intentos === 2 ? "Lo siento, vuelve a intentarlo. (Pista: está en lema.txt)" : "Lo siento, vuelve a intentarlo.");
  $("#linea").innerHTML = "[sudo] contraseña para afiliado: <span class='cursor'> </span>";
}

/* ---------- Escapar ---------- */
async function escapar() {
  const ms = performance.now() - t0;
  modo = "fuera"; clearInterval(corrId); clearInterval(relojId); clearInterval(pistaId); $("#reloj").style.display = "none";
  vim.style.display = "none"; term.style.display = "none"; $("#nano").style.display = "none"; $("#pista").style.display = "none";
  document.documentElement.classList.remove("ml-activo");
  window.scrollTo({ top: scrollGuardado, behavior: "instant" });
  await encender(web);
  $("#fugaT").textContent = fmt(ms, true);
  $("#fugaP").textContent = pistas === 0 ? "Sin pistas. Respeto." : pistas === 1 ? "Con 1 pista. Bien." : `Con ${pistas} pistas. Lo importante es salir.`;
  $("#fuga").style.display = "grid"; $("#fugaVolver").focus({ preventScroll: true });
  guardarMarca(ms);
}
function cerrarFuga() { $("#fuga").style.display = "none"; modo = "off"; if (window.__mlVolver) window.__mlVolver.focus({ preventScroll: true }); }
$("#fugaVolver").addEventListener("click", cerrarFuga);
let ultimaMarca = null;
const JUEGO = "modo-linux";
function guardarMarca(ms) { ultimaMarca = Math.round(ms / 100) / 10; return guardar(ultimaMarca); }
const leerUsuario = () => { try { const c = JSON.parse(localStorage.getItem("sb-carnet")); if (c && c.nombre) return c.nombre; } catch (e) {} try { return localStorage.getItem("sb-usuario") || ""; } catch (e) { return ""; } };
async function guardar(seg) {
  const res = $("#fugaRes"); res.className = "res"; res.textContent = ""; $("#fugaRecup").hidden = true;
  try { const k = "sb-rec-" + JUEGO, prev = JSON.parse(localStorage.getItem(k)); if (prev == null || seg < prev) localStorage.setItem(k, JSON.stringify(seg)); } catch (e) {}
  const nombre = leerUsuario();
  if (!nombre) { res.textContent = "Escribe tu usuario de TikTok para entrar en el ranking."; $("#fugaRecup").hidden = false; return; }
  await enviar(nombre, seg);
}
async function enviar(nombre, seg) {
  const res = $("#fugaRes"); res.className = "res"; res.textContent = "Guardando tu marca...";
  try {
    const r = await fetch("/api/record", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ juego: JUEGO, nombre, puntos: seg, orden: "menor" }) });
    let d = {}; try { d = await r.json(); } catch (e) {}
    if (!r.ok) { res.textContent = d.mensaje || "No se ha podido guardar tu marca."; if (d.error === "nombre") $("#fugaRecup").hidden = false; }
    else {
      try { localStorage.setItem("sb-usuario", nombre); } catch (e) {}
      if (d.posicion === 1) { res.textContent = `${nombre}: récord del sindicato. Nadie ha escapado más rápido.`; res.className = "res top"; }
      else if (d.posicion) { res.textContent = `${nombre}: vas el ${d.posicion}º del ranking.`; res.className = "res top"; }
      else res.textContent = `${nombre}: tu mejor marca anterior sigue siendo mejor.`;
    }
  } catch (e) { res.textContent = "El ranking no responde ahora mismo."; }
  window.dispatchEvent(new Event("ml-marca"));
}
$("#fugaRecup").addEventListener("submit", async (e) => {
  e.preventDefault();
  let n = $("#fugaNom").value.trim().toLowerCase().replace(/\s+/g, ""); if (!n) return; if (!n.startsWith("@")) n = "@" + n;
  $("#fugaRecup").hidden = true; await enviar(n, ultimaMarca);
});
$("#fugaRank").addEventListener("click", (e) => {
  const aqui = document.getElementById("records");
  if (!aqui) return;
  e.preventDefault(); cerrarFuga();
  window.dispatchEvent(new Event("ml-marca"));
  setTimeout(() => aqui.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
});

/* ---------- Arranque ---------- */
const ARRANQUE = [
  ["", "Sindicato OS 0.0.1 (bigotudo) tty1"], ["", ""],
  ["ok", "[  OK  ] Montando /dev/bigote"], ["ok", "[  OK  ] Cargando la asamblea"],
  ["ok", "[  OK  ] Escondiendo la web"], ["r", "[FALLO ] Buscando una salida fácil"],
  ["ok", "[  OK  ] Activando modo Linux"], ["", ""],
  ["y", "OBJETIVO: volver a la web."], ["m", "Escribe un comando y pulsa Enter (o toca los botones de abajo)."], ["m", "¿No sabes por dónde empezar? Prueba con: exit"], ["", ""],
];
let scrollGuardado = 0;
async function pulsar() {
  if (modo !== "off") return;
  modo = "arranque"; scrollGuardado = window.scrollY;
  await apagar(web);
  document.documentElement.classList.add("ml-activo");
  pant.innerHTML = '<div id="linea"></div>'; term.style.display = "flex";
  t0 = performance.now(); pistas = 0; fallos = 0; fase = "inicio"; dadas.inicio = dadas.vim = dadas.clave = 0; buffer = ""; historial = []; $("#pista").style.display = "none";
  relojId = setInterval(tic, 250); tic(); $("#reloj").style.display = "block";
  pistaId = setInterval(siguientePista, 15000);
  ent.focus();
  for (const [c, t] of ARRANQUE) { imprimir(`<span class="${c}">${esc(t)}</span>`); await espera(reducido ? 0 : (c === "ok" || c === "r" ? 170 : 90)); }
  modo = "shell"; barraShell(); pintarLinea();
}
/* ---------- Teclado ---------- */
function tecla(key, ev) {
  if (modo === "shell") {
    if (key === "Enter") { const c = buffer; buffer = ""; ejecutar(c); if (modo === "shell") pintarLinea(); else $("#linea").innerHTML = ""; return; }
    if (key === "Backspace") buffer = buffer.slice(0, -1);
    else if (key === "ArrowUp") { if (hIdx > 0) buffer = historial[--hIdx]; }
    else if (key === "ArrowDown") { buffer = hIdx < historial.length - 1 ? historial[++hIdx] : ""; hIdx = Math.min(historial.length, hIdx); }
    else if (key === "Ctrl+C") { imprimir(PROMPT + esc(buffer) + "^C"); buffer = ""; }
    else if (key === "Escape") { /* nada, como en bash */ }
    else if (key === "Tab") { const m = Object.keys(FICHEROS).filter((f) => f.startsWith(buffer.split(" ").pop())); if (m.length === 1) buffer = buffer.replace(/\S*$/, m[0]); }
    else if (key.length === 1) buffer += key;
    return pintarLinea();
  }
  if (modo === "corriendo") { if (key === "Ctrl+C") pararCorrer(); return; }
  if (modo === "clave") return teclaClave(key);
  if (modo === "nano") return teclaNano(key);
  if (modo === "vim") {
    if (key === "Ctrl+C") { vmodo = "normal"; cmd = ""; msg("Escribe  :qa  y pulsa <Intro> para salir de Vim", ""); return pintarVim(); }
    if (key === "Z" && zPend) { zPend = false; msg("E45: La opción 'readonly' está activada (añade ! para forzar)", "err"); return pintarVim(); }
    return teclaVim(key, ev);
  }
}
document.addEventListener("keydown", (e) => {
  if (!["shell", "vim", "nano", "corriendo", "clave"].includes(modo)) return;
  
  let k = e.key;
  if (e.ctrlKey && /^[a-z]$/i.test(k)) k = "Ctrl+" + k.toUpperCase();
  else if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (k === "Dead" || k === "Unidentified" || k === "Process") return;
  e.preventDefault(); tecla(k, e);
});
// Móviles: el teclado virtual manda texto por input
ent.addEventListener("input", () => { const v = ent.value; ent.value = ""; for (const ch of v) tecla(ch); });
[term, vim, $("#nano")].forEach((el) => el.addEventListener("pointerdown", (e) => { if (!e.target.closest("button")) setTimeout(() => ent.focus(), 0); }));

// Teclas extra para móvil (como en Termux)
function barra(el, teclas, etiqueta) {
  el.innerHTML = (etiqueta ? `<span class="et">${etiqueta}</span>` : "") + teclas.map((t) => `<button type="button" class="${t[2] || ""}" data-k="${esc(t[1])}">${esc(t[0])}</button>`).join("");
  if (!el.dataset.ok) { el.dataset.ok = 1; el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.classList.contains("cmd")) escribirComando(b.dataset.k); else tecla(b.dataset.k); ent.focus(); }); }
}
async function escribirComando(c) {
  if (modo !== "shell") return;
  buffer = ""; for (const ch of c) { buffer += ch; pintarLinea(); await espera(reducido ? 0 : 35); }
  tecla("Enter");
}
function barraShell() {
  const cmds = fase === "clave" ? [["ls", "ls", "cmd"], ["cat lema.txt", "cat lema.txt", "cmd"], ["salir", "salir", "cmd"]] : [["help", "help", "cmd"], ["ls", "ls", "cmd"], ["exit", "exit", "cmd"]];
  barra($("#teclas"), [...cmds, ["Ctrl+C", "Ctrl+C"], ["⏎", "Enter"]], "Pulsa o escribe:");
}
barraShell();
barra($("#teclas3"), [["^X Salir", "Ctrl+X"], ["^C", "Ctrl+C"], ["^O", "Ctrl+O"], ["⏎", "Enter"]], "Teclas:");
barra($("#teclas2"), [["Esc", "Escape"], [":", ":"], ["q", "q"], ["!", "!"], ["⏎ Enter", "Enter"]], "Teclas útiles:");
window.addEventListener("resize", () => { if (modo === "vim") pintarVim(); });

    window.ModoLinux._pulsar = pulsar;
  }
  const LCSS = '.ml-lanz{position:relative;width:min(340px,80vw);aspect-ratio:1;perspective:1000px;margin:0}\n.ml-base{position:absolute;inset:0;border-radius:28px;background:repeating-linear-gradient(-45deg,#ffcf3a 0 22px,#141414 22px 44px);\n  box-shadow:inset 0 0 0 10px #1b1b1b,inset 0 0 0 12px #000,0 24px 50px rgba(0,0,0,.7),0 0 0 1px #2b2b2b}\n.ml-base::after{content:"";position:absolute;inset:16%;border-radius:50%;background:radial-gradient(circle at 50% 40%,#2a2a2a,#0c0c0c 70%);box-shadow:inset 0 6px 14px rgba(0,0,0,.9),0 0 0 6px #0a0a0a,0 0 0 8px #3a3a3a}\n.ml-torn{position:absolute;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ddd,#666);box-shadow:inset 0 0 0 1px #333}\n.ml-torn::after{content:"";position:absolute;left:2px;right:2px;top:6px;height:2px;background:#444;transform:rotate(35deg)}\n.ml-t1{left:16px;top:16px}.ml-t2{right:16px;top:16px}.ml-t3{left:16px;bottom:16px}.ml-t4{right:16px;bottom:16px}\n.ml-boton{position:absolute;left:23%;top:23%;width:54%;height:54%;border-radius:50%;border:0;z-index:1;\n  background:radial-gradient(circle at 36% 30%,#ff9b8f 0,#ff2b2b 30%,#b10812 64%,#4a0307 100%);\n  box-shadow:0 12px 0 #5a050a,0 14px 0 #000,0 0 0 0 rgba(255,43,43,.0),inset 0 -12px 22px rgba(0,0,0,.45),inset 0 6px 10px rgba(255,255,255,.25);\n  color:#fff;font:900 clamp(26px,5.4vw,38px)/.88 "Big Shoulders Display",Impact,sans-serif;text-transform:uppercase;text-shadow:0 3px 0 rgba(0,0,0,.45);\n  transition:transform .09s,box-shadow .09s}\n.ml-boton small{display:block;font:700 11px "Chakra Petch";letter-spacing:.12em;margin-top:6px;opacity:.85}\n.ml-armado .ml-boton{animation:latido 1.1s ease-in-out infinite}\n@keyframes latido{0%,100%{box-shadow:0 12px 0 #5a050a,0 14px 0 #000,0 0 0 0 rgba(255,43,43,.55),inset 0 -12px 22px rgba(0,0,0,.45),inset 0 6px 10px rgba(255,255,255,.25)}\n  50%{box-shadow:0 12px 0 #5a050a,0 14px 0 #000,0 0 0 26px rgba(255,43,43,0),inset 0 -12px 22px rgba(0,0,0,.45),inset 0 6px 10px rgba(255,255,255,.25)}}\n.ml-boton:active,.ml-boton.pulsado{transform:translateY(11px);box-shadow:0 1px 0 #5a050a,0 3px 0 #000,inset 0 -6px 18px rgba(0,0,0,.55),inset 0 4px 8px rgba(255,255,255,.2)}\n.ml-tapa{position:absolute;inset:12px;z-index:2;border-radius:20px;border:2px solid rgba(255,140,140,.55);cursor:pointer;\n  background:linear-gradient(160deg,rgba(255,90,90,.42),rgba(150,0,0,.55) 60%,rgba(90,0,0,.6));\n  box-shadow:inset 0 2px 0 rgba(255,255,255,.4),inset 0 -20px 40px rgba(0,0,0,.35),0 10px 24px rgba(0,0,0,.5);\n  transform-origin:50% 0;transform:rotateX(0);transition:transform .55s cubic-bezier(.3,1.45,.5,1);\n  display:flex;align-items:flex-end;justify-content:center;padding-bottom:18px;color:#fff;font:700 12px "Chakra Petch";letter-spacing:.14em;text-transform:uppercase}\n.ml-tapa::before{content:"";position:absolute;left:10%;right:55%;top:8%;height:30%;border-radius:12px;background:linear-gradient(rgba(255,255,255,.35),transparent);pointer-events:none}\n.ml-tapa:hover{transform:rotateX(14deg)}\n.ml-armado .ml-tapa{transform:rotateX(112deg);pointer-events:none}\n.ml-panel{display:flex;align-items:center;justify-content:center;gap:16px;font:700 12px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.08em;color:#a99a95}\n.ml-led{display:inline-flex;align-items:center;gap:8px}\n.ml-led i{width:12px;height:12px;border-radius:50%;background:#3a0b0b;box-shadow:inset 0 0 0 1px #000}\n.ml-armado .ml-led i{background:#ff2b2b;box-shadow:0 0 10px #ff2b2b,0 0 2px #fff inset;animation:parpled .5s steps(1) infinite}\n@keyframes parpled{50%{background:#5a0b0b;box-shadow:none}}\n.ml-armado .ml-led b{color:#ff2b2b}\nbody.temblor{animation:temblor .35s linear}\n@keyframes temblor{0%,100%{transform:translate(0)}20%{transform:translate(-6px,3px) rotate(-.4deg)}40%{transform:translate(5px,-4px) rotate(.3deg)}60%{transform:translate(-4px,-2px)}80%{transform:translate(4px,3px)}}\n@media (prefers-reduced-motion:reduce){.ml-tapa{transition:none}.ml-armado .ml-boton,.ml-armado .ml-led i{animation:none}}\n\n.ml-lanz.ml-mini{width:340px;margin:0;transform:scale(var(--ml-esc,.29));transform-origin:0 100%}\n.ml-flota{position:fixed;left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));z-index:900;width:calc(340px*var(--ml-esc,.29));height:calc(340px*var(--ml-esc,.29))}\n.ml-flota .ml-lanz{position:absolute;left:0;bottom:0}\n.ml-flota .ml-etq{position:absolute;left:calc(100% + 8px);bottom:6px;white-space:nowrap;background:#000;border:1px solid #3a1517;color:#ffcf3a;font:700 12px ui-monospace,Menlo,Consolas,monospace;padding:4px 8px;pointer-events:none;opacity:.95}\n@media (max-width:600px){.ml-flota{--ml-esc:.22}}\n';
  function boton(caja, op) {
    op = op || {};
    if (!document.getElementById("ml-lcss")) { const st = document.createElement("style"); st.id = "ml-lcss"; st.textContent = LCSS; document.head.appendChild(st); }
    caja.innerHTML = `<div class="ml-lanz${op.mini ? " ml-mini" : ""}"><div class="ml-base"></div><span class="ml-torn ml-t1"></span><span class="ml-torn ml-t2"></span><span class="ml-torn ml-t3"></span><span class="ml-torn ml-t4"></span>
      <button class="ml-boton" type="button" tabindex="-1" aria-label="Pulsar el botón del modo Linux">Modo<br>Linux<small>sin vuelta atrás</small></button>
      <button class="ml-tapa" type="button" aria-label="Levantar la tapa del botón del modo Linux">Levantar tapa</button></div>`
      + (op.panel ? `<div class="ml-panel"><span class="ml-led"><i></i><b class="ml-estado">BLOQUEADO</b></span><span>SINDICATO OS 0.0.1</span></div>` : "")
      + (op.etiqueta ? `<span class="ml-etq">${op.etiqueta}</span>` : "");
    const lz = caja.querySelector(".ml-lanz"), bt = caja.querySelector(".ml-boton"), tp = caja.querySelector(".ml-tapa"), est = caja.querySelector(".ml-estado");
    const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    tp.addEventListener("click", () => { lz.classList.add("ml-armado"); caja.classList.add("ml-armado"); if (est) est.textContent = "ARMADO"; bt.tabIndex = 0; setTimeout(() => bt.focus(), 300); });
    bt.addEventListener("click", async () => {
      if (!lz.classList.contains("ml-armado")) return;
      bt.classList.add("pulsado");
      if (!reducido) { document.body.classList.add("temblor"); await new Promise((r) => setTimeout(r, 360)); document.body.classList.remove("temblor"); }
      window.ModoLinux.lanzar(tp);
      setTimeout(() => { lz.classList.remove("ml-armado"); caja.classList.remove("ml-armado"); bt.classList.remove("pulsado"); bt.tabIndex = -1; if (est) est.textContent = "BLOQUEADO"; }, 900);
    });
  }
  window.ModoLinux = { lanzar(volver) { montar(); window.__mlVolver = volver || null; window.ModoLinux._pulsar(); }, boton };
})();
