// Votación del menú navideño. Votos en Firebase Realtime Database:
//   votos/<persona>/<categoria> = ["id-opcion", ...]
const FB_VER = "13.5.1";
const M = window.MENU;
M.categorias = M.categorias.filter((c) => c.opciones && c.opciones.length);
const CFG = window.FIREBASE_CONFIG || {};
const $ = (s) => document.querySelector(s);
const LS = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  del: (k) => { try { localStorage.removeItem(k); } catch {} },
};

const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
M.categorias.forEach((c) => c.opciones.forEach((o) => (o.id = o.id || slug(o.nombre))));
const PERSONAS = M.nombres.map((n) => ({ id: slug(n), nombre: n }));
const RESULTADOS = "resultados", QUIEN = "quien-voto";

let votos = {};           // { persona: { categoria: [ids] } }
let yo = LS.get("menu-navidad-persona");
if (yo && !PERSONAS.some((p) => p.id === yo)) yo = null;
let pestana = M.categorias[0].id;
let viendo = false;      // ver resultados sin haber elegido nombre
let guardar;              // (persona, categoria, ids) => Promise

// ---------- Conexión ----------
async function conectar() {
  if (!CFG.apiKey) {
    $("#aviso-prueba").hidden = false;
    const leer = () => JSON.parse(LS.get("menu-navidad-votos") || "{}");
    votos = leer();
    const canal = "BroadcastChannel" in window ? new BroadcastChannel("menu-navidad") : null;
    if (canal) canal.onmessage = () => { votos = leer(); pintar(); };
    guardar = async (p, c, ids) => {
      const v = leer(); v[p] = v[p] || {};
      if (ids.length) v[p][c] = ids; else delete v[p][c];
      LS.set("menu-navidad-votos", JSON.stringify(v));
      votos = v; canal && canal.postMessage(1); pintar();
    };
    $("#estado-conexion").textContent = "Modo prueba (sin Firebase)";
    return;
  }
  const base = `https://www.gstatic.com/firebasejs/${FB_VER}`;
  const { initializeApp } = await import(`${base}/firebase-app.js`);
  const { getDatabase, ref, onValue, set } = await import(`${base}/firebase-database.js`);
  const db = getDatabase(initializeApp(CFG));
  onValue(ref(db, "votos"), (snap) => { votos = snap.val() || {}; pintar(); },
    (err) => { $("#estado-conexion").textContent = "Error de conexión: " + err.message; });
  onValue(ref(db, ".info/connected"), (s) => {
    $("#estado-conexion").textContent = s.val() ? "🟢 En vivo" : "🔴 Sin conexión, reintentando…";
  });
  guardar = (p, c, ids) => set(ref(db, `votos/${p}/${c}`), ids.length ? ids : null);
}

// ---------- Utilidades ----------
const misVotos = (c) => (votos[yo] && votos[yo][c]) || [];
const nombreDe = (pid) => (PERSONAS.find((p) => p.id === pid) || { nombre: pid }).nombre;
function conteo(cat) {
  const r = Object.fromEntries(cat.opciones.map((o) => [o.id, []]));
  for (const [pid, vs] of Object.entries(votos)) {
    for (const id of [].concat((vs && vs[cat.id]) || [])) if (r[id]) r[id].push(nombreDe(pid));
  }
  return r;
}
function toast(t) {
  const d = document.createElement("div"); d.className = "toast"; d.textContent = t;
  document.body.append(d); setTimeout(() => d.remove(), 1600);
}
const el = (tag, attrs = {}, ...hijos) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "on") Object.entries(v).forEach(([ev, f]) => e.addEventListener(ev, f));
    else if (k === "class") e.className = v; else e.setAttribute(k, v);
  }
  e.append(...hijos.filter((h) => h != null)); return e;
};

