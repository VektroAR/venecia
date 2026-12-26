/* Venecia Resto Bar: carta por secciones, buscador, lista de la mesa y accesos. Sin librerías. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id), raiz = document.documentElement;
  const el = (etiqueta, clase, texto) => { const e = document.createElement(etiqueta); if (clase) e.className = clase; if (texto !== undefined) e.textContent = texto; return e; };
  const pesos = (n) => "$ " + String(n).replace(/\B(?=(\d{3})+$)/g, ".");
  const llano = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const guardar = (clave, valor) => { try { localStorage.setItem(clave, valor); } catch (e) { /* navegación privada */ } };
  const leer = (clave) => { try { return localStorage.getItem(clave); } catch (e) { return null; } };

  /* ---------- Datos en listas planas ---------- */
  const SECCIONES = [], PRODUCTOS = [];
  CARTA.forEach((grupo) => grupo.secciones.forEach((s) => {
    s.grupo = grupo; s.n = SECCIONES.push(s) - 1;
    s.lista = s.productos.map(([nombre, precio, detalle, marcas], i) => {
      const p = { id: s.id + "-" + i, nombre, precio: [].concat(precio), detalle: detalle || "", marcas: marcas || "", s };
      p.texto = " " + llano(nombre + " " + p.detalle + " " + s.nombre).replace(/[^a-z0-9ñ]+/g, " "); PRODUCTOS.push(p); return p;
    });
  }));
  const porId = new Map(PRODUCTOS.map((p) => [p.id, p]));
  /* En la lista de la mesa, "Napolitana" solo no alcanza: se aclara si es pizza o milanesa */
  const PREFIJOS = { hamburguesas: "Hamburguesa", pizzas: "Pizza", completos: "Desayuno", milanesas: "Milanesa", ensaladas: "Ensalada", cervezas: "Cerveza" };
  const nombreEnMesa = (p) => {
    const antes = PREFIJOS[p.s.id]; if (!antes || p.nombre.startsWith(antes) || p.nombre.startsWith("Bandeja")) return p.nombre;
    return antes + " " + (/^(Venecia|IPA|César|Radler)/.test(p.nombre) ? p.nombre : p.nombre.charAt(0).toLowerCase() + p.nombre.slice(1));
  };

  /* ---------- Datos del local ---------- */
  $("direccion").textContent = LOCAL.direccion; $("galeria").textContent = LOCAL.galeria; $("localidad").textContent = LOCAL.localidad;
  $("telefono").textContent = LOCAL.telefono; $("llamar").href = "tel:" + LOCAL.telefonoLlamar;
  $("horarios").textContent = LOCAL.horarios.length ? "" : "A confirmar"; LOCAL.horarios.forEach((h) => $("horarios").append(el("div", "", h)));
  $("ir").href = LOCAL.ruta; $("mapa").href = LOCAL.mapa; $("opiniones").href = LOCAL.mapa; $("instagram").href = LOCAL.instagram;
  $("muestra").hidden = !LOCAL.deMuestra; $("pie-muestra").textContent = LOCAL.deMuestra ? "La carta, los precios y los horarios son de muestra. " : "";

  /* ---------- Título en cursiva que se descubre ---------- */
  const traza = (etiqueta, renglones, espera) => {
    const t = el(etiqueta, "cursiva traza" + (espera ? " espera" : ""));
    renglones.forEach((r, i) => { const a = el("span"), b = el("span", "", r + (i < renglones.length - 1 ? " " : "")); a.append(b); t.append(a); });
    return t;
  };
  const foto = (nombre, lista) => {
    const caja = el("div", "foto f-" + nombre), im = new Image(); im.alt = ""; im.decoding = "async"; if (lista) im.loading = "lazy";
    im.src = (window.FOTOS_JUNTAS && window.FOTOS_JUNTAS[nombre]) || "fotos/" + nombre + ".webp"; caja.append(im); return caja;
  };

  /* ---------- Los cuatro momentos ---------- */
  const lados = { desayunos: ["-14%", "0"], comidas: ["14%", "0"], postres: ["0", "14%"], bebidas: ["0", "12%"] };
  CARTA.forEach((g) => {
    const a = el("a", "campo espera " + g.color + " c-" + g.id); a.href = "#" + g.secciones[0].id;
    a.style.setProperty("--dx", lados[g.id][0]); a.style.setProperty("--dy", lados[g.id][1]);
    a.append(traza("h2", g.id === "desayunos" ? ["Desayunos", "y meriendas"] : [g.nombre], true), el("p", "", g.texto), foto(g.foto, true));
    a.addEventListener("click", (e) => { e.preventDefault(); abrir(g.secciones[0].id); llevar($("carta")); });
    $("momentos").append(a);
  });

  /* ---------- La carta: una sección por vez ---------- */
  const grupos = $("grupos"), rubrica = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  rubrica.setAttribute("viewBox", "0 0 100 12"); rubrica.setAttribute("preserveAspectRatio", "none"); rubrica.setAttribute("class", "rubrica"); rubrica.setAttribute("aria-hidden", "true");
  rubrica.innerHTML = '<path d="M0 9.500C18 4 40 2.600 60 4C76 5.200 88 5 100 1.500C90 8 74 9 58 7.600C40 6 20 6.500 0 9.500Z"/>';
  CARTA.forEach((g) => {
    const b = el("button", "", g.corto); b.type = "button"; b.setAttribute("role", "tab"); b.id = "g-" + g.id; b.setAttribute("aria-controls", "hoja");
    b.addEventListener("click", () => abrir(g.secciones[0].id)); g.boton = b; grupos.append(b);
  });
  grupos.append(rubrica);
  grupos.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const i = CARTA.indexOf(actual.grupo), g = CARTA[(i + d + CARTA.length) % CARTA.length]; abrir(g.secciones[0].id); g.boton.focus();
  });
  const subrayar = () => {
    if (!actual) return; const b = actual.grupo.boton, ancho = b.offsetWidth - 10;
    const arriba = getComputedStyle(grupos).flexDirection === "column" ? b.offsetTop + b.offsetHeight - 13 : 0;
    rubrica.style.transform = `translate3d(${b.offsetLeft + 5}px, ${arriba}px, 0) scaleX(${ancho / 100})`;
  };

  let actual = null;
  const botonSumar = (p, i) => {
    const b = el("button", "sumar"); b.type = "button"; b.dataset.clave = p.id + ":" + i; b.append(el("b"));
    b.addEventListener("click", () => { cambiar(b.dataset.clave, 1); b.classList.remove("late"); void b.offsetWidth; b.classList.add("late"); }); return b;
  };
  const fila = (p, n) => {
    const s = p.s, li = el("li", "producto"), izq = el("div"), der = el("div", "opciones"); li.id = "p-" + p.id; li.style.setProperty("--n", Math.min(n, 11));
    izq.append(el("h4", "", p.nombre));
    const sinCarne = s.grupo.id === "comidas" && p.marcas.includes("v");
    if (p.detalle || sinCarne) { const d = el("p", "detalle", p.detalle); if (sinCarne) { d.append(p.detalle ? ". " : "", el("span", "marca", "Sin carne")); } izq.append(d); }
    p.precio.forEach((v, i) => {
      const o = el("div", "opcion"); if (s.tamanos) o.append(el("span", "tam", s.tamanos[i])); if (LOCAL.mostrarPrecios) o.append(el("span", "precio", pesos(v)));
      o.append(botonSumar(p, i)); der.append(o);
    });
    li.append(izq, der); return li;
  };

  function abrir(id, quieto) {
    const s = SECCIONES.find((x) => x.id === id); if (!s || s === actual) return;
    const primera = !actual, otroGrupo = primera || actual.grupo !== s.grupo; actual = s;
    if (otroGrupo) {
      CARTA.forEach((g) => { const si = g === s.grupo; g.boton.setAttribute("aria-selected", si); g.boton.tabIndex = si ? 0 : -1; });
      $("secciones").replaceChildren(...s.grupo.secciones.map((x) => {
        const b = el("button"); b.type = "button"; b.append(el("span", "", x.nombre)); b.addEventListener("click", () => abrir(x.id)); x.boton = b; return b;
      }));
      subrayar();
    }
    s.grupo.secciones.forEach((x) => x.boton.setAttribute("aria-current", x === s));

    const b = el("div", "banda " + s.color + (s.titulo.some((t) => t.length > 11) ? " muylarga" : s.titulo.some((t) => t.length > 7) ? " larga" : "")), t = traza("h3", s.titulo, !primera); b.append(t, foto(s.foto, primera));
    const viejas = [...$("bandas").children]; $("bandas").append(b);
    if (primera || quieto) viejas.forEach((v) => v.remove());
    else { b.classList.add("entra"); setTimeout(() => viejas.forEach((v) => v.remove()), 700); }
    if (!primera) requestAnimationFrame(() => requestAnimationFrame(() => t.classList.remove("espera")));

    $("nota").textContent = s.nota; $("nota").hidden = !s.nota;
    $("productos").replaceChildren(...s.lista.map(fila));
    $("hoja").classList.remove("cambia"); if (!primera && !quieto) { void $("hoja").offsetWidth; $("hoja").classList.add("cambia"); }
    $("hoja").setAttribute("aria-label", s.nombre);
    $("sigue").textContent = "Seguir con " + SECCIONES[(s.n + 1) % SECCIONES.length].nombre.toLowerCase();
    pintarCuentas();
    if (!primera) history.replaceState(null, "", "#" + s.id);
  }
  $("sigue").addEventListener("click", () => { abrir(SECCIONES[(actual.n + 1) % SECCIONES.length].id); llevar($("indice")); actual.boton.focus({ preventScroll: true }); });

  const calma = () => raiz.classList.contains("calma");
  const llevar = (destino, resto) => window.scrollTo({ top: Math.max(0, destino.getBoundingClientRect().top + window.scrollY - (resto || 0)), behavior: calma() ? "auto" : "smooth" });

  /* ---------- Tu mesa: una lista para no olvidarse de nada ---------- */
  let mesa = {}; try { mesa = JSON.parse(leer("venecia-mesa")) || {}; } catch (e) { mesa = {}; }
  const detalleDe = (clave) => { const [id, i] = clave.split(":"), p = porId.get(id); return p && p.precio[+i] !== undefined ? { p, i: +i, precio: p.precio[+i] } : null; };
  Object.keys(mesa).forEach((k) => { if (!detalleDe(k) || !(mesa[k] > 0)) delete mesa[k]; });
  function cambiar(clave, cuanto) {
    const n = Math.min(99, (mesa[clave] || 0) + cuanto); if (n > 0) mesa[clave] = n; else delete mesa[clave];
    guardar("venecia-mesa", JSON.stringify(mesa)); pintarCuentas();
  }
  function pintarCuentas() {
    const total = Object.values(mesa).reduce((a, b) => a + b, 0);
    document.querySelectorAll("[data-cuenta]").forEach((c) => { c.hidden = !total; c.textContent = total; });
    document.querySelectorAll(".sumar").forEach((b) => {
      const n = mesa[b.dataset.clave] || 0, d = detalleDe(b.dataset.clave); b.classList.toggle("tiene", n > 0); if (n) b.firstChild.textContent = n;
      b.setAttribute("aria-label", "Agregar a tu mesa: " + nombreEnMesa(d.p) + (d.p.s.tamanos ? ", " + d.p.s.tamanos[d.i].toLowerCase() : "") + (n ? ". Hay " + n : ""));
    });
  }
  function pintarMesa() {
    const claves = Object.keys(mesa), caja = $("mesa"); $("mesa-pie").hidden = !claves.length;
    if (!claves.length) {
      const v = el("p", "vacio", "Todavía no elegiste nada. En la carta, tocá el signo + de cada producto y se anota acá, para tener el pedido listo cuando te atiendan."), b = el("button", "boton lleno", "Ver la carta"); b.type = "button";
      b.addEventListener("click", () => { $("panel-mesa").close(); llevar($("carta")); }); caja.replaceChildren(v, b); return;
    }
    let total = 0;
    caja.replaceChildren(...claves.map((k) => {
      const d = detalleDe(k), r = el("div", "renglon"), izq = el("div"), c = el("div", "cantidad"), menos = el("button", "menos"), mas = el("button", "mas"), num = el("output", "", mesa[k]); total += d.precio * mesa[k];
      const tam = d.p.s.tamanos ? d.p.s.tamanos[d.i] : "", datos = [tam, LOCAL.mostrarPrecios ? pesos(d.precio * mesa[k]) : ""].filter(Boolean).join(", ");
      izq.append(el("b", "", nombreEnMesa(d.p)), el("small", "", datos)); menos.type = mas.type = "button";
      menos.setAttribute("aria-label", "Quitar uno: " + nombreEnMesa(d.p)); mas.setAttribute("aria-label", "Sumar uno: " + nombreEnMesa(d.p));
      const tocar = (n, cual) => { cambiar(k, n); pintarMesa(); const f = [...caja.querySelectorAll(".renglon")].find((x) => x.dataset.clave === k); (f ? f.querySelector(cual) : $("panel-mesa").querySelector(".cerrar")).focus(); };
      menos.addEventListener("click", () => tocar(-1, ".menos")); mas.addEventListener("click", () => tocar(1, ".mas"));
      r.dataset.clave = k; c.append(menos, num, mas); r.append(izq, c); return r;
    }));
    $("total-texto").textContent = LOCAL.mostrarPrecios ? (LOCAL.deMuestra ? "Total, con precios de ejemplo" : "Total") : ""; $("total").textContent = LOCAL.mostrarPrecios ? pesos(total) : "";
  }
  $("vaciar").addEventListener("click", () => { mesa = {}; guardar("venecia-mesa", "{}"); pintarCuentas(); pintarMesa(); $("panel-mesa").querySelector(".cerrar").focus(); });
  $("pasar").addEventListener("click", () => compartir("Venecia Resto Bar", Object.keys(mesa).map((k) => { const d = detalleDe(k); return mesa[k] + " " + nombreEnMesa(d.p) + (d.p.s.tamanos ? " (" + d.p.s.tamanos[d.i].toLowerCase() + ")" : ""); }).join("\n"), "Lista copiada"));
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
  const FILTROS = [["Sin carne ni pescado", (p) => p.marcas.includes("v") && p.s.grupo.id === "comidas"], ["Para compartir", (p) => p.marcas.includes("c")]];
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
    b.append(n, d); if (LOCAL.mostrarPrecios) b.append(el("i", "", pesos(p.precio[0])));
    b.addEventListener("click", () => { $("panel-buscar").close(); mostrar(p); }); return b;
  };
  function mostrar(p) {
    abrir(p.s.id, true); const li = $("p-" + p.id);
    llevar(li, Math.max(90, (window.innerHeight - li.offsetHeight) / 2.4)); li.classList.add("marcado"); setTimeout(() => li.classList.remove("marcado"), 2600);
    const b = li.querySelector(".sumar"); if (b) b.focus({ preventScroll: true });
  }
  function buscarAhora() {
    const palabras = llano(busca.value).split(/\s+/).filter((x) => x.length > 1 && !/^(de|del|con|la|el|las|los|al|en|para|una?|por)$/.test(x));
    if (!palabras.length) {
      const c = el("div", "antojos"); ANTOJOS.forEach((a) => { const b = el("button", "", a); b.type = "button"; b.addEventListener("click", () => { busca.value = a; buscarAhora(); hallados.scrollTop = 0; }); c.append(b); });
      const f = el("div", "antojos"); FILTROS.forEach(([nombre, prueba]) => { const b = el("button", "", nombre); b.type = "button"; b.addEventListener("click", () => listar(PRODUCTOS.filter(prueba), [], nombre)); f.append(b); });
      hallados.replaceChildren(el("h3", "", "Lo más buscado"), c, el("h3", "", "Ver solamente"), f); return;
    }
    const valor = (p) => { const n = llano(p.nombre); return palabras.reduce((a, q) => a + (n.startsWith(q) ? 3 : n.includes(q) ? 2 : 0), 0); };
    listar(PRODUCTOS.filter((p) => palabras.every((q) => p.texto.includes(" " + q))).sort((a, b) => valor(b) - valor(a)), palabras);
  }
  function listar(lista, palabras, titulo) {
    if (!lista.length) { hallados.replaceChildren(el("p", "vacio", "No encontramos “" + busca.value.trim() + "” en la carta. Probá con otra palabra o con un ingrediente.")); return; }
    hallados.replaceChildren(el("h3", "", (titulo ? titulo + ": " : "") + (lista.length === 1 ? "1 producto" : lista.length + " productos")), ...lista.map((p) => resultado(p, palabras))); hallados.scrollTop = 0;
  }
  busca.addEventListener("input", buscarAhora);
  busca.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const r = hallados.querySelector(".hallado"); if (r) r.click(); } });

  /* ---------- Paneles ---------- */
  const paneles = { buscar: () => { busca.value = ""; buscarAhora(); }, mesa: pintarMesa };
  document.querySelectorAll("[data-abre]").forEach((b) => b.addEventListener("click", () => {
    const d = $("panel-" + b.dataset.abre); paneles[b.dataset.abre](); d.showModal(); raiz.style.overflow = "hidden"; if (b.dataset.abre === "buscar") busca.focus();
  }));
  document.querySelectorAll("dialog").forEach((d) => {
    d.querySelector(".cerrar").addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => { raiz.style.overflow = ""; });
  });

  /* ---------- Enlaces internos, barra y apariciones ---------- */
  document.querySelectorAll('a[href="#carta"], a[href="#lugar"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); const d = $(a.hash.slice(1)); llevar(d); d.focus({ preventScroll: true }); }));
  const una = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; una.unobserve(e.target); e.target.classList.remove("espera"); e.target.querySelectorAll(".espera").forEach((x) => x.classList.remove("espera"));
  }), { threshold: .3 });
  document.querySelectorAll(".campo, .carta-cabeza, .lugar-datos, .mapa").forEach((x) => { if (calma()) { x.classList.remove("espera"); x.querySelectorAll(".espera").forEach((y) => y.classList.remove("espera")); } else una.observe(x); });
  new IntersectionObserver(([e]) => { $("barra").classList.toggle("fuera", e.intersectionRatio > .35); $("taza").classList.toggle("quieto", !e.isIntersecting); }, { threshold: [0, .35, .36] }).observe($("inicio"));

  /* El vapor sale siempre del café, sea cual sea el tamaño de la foto */
  const cafe = document.querySelector(".cafe"), vapor = document.querySelector(".vapor");
  const medir = () => {
    raiz.style.setProperty("--barra", $("barra").offsetHeight + "px"); subrayar();
    const w = cafe.clientWidth, h = cafe.clientHeight, e = Math.min(w / 1500, h / 1070), y = parseFloat(getComputedStyle(cafe).objectPosition.split(" ")[1]) / 100;
    vapor.style.left = cafe.offsetLeft + (w - 1500 * e) / 2 + 815 * e + "px"; const boca = cafe.offsetTop + (h - 1070 * e) * y + 205 * e; vapor.style.top = boca + "px";
    vapor.style.setProperty("--v", Math.max(40, Math.min(560 * e, boca * .82)) + "px"); // nunca llega a tocar el texto de arriba
  };

  const textoCalma = () => { $("calma").textContent = calma() ? "Ver con animaciones" : "Ver sin animaciones"; };
  $("calma").addEventListener("click", () => { raiz.classList.toggle("calma"); guardar("venecia-calma", calma() ? "1" : "0"); textoCalma(); document.querySelectorAll(".espera").forEach((x) => x.classList.remove("espera")); });

  textoCalma();
  const pedida = location.hash.slice(1), hay = SECCIONES.some((s) => s.id === pedida);
  abrir(hay ? pedida : SECCIONES[0].id); medir(); if (hay) requestAnimationFrame(() => $("carta").scrollIntoView());
  addEventListener("resize", medir); if (document.fonts) document.fonts.ready.then(medir); addEventListener("load", medir);
})();
