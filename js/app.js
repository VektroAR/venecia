/* Venecia Resto Bar: carta por secciones, buscador, lista de la mesa y accesos. Sin librerías. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id), raiz = document.documentElement;
  const el = (etiqueta, clase, texto) => { const e = document.createElement(etiqueta); if (clase) e.className = clase; if (texto !== undefined) e.textContent = texto; return e; };
  const pesos = (n) => typeof n === "number" ? "$ " + String(n).replace(/\B(?=(\d{3})+$)/g, ".") : "Consultar";
  const llano = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const guardar = (clave, valor) => { try { localStorage.setItem(clave, valor); } catch (e) { /* navegación privada */ } };
  const leer = (clave) => { try { return localStorage.getItem(clave); } catch (e) { return null; } };

  let lista = false;

  /* ---------- Datos en listas planas ---------- */
  const SECCIONES = [], PRODUCTOS = [];
  CARTA.forEach((grupo) => grupo.secciones.forEach((s) => {
    s.grupo = grupo; s.n = SECCIONES.push(s) - 1;
    s.filas = s.productos.map((x, i) => {
      if (typeof x === "string") return x; // subtítulo
      const [nombre, precio, detalle, marcas] = x, p = { id: s.id + "-" + i, nombre, precio: [].concat(precio), detalle: detalle || "", marcas: marcas || "", s };
      p.tamanos = p.precio.length > 1 ? s.tamanos : null; p.texto = " " + llano(nombre + " " + p.detalle + " " + s.nombre).replace(/[^a-z0-9]+/g, " ");
      Object.keys(TAMBIEN).forEach((k) => { if (p.texto.includes(" " + k)) p.texto += " " + TAMBIEN[k]; }); PRODUCTOS.push(p); return p;
    });
    s.lista = s.filas.filter((p) => p.id);
  }));
  const porId = new Map(PRODUCTOS.map((p) => [p.id, p]));
  /* En la lista de la mesa, "Huevo" o "Córdoba" solos no alcanzan: se aclara que es una pizza o una cerveza */
  const minus = (t) => t.charAt(0).toLowerCase() + t.slice(1);
  const EN_MESA = {
    combos: (n, p) => { const c = /^Combo [A-Z]\b/.exec(p.detalle); return c && !n.includes("Venecia") ? c[0] + ": " + minus(n) : n; },
    pizzas: (n) => /^Anchoas/.test(n) ? n : n === "Venecia" ? "Pizza Venecia" : (/^(Mozz|Espec|Fugaz|Napol|Calif|Alem|Cazu)/.test(n) ? "Pizza " : "Pizza de ") + minus(n),
    alplato: (n) => /^(Lomito|Hamb)/.test(n) ? n + ", al plato" : n,
    cervezas: (n) => "Cerveza " + (n === "Negra" ? "negra" : n), vinos: (n) => "Vino " + minus(n)
  };
  const nombreEnMesa = (p) => EN_MESA[p.s.id] ? EN_MESA[p.s.id](p.nombre, p) : p.nombre;

  /* ---------- Datos del local ---------- */
  $("direccion").textContent = LOCAL.direccion; $("galeria").textContent = LOCAL.galeria; $("localidad").textContent = LOCAL.localidad;
  $("telefono").textContent = LOCAL.telefono; $("llamar").href = "tel:" + LOCAL.telefonoLlamar;
  $("horarios").textContent = LOCAL.horarios.length ? "" : "A confirmar"; LOCAL.horarios.forEach((h) => $("horarios").append(el("div", "", h)));
  $("ir").href = LOCAL.ruta; $("opiniones").href = LOCAL.mapa; $("instagram").href = LOCAL.instagram;
  $("pie-origen").textContent = LOCAL.origen ? LOCAL.origen + " " : ""; $("mesa-llevar").textContent = LOCAL.paraLlevar;

  /* En el celular alcanza con la foto chica; en pantallas grandes va la otra */
  const foto = (nombre, tamanos, espera) => {
    const caja = el("span", "foto f-" + nombre), im = new Image(), junta = window.FOTOS_JUNTAS && window.FOTOS_JUNTAS[nombre]; im.alt = ""; im.decoding = "async"; if (espera) im.loading = "lazy";
    if (junta) im.src = junta; else { im.sizes = tamanos; im.srcset = "fotos/chica/" + nombre + ".webp 460w, fotos/" + nombre + ".webp 1000w"; im.src = "fotos/chica/" + nombre + ".webp"; }
    caja.append(im); return caja;
  };
  const calma = () => raiz.classList.contains("calma");
  const llevar = (y, suave) => { const top = Math.max(0, y); if (suave === false || calma() || !("scrollBehavior" in raiz.style)) window.scrollTo(0, top); else window.scrollTo({ top, behavior: "smooth" }); };
  const altura = (e) => e.getBoundingClientRect().top + window.pageYOffset, alto = () => $("solapas").offsetHeight;

  /* ---------- Las cuatro partes, en la primera pantalla ---------- */
  const lados = { desayunos: ["-18%", "0"], comidas: ["18%", "0"], postres: ["-18%", "0"], bebidas: ["18%", "0"] };
  CARTA.forEach((g, i) => {
    const a = el("a", "campo " + g.color + " c-" + g.id); a.href = "#" + g.id;
    a.style.setProperty("--dx", lados[g.id][0]); a.style.setProperty("--d", .1 + i * .09 + "s");
    a.append(el("h2", "cursiva", g.nombre), el("p", "", g.texto), foto(g.foto, "(min-width: 1000px) 31vw, 50vw"));
    a.addEventListener("click", (e) => { e.preventDefault(); verGrupo(g); llevar(altura($("carta"))); g.boton.focus({ preventScroll: true }); });
    $("momentos").append(a);
  });

  /* ---------- La carta: solapas arriba y franjas que se abren ---------- */
  let grupo = null, abierta = null;
  CARTA.forEach((g) => {
    const b = el("button", "", g.nombre); b.type = "button"; b.setAttribute("role", "tab"); b.id = "g-" + g.id; b.setAttribute("aria-controls", "franjas");
    b.addEventListener("click", () => { const y = altura($("carta")); verGrupo(g); if (window.pageYOffset > y) llevar(y, false); }); g.boton = b; $("grupos").append(b);
  });
  $("grupos").addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const g = CARTA[(CARTA.indexOf(grupo) + d + CARTA.length) % CARTA.length]; verGrupo(g); g.boton.focus();
  });
  function verGrupo(g, quieto) {
    if (g === grupo) return; grupo = g; abierta = null;
    CARTA.forEach((x) => { x.boton.setAttribute("aria-selected", x === g); x.boton.tabIndex = x === g ? 0 : -1; });
    const caja = $("franjas"), f = document.createDocumentFragment();
    g.secciones.forEach((s, n) => {
      const b = el("button", "banda " + s.color), nombre = el("span", "nombre"), t = el("span", "cursiva" + (s.titulo.length > 1 || s.nombre.length > 10 ? " dos" : "")), l = el("div", "lista");
      s.titulo.forEach((r, i) => t.append(el("i", "", r + (i < s.titulo.length - 1 ? " " : "")))); nombre.append(t, el("small", "", bajada(s)));
      b.type = "button"; b.id = "s-" + s.id; b.style.setProperty("--n", n); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "l-" + s.id);
      b.append(nombre, s.foto ? foto(s.foto, "(min-width: 1000px) 380px, 190px") : el("span", "destaque", LOCAL.mostrarPrecios ? pesos(s.lista[0].precio[0]) : ""), el("span", "flecha")); l.id = "l-" + s.id; l.hidden = true;
      b.addEventListener("click", () => { if (abierta === s) cerrar(); else abrir(s); }); s.banda = b; s.caja = l; f.append(b, l);
    });
    caja.textContent = ""; caja.append(f); caja.setAttribute("aria-label", g.nombre);
    caja.classList.remove("entra"); if (!quieto) { void caja.offsetWidth; caja.classList.add("entra"); }
    $("guia").textContent = ""; $("guia").append(el("b", "", "Tocá una sección para ver qué hay")); if (LOCAL.paraLlevar) $("guia").append(el("span", "", LOCAL.paraLlevar));
    if (g.secciones.length < 3) abrir(g.secciones[0], true); // si hay poco, la primera ya aparece abierta
    anotar(g.id);
  }
  function bajada(s) { return s.bajada || s.lista.length + " opciones"; }
  const anotar = (id) => { if (lista) history.replaceState(null, "", "#" + id); };
  function cerrar() {
    if (!abierta) return; const s = abierta; abierta = null; s.banda.setAttribute("aria-expanded", "false"); s.banda.querySelector("small").textContent = bajada(s);
    s.caja.hidden = true; s.caja.textContent = ""; anotar(s.grupo.id);
  }
  function abrir(s, quieto) {
    if (s.grupo !== grupo) verGrupo(s.grupo, true);
    if (s === abierta) return;
    const antes = s.banda.getBoundingClientRect().top; cerrar(); abierta = s;
    const ul = el("ul", "productos"), porTanda = quieto ? s.filas.length : 7; let hechas = 0;
    /* Primero lo que entra en la pantalla y el resto en los cuadros siguientes: un celular lento no se traba con 25 pizzas */
    const tanda = () => { const f = document.createDocumentFragment(), hasta = Math.min(s.filas.length, hechas + porTanda); for (; hechas < hasta; hechas++) { const p = s.filas[hechas]; f.append(p.id ? fila(p, hechas) : el("li", "subtitulo", p)); } ul.append(f); };
    const seguir = () => { if (abierta !== s || hechas >= s.filas.length) return; tanda(); setTimeout(() => requestAnimationFrame(seguir), 0); };
    tanda(); if (s.nota) s.caja.append(el("p", "nota", s.nota)); s.caja.append(ul);
    s.caja.classList.toggle("cambia", !quieto); s.caja.hidden = false; s.banda.setAttribute("aria-expanded", "true"); s.banda.querySelector("small").textContent = "Tocá para cerrar"; anotar(s.id);
    if (quieto) return;
    window.scrollBy(0, s.banda.getBoundingClientRect().top - antes); // al cerrar la de arriba, la que tocaste no se mueve de lugar
    llevar(altura(s.banda) - alto()); requestAnimationFrame(() => requestAnimationFrame(seguir));
  }
  const botonSumar = (p, i) => {
    const b = el("button", "sumar"); b.type = "button"; b.dataset.clave = p.id + ":" + i; b.append(el("i"), el("b"));
    b.addEventListener("click", () => { cambiar(b.dataset.clave, 1); b.classList.remove("late"); void b.offsetWidth; b.classList.add("late"); }); pintarBoton(b); return b;
  };
  const fila = (p, n) => {
    const s = p.s, li = el("li", "producto"), izq = el("div"), der = el("div", "opciones"); li.id = "p-" + p.id; if (n < 7) { li.style.setProperty("--n", n); li.className += " sube"; }
    izq.append(el("h4", "", p.nombre));
    const sinCarne = s.id === "pizzas" && p.marcas.includes("v");
    if (p.detalle || sinCarne) { const d = el("p", "detalle", p.detalle); if (sinCarne) { d.append(p.detalle ? ". " : "", el("span", "marca", "Sin carne")); } izq.append(d); }
    p.precio.forEach((v, i) => {
      if (v === null) return;
      const o = el("div", "opcion"); if (p.tamanos) o.append(el("span", "tam", p.tamanos[i])); if (LOCAL.mostrarPrecios) o.append(el("span", "precio", pesos(v)));
      o.append(botonSumar(p, i)); der.append(o);
    });
    li.append(izq, der); return li;
  };

  const llenar = (caja, ...hijos) => { caja.textContent = ""; caja.append(...hijos); };

  /* ---------- Tu mesa: una lista para no olvidarse de nada ---------- */
  let mesa = {}; try { mesa = JSON.parse(leer("venecia-mesa")) || {}; } catch (e) { mesa = {}; }
  const detalleDe = (clave) => { const [id, i] = clave.split(":"), p = porId.get(id); return p && p.precio[+i] ? { p, i: +i, precio: p.precio[+i], tam: p.tamanos ? p.tamanos[+i] : "" } : null; };
  Object.keys(mesa).forEach((k) => { if (!detalleDe(k) || !(mesa[k] > 0)) delete mesa[k]; });
  function cambiar(clave, cuanto) {
    const n = Math.min(99, (mesa[clave] || 0) + cuanto); if (n > 0) mesa[clave] = n; else delete mesa[clave];
    guardar("venecia-mesa", JSON.stringify(mesa)); pintarCuentas();
  }
  function pintarCuentas() {
    const total = Object.values(mesa).reduce((a, b) => a + b, 0);
    document.querySelectorAll("[data-cuenta]").forEach((c) => { c.hidden = !total; c.textContent = total; });
    document.querySelectorAll(".sumar").forEach(pintarBoton);
  }
  function pintarBoton(b) {
      const n = mesa[b.dataset.clave] || 0, d = detalleDe(b.dataset.clave); b.classList.toggle("tiene", n > 0); b.lastChild.textContent = n || "";
      b.setAttribute("aria-label", "Agregar a tu mesa: " + nombreEnMesa(d.p) + (d.tam ? ", " + d.tam.toLowerCase() : "") + (n ? ". Hay " + n : ""));
  }
  function pintarMesa() {
    const claves = Object.keys(mesa), caja = $("mesa"); $("mesa-pie").hidden = !claves.length;
    if (!claves.length) {
      const v = el("p", "vacio", "Todavía no elegiste nada. En la carta, tocá el signo + de cada producto y se anota acá, para tener el pedido listo cuando te atiendan."), b = el("button", "boton lleno", "Ver la carta"); b.type = "button";
      b.addEventListener("click", () => { cerrarPanel($("panel-mesa")); llevar(altura($("carta"))); }); llenar(caja, v, b); return;
    }
    let total = 0, falta = false; const cuesta = (d, n) => typeof d.precio === "number" ? pesos(d.precio * n) : "Precio a consultar";
    llenar(caja, ...claves.map((k) => {
      const d = detalleDe(k), r = el("div", "renglon"), izq = el("div"), c = el("div", "cantidad"), menos = el("button", "menos"), mas = el("button", "mas"), num = el("output", "", mesa[k]); if (typeof d.precio === "number") total += d.precio * mesa[k]; else falta = true;
      const datos = [d.tam, LOCAL.mostrarPrecios ? cuesta(d, mesa[k]) : ""].filter(Boolean).join(", ");
      izq.append(el("b", "", nombreEnMesa(d.p)), el("small", "", datos)); menos.type = mas.type = "button";
      menos.setAttribute("aria-label", "Quitar uno: " + nombreEnMesa(d.p)); mas.setAttribute("aria-label", "Sumar uno: " + nombreEnMesa(d.p));
      const tocar = (n, cual) => { cambiar(k, n); pintarMesa(); const f = [...caja.querySelectorAll(".renglon")].find((x) => x.dataset.clave === k); (f ? f.querySelector(cual) : $("panel-mesa").querySelector(".cerrar")).focus(); };
      menos.addEventListener("click", () => tocar(-1, ".menos")); mas.addEventListener("click", () => tocar(1, ".mas"));
      r.dataset.clave = k; c.append(menos, num, mas); r.append(izq, c); return r;
    }));
    $("total-texto").textContent = LOCAL.mostrarPrecios ? (falta ? "Total, sin lo que hay que consultar" : "Total") : ""; $("total").textContent = LOCAL.mostrarPrecios ? pesos(total) : "";
  }
  $("vaciar").addEventListener("click", () => { mesa = {}; guardar("venecia-mesa", "{}"); pintarCuentas(); pintarMesa(); $("panel-mesa").querySelector(".cerrar").focus(); });
  $("pasar").addEventListener("click", () => compartir("Venecia Resto Bar", Object.keys(mesa).map((k) => { const d = detalleDe(k); return mesa[k] + " " + nombreEnMesa(d.p) + (d.tam ? " (" + d.tam.toLowerCase() + ")" : ""); }).join("\n"), "Lista copiada"));
  $("avisar").addEventListener("click", () => compartir("Venecia Resto Bar", "Venecia Resto Bar, " + LOCAL.direccion + ", " + LOCAL.localidad + "\n" + LOCAL.mapa, "Ubicación copiada"));

  let reloj; const avisar = (t) => { const a = $("aviso"), abierto = document.querySelector("dialog[open]"); (abierto || document.body).append(a); void a.offsetWidth; a.textContent = t; a.classList.add("ve"); clearTimeout(reloj); reloj = setTimeout(() => a.classList.remove("ve"), 2400); };
  async function compartir(titulo, texto, listo) {
    if (navigator.share) { try { await navigator.share({ title: titulo, text: texto }); return; } catch (e) { if (e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(texto); avisar(listo); return; } catch (e) { /* sigue con la forma vieja */ }
    const c = el("textarea"); c.value = texto; c.style.cssText = "position:fixed;top:0;opacity:0"; (document.querySelector("dialog[open]") || document.body).append(c); c.select();
    const bien = document.execCommand("copy"); c.remove(); avisar(bien ? listo : "No se pudo copiar. Probá desde otro navegador.");
  }

  /* ---------- Buscador ---------- */
  const busca = $("busca"), hallados = $("hallados");
  const FILTROS = [["Sin carne ni pescado", (p) => p.marcas.includes("v") && p.s.grupo.id === "comidas"], ["Promos y combos", (p) => p.marcas.includes("p")]];
  const resaltar = (texto, palabras) => {
    const n = llano(texto), f = document.createDocumentFragment(); let i = 0;
    if (n.length !== texto.length) { f.append(texto); return f; }
    while (i < texto.length) {
      let mejor = -1, largo = 0; palabras.forEach((q) => { let j = n.indexOf(q, i); while (j > 0 && /[a-z0-9]/.test(n[j - 1])) j = n.indexOf(q, j + 1); if (j >= 0 && (mejor < 0 || j < mejor)) { mejor = j; largo = q.length; } });
      if (mejor < 0) { f.append(texto.slice(i)); break; }
      f.append(texto.slice(i, mejor), el("mark", "", texto.slice(mejor, mejor + largo))); i = mejor + largo;
    }
    return f;
  };
  const resultado = (p, palabras) => {
    const b = el("button", "hallado"), n = el("b"), d = el("span"); b.type = "button"; n.append(resaltar(p.nombre, palabras)); d.append(p.s.nombre + (p.detalle ? ". " : ""), resaltar(p.detalle, palabras));
    b.append(n, d); if (LOCAL.mostrarPrecios) b.append(el("i", "", pesos(p.precio.find((v) => typeof v === "number") || "")));
    b.addEventListener("click", () => { cerrarPanel($("panel-buscar")); mostrar(p); }); return b;
  };
  function mostrar(p) {
    abrir(p.s, true); const li = $("p-" + p.id);
    llevar(altura(li) - Math.max(alto() + 20, (window.innerHeight - li.offsetHeight) / 2.6)); li.classList.add("marcado"); setTimeout(() => li.classList.remove("marcado"), 2600);
    const b = li.querySelector(".sumar"); if (b) b.focus({ preventScroll: true });
  }
  function buscarAhora() {
    const palabras = llano(busca.value).split(/\s+/).filter((x) => x.length > 1 && !/^(de|del|con|la|el|las|los|al|en|para|una?|por)$/.test(x));
    if (!palabras.length) {
      const c = el("div", "antojos"); ANTOJOS.forEach((a) => { const b = el("button", "", a); b.type = "button"; b.addEventListener("click", () => { busca.value = a; buscarAhora(); hallados.scrollTop = 0; }); c.append(b); });
      const f = el("div", "antojos"); FILTROS.forEach(([nombre, prueba]) => { const b = el("button", "", nombre); b.type = "button"; b.addEventListener("click", () => listar(PRODUCTOS.filter(prueba), [], nombre)); f.append(b); });
      llenar(hallados, el("h3", "", "Probá con"), c, el("h3", "", "Ver solamente"), f); return;
    }
    const valor = (p) => { const n = llano(p.nombre); return palabras.reduce((a, q) => a + (n.startsWith(q) ? 3 : n.includes(q) ? 2 : 0), 0); };
    listar(PRODUCTOS.filter((p) => palabras.every((q) => p.texto.includes(" " + q))).sort((a, b) => valor(b) - valor(a)), palabras);
  }
  function listar(lista, palabras, titulo) {
    if (!lista.length) { llenar(hallados, el("p", "vacio", "No encontramos “" + busca.value.trim() + "” en la carta. Probá con otra palabra o con un ingrediente.")); return; }
    llenar(hallados, el("h3", "", (titulo ? titulo + ": " : "") + (lista.length === 1 ? "1 producto" : lista.length + " productos")), ...lista.map((p) => resultado(p, palabras))); hallados.scrollTop = 0;
  }
  busca.addEventListener("input", buscarAhora);
  busca.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const r = hallados.querySelector(".hallado"); if (r) r.click(); } });

  /* ---------- Paneles ---------- */
  const paneles = { buscar: () => { busca.value = ""; buscarAhora(); }, mesa: pintarMesa };
  let volver = null;
  const cerrarPanel = (d) => { if (d.close) d.close(); else { d.removeAttribute("open"); raiz.style.overflow = ""; if (volver) volver.focus({ preventScroll: true }); } };
  document.querySelectorAll("[data-abre]").forEach((b) => b.addEventListener("click", () => {
    const d = $("panel-" + b.dataset.abre); volver = b; paneles[b.dataset.abre](); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); raiz.style.overflow = "hidden"; if (b.dataset.abre === "buscar") busca.focus();
  }));
  document.querySelectorAll("dialog").forEach((d) => {
    d.querySelector(".cerrar").addEventListener("click", () => cerrarPanel(d));
    d.addEventListener("click", (e) => { if (e.target === d) cerrarPanel(d); });
    d.addEventListener("close", () => { raiz.style.overflow = ""; });
  });

  /* ---------- Enlaces internos y arranque ---------- */
  document.querySelectorAll('a[href="#carta"], a[href="#lugar"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); const d = $(a.hash.slice(1)); llevar(altura(d)); d.focus({ preventScroll: true }); }));
  const textoCalma = () => { $("calma").textContent = calma() ? "Ver con animaciones" : "Ver sin animaciones"; };
  $("calma").addEventListener("click", () => { raiz.classList.toggle("calma"); guardar("venecia-calma", calma() ? "1" : "0"); textoCalma(); }); textoCalma();

  const pedida = location.hash.slice(1), s = SECCIONES.find((x) => x.id === pedida), g = CARTA.find((x) => x.id === pedida);
  verGrupo(s ? s.grupo : g || CARTA[0], true); if (s) abrir(s, true);
  if (s || g) requestAnimationFrame(() => llevar(s ? altura(s.banda) - alto() : altura($("carta")), false));
  pintarCuentas(); lista = true;
})();