// ---------- Pantallas ----------
function pintar() {
  $("#titulo").textContent = M.titulo;
  $("#subtitulo").textContent = M.subtitulo || "";
  const votar = !!yo || viendo;
  $("#pantalla-nombre").hidden = votar;
  $("#pantalla-votar").hidden = !votar;
  $("#quien").hidden = !yo;
  if (!votar) return pintarNombres();
  if (yo) $("#quien-nombre").textContent = nombreDe(yo);
  pintarPestanas();
  const c = $("#contenido"); c.replaceChildren();
  if (pestana === RESULTADOS) c.append(...vistaResultados());
  else if (pestana === QUIEN) c.append(vistaQuien());
  else c.append(...vistaCategoria(M.categorias.find((x) => x.id === pestana)));
}

function pintarNombres() {
  const cont = $("#lista-nombres"); cont.replaceChildren();
  for (const p of PERSONAS) {
    const n = Object.keys(votos[p.id] || {}).length;
    cont.append(el("button", { class: "nombre", on: { click: () => {
      yo = p.id; viendo = false; if (pestana === RESULTADOS || pestana === QUIEN) pestana = M.categorias[0].id;
      LS.set("menu-navidad-persona", yo); pintar(); window.scrollTo(0, 0);
    } } }, p.nombre, n ? el("small", {}, `ya votó ${n}/${M.categorias.length}`) : null));
  }
  const ver = (id) => () => { viendo = true; pestana = id; pintar(); window.scrollTo(0, 0); };
  const atajos = $("#atajos"); atajos.replaceChildren(
    el("button", { class: "pestana", on: { click: ver(RESULTADOS) } }, "📊 Cómo va"),
    el("button", { class: "pestana", on: { click: ver(QUIEN) } }, "👀 Quién votó qué"));
}

function pintarPestanas() {
  const nav = $("#pestanas"); nav.replaceChildren();
  const tab = (id, texto, ok) => el("button", {
    class: "pestana", role: "tab", "aria-selected": String(pestana === id),
    on: { click: () => { pestana = id; pintar(); } },
  }, texto, ok ? el("span", { class: "ok" }, "✅") : null);
  if (!yo) {
    nav.append(el("button", { class: "pestana votar-ya", on: { click: () => {
      viendo = false; pestana = M.categorias[0].id; pintar(); window.scrollTo(0, 0);
    } } }, "🗳️ Ir a votar"));
  } else for (const c of M.categorias) nav.append(tab(c.id, `${c.emoji} ${c.titulo}`, misVotos(c.id).length));
  nav.append(tab(RESULTADOS, "📊 Cómo va"), tab(QUIEN, "👀 Quién votó qué"));
}

function vistaCategoria(cat) {
  const mios = misVotos(cat.id), cuenta = conteo(cat);
  const instr = el("p", { class: "instruccion" }, cat.multiple
    ? "Puedes elegir VARIOS. Toca otra vez para quitar."
    : "Elige UNO. Puedes cambiarlo cuando quieras.");
  const grid = el("div", { class: "platos" });
  for (const o of cat.opciones) {
    const sel = mios.includes(o.id), n = cuenta[o.id].length;
    grid.append(el("button", {
      class: "plato" + (sel ? " sel" : ""), "aria-pressed": String(sel),
      on: { click: () => votar(cat, o) },
    },
      el("img", { src: o.foto, alt: o.nombre, loading: "lazy" }),
      el("span", { class: "marca" }, sel ? "✓" : cat.multiple ? "+" : ""),
      el("div", { class: "info" },
        el("div", { class: "nom" }, o.nombre),
        el("div", { class: "votos" }, n ? `${n} voto${n > 1 ? "s" : ""}` : "Sin votos aún")),
    ));
  }
  return [instr, grid];
}

async function votar(cat, o) {
  const mios = misVotos(cat.id);
  let nuevos;
  if (cat.multiple) nuevos = mios.includes(o.id) ? mios.filter((x) => x !== o.id) : [...mios, o.id];
  else nuevos = mios.includes(o.id) ? [] : [o.id];
  try { await guardar(yo, cat.id, nuevos); toast(nuevos.includes(o.id) ? `🎄 ${o.nombre}` : "Voto quitado"); }
  catch (e) { alert("No se pudo guardar el voto: " + e.message); }
}

function vistaResultados() {
  return M.categorias.map((cat) => {
    const cuenta = conteo(cat);
    const filas = cat.opciones.map((o) => ({ o, q: cuenta[o.id] })).sort((a, b) => b.q.length - a.q.length);
    const max = Math.max(1, ...filas.map((f) => f.q.length));
    const top = filas[0].q.length;
    const lideres = filas.filter((f) => top && f.q.length === top).map((f) => f.o.nombre);
    const votantes = Object.values(votos).filter((v) => v && v[cat.id] && v[cat.id].length).length;
    return el("div", { class: "tarjeta" },
      el("h3", {}, `${cat.emoji} ${cat.titulo}`, el("small", {}, `  · ${votantes} de ${PERSONAS.length} votaron${cat.multiple ? " (varias opciones)" : ""}`)),
      lideres.length ? el("div", { class: "ganador" }, (lideres.length > 1 ? "🤝 Empate: " : "🏆 Va ganando: ") + lideres.join(", ")) : null,
      ...filas.map((f) => el("div", { class: "barra" + (top && f.q.length === top ? " lider" : "") },
        el("div", { class: "lbl" }, f.o.nombre),
        el("div", { class: "pista" }, el("div", { class: "relleno", style: `width:${(f.q.length / max) * 100}%` })),
        el("div", { class: "num" }, String(f.q.length)),
        f.q.length ? el("div", { class: "quienes" }, f.q.join(", ")) : null)),
    );
  });
}

function vistaQuien() {
  const nombreOp = (cat, id) => (cat.opciones.find((o) => o.id === id) || { nombre: id }).nombre;
  const thead = el("tr", {}, el("th", {}, "Persona"), ...M.categorias.map((c) => el("th", {}, `${c.emoji} ${c.titulo}`)));
  const filas = PERSONAS.map((p) => el("tr", {}, el("td", {}, el("b", {}, p.nombre)),
    ...M.categorias.map((c) => {
      const ids = (votos[p.id] && votos[p.id][c.id]) || [];
      const l = `${c.emoji} ${c.titulo}`;
      return ids.length ? el("td", { "data-l": l }, ids.map((i) => nombreOp(c, i)).join(", ")) : el("td", { class: "falta", "data-l": l }, "—");
    })));
  return el("div", { class: "tarjeta" }, el("h3", {}, "👀 Quién votó qué"),
    el("div", { class: "scroll" }, el("table", { class: "tabla stack" }, el("thead", {}, thead), el("tbody", {}, ...filas))));
}

// ---------- Fotos de la familia (cinta que se desplaza sola) ----------
(function familia() {
  const fotos = M.fotosFamilia || [], cont = $("#familia");
  if (!fotos.length) return cont.remove();
  const giros = [-6, 4, -3, 5, -4, 3, -2];
  const textos = ["🎄", "❤️", "⭐", "🎁", "🎅", "✨", "🔔"];
  const cinta = el("div", { class: "cinta" });
  // La lista va dos veces para que el desfile no tenga fin
  for (let r = 0; r < 2; r++) fotos.forEach((src, i) => {
    const f = el("figure", { class: "polaroid", ...(r ? { "aria-hidden": "true" } : {}) },
      el("img", { src, alt: r ? "" : "Foto de la familia" }),
      el("figcaption", {}, textos[i % textos.length]));
    f.style.setProperty("--giro", `${giros[i % giros.length]}deg`);
    cinta.append(f);
  });
  cont.append(cinta);
})();

// ---------- Nieve ----------
(function nieve() {
  const n = $("#nieve");
  for (let i = 0; i < 40; i++) {
    const c = el("span", { class: "copo" }, "❄");
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = 8 + Math.random() * 16 + "px";
    c.style.animationDuration = 6 + Math.random() * 10 + "s";
    c.style.animationDelay = -Math.random() * 16 + "s";
    n.append(c);
  }
})();

$("#cambiar-persona").addEventListener("click", () => {
  yo = null; viendo = false; pestana = M.categorias[0].id; LS.del("menu-navidad-persona"); pintar();
});

pintar();
conectar().then(pintar).catch((e) => { $("#estado-conexion").textContent = "Error: " + e.message; });
