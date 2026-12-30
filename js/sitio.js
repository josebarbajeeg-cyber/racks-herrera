/* Datos del catálogo 2026. Para cambiar un precio, edita solo este archivo. */
const WHATSAPP = '5213223505201';

const MODELOS = {
  mini:       { nombre: 'Mini Rack', w: .90, h: 1.50, d: .60, bahias: 1, carga: 150, precios: { 3: 1299 } },
  industrial: { nombre: 'Mini Rack Industrial', w: 1.65, h: 2.20, d: .60, bahias: 1, carga: 300, precios: { 3: 2399, 4: 3099 } },
  doble:      { nombre: 'Mini Rack Doble', w: 3.23, h: 2.20, d: .60, bahias: 2, carga: 300, precios: { 3: 4548 } }
};

/* p = postes, v = vigas, c = charolas */
const COLORES = {
  'azul-naranja': { nombre: 'azul con naranja', p: '#1C46C4', v: '#FF5A12', c: '#FF5A12' },
  'azul-blanco':  { nombre: 'azul con blanco', p: '#1C46C4', v: '#1C46C4', c: '#F2F3F2' },
  'blanco-azul':  { nombre: 'blanco con azul', p: '#F2F3F2', v: '#1D3F94', c: '#1D3F94' },
  'blanco-rojo':  { nombre: 'blanco con rojo', p: '#F2F3F2', v: '#B5121F', c: '#F2F3F2' },
  'negro-rojo':   { nombre: 'negro con rojo', p: '#24262B', v: '#D3201F', c: '#2E3036' },
  'negro-verde':  { nombre: 'negro con verde', p: '#24262B', v: '#0E7A45', c: '#0E7A45' },
  'blanco-ambar': { nombre: 'blanco con ámbar', p: '#F2F3F2', v: '#E8930C', c: '#F2F3F2' },
  'rosa-negro':   { nombre: 'rosa con negro', p: '#E0529C', v: '#2A2C31', c: '#2A2C31' },
  'gris':         { nombre: 'gris', p: '#8E979F', v: '#8E979F', c: '#A9B1B8' }
};

const PRODUCTOS = [
  { id: 'mini-rack', nombre: 'Mini Rack', desde: 1299, unico: true, modelo: 'mini', color: 'azul-naranja',
    texto: 'Compacto, para comercios, talleres, oficinas y bodegas pequeñas. Se arma rápido y se reubica fácil.',
    datos: { Medidas: '1.50 m de alto, 0.90 de frente, 0.60 de fondo', Carga: '150 kg por nivel', Colores: 'Azul con naranja o azul con blanco', Modelo: 'MR-150' },
    precios: [['3 niveles ajustables', 1299]] },
  { id: 'industrial', nombre: 'Mini Rack Industrial', desde: 2399, modelo: 'industrial', color: 'azul-naranja',
    texto: 'Nuestro modelo más vendido. Dos charolas de lámina por nivel y altura regulable.',
    datos: { Medidas: '2.20 m de alto, 1.65 de frente, 0.60 de fondo', Carga: 'Hasta 300 kg por nivel', Colores: 'Azul con naranja, negro, rojo, verde, gris con blanco', Modelo: 'MRI-220' },
    precios: [['3 niveles', 2399], ['4 niveles', 3099]] },
  { id: 'doble', nombre: 'Mini Rack Doble', desde: 4548, unico: true, modelo: 'doble', color: 'azul-naranja',
    texto: 'Dos secciones unidas por un marco central compartido. Aprovecha muros largos y se puede ampliar con más módulos.',
    datos: { Medidas: '2.20 m de alto, 3.23 de frente, 0.60 de fondo', Carga: '300 kg por nivel', Ideal: 'Ferreterías, refaccionarias, talleres y e-commerce', Modelo: 'MRD-323' },
    precios: [['Doble módulo, 3 niveles', 4548]] },
  { id: 'picking', nombre: 'Rack Picking', desde: 2399, unico: true,
    texto: 'Para surtir por pieza o por caja. Se conecta en filas continuas hasta llenar los pasillos de tu almacén.',
    datos: { Medidas: '2.20 m de alto, 1.65 por módulo, 0.60 de fondo', Carga: 'Hasta 300 kg por nivel', Modelo: 'RP-220' },
    precios: [['Módulo de 3 niveles', 2399]] },
  { id: 'anaquel', nombre: 'Anaquel Metálico', desde: 499,
    texto: 'Práctico y económico para tiendas, papelerías, oficinas y despensas. Incluye 4 charolas.',
    datos: { Largo: '85 cm', Modelo: 'ANQ-4C' },
    precios: [['Fondo de 23 cm', 499], ['Fondo de 30 cm', 599], ['Fondo de 40 cm', 849], ['Fondo de 45 cm', 949], ['Fondo de 60 cm', 1199]],
    nota: 'Entrepaño extra: $85 (23 cm), $95 (30 cm), $140 (40 cm), $170 (45 cm) o $220 (60 cm).' },
  { id: 'vitrina', nombre: 'Vitrina Mostrador', desde: 1850,
    texto: 'Mostrador de lámina de acero con entrepaños amplios y cubierta firme para punto de venta.',
    datos: { Colores: 'Blanco, gris o negro', Modelo: 'VM-MET' },
    precios: [['0.90 m de largo', 1850], ['1.40 m de largo', 2400], ['1.80 m de largo', 2700], ['2.30 m de largo', 3300]],
    nota: 'Se entrega lista para instalar vidrio. No incluye los vidrios.' },
  { id: 'gabinete', nombre: 'Gabinete Universal', desde: 2999, unico: true,
    texto: 'Dos puertas abatibles reforzadas y entrepaños interiores para papelería, archivo o herramienta.',
    datos: { Seguridad: 'Cerradura con llave', Colores: 'Gris, arena, blanco o negro', Modelo: 'GU-MET' },
    precios: [['Gabinete de 2 puertas', 2999]], nota: 'Si necesitas factura, el precio es más IVA.' },
  { id: 'locker', nombre: 'Locker Metálico', desde: 1800,
    texto: 'Para gimnasios, escuelas, comedores industriales y vestidores. Cada puerta tiene rejilla de ventilación.',
    datos: { Cierre: 'Jaladera con cerradura o portacandado', Modelo: 'LDM-15' },
    precios: [['1 puerta', 1800], ['2 puertas', 1800], ['3 puertas', 1850], ['4 puertas', 1900], ['5 puertas', 1990]] }
];

const ACABADOS = [
  ['blanco-azul', 'Rack con postes blancos y vigas azules'], ['blanco-rojo', 'Rack con postes blancos y vigas rojas'],
  ['negro-verde', 'Rack con postes negros y vigas verdes'], ['blanco-ambar', 'Rack con postes blancos y vigas ámbar'],
  ['negro-rojo', 'Racks negros con vigas rojas a lo largo de un muro'], ['rosa-negro', 'Rack con postes rosas y charolas negras']
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pesos = n => '$' + n.toLocaleString('es-MX');
const wa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mayus = s => s[0].toUpperCase() + s.slice(1);

$$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

/* ---------- Configurador ---------- */
const estado = { modelo: 'industrial', niveles: 3, color: 'azul-naranja', carga: false };
window.RH = { estado, MODELOS, COLORES, quieto };

$('#op-modelo').innerHTML = Object.entries(MODELOS).map(([k, m]) =>
  `<label><input type="radio" name="modelo" value="${k}"><span>${{ mini: 'Mini', industrial: 'Industrial', doble: 'Doble' }[k]}<small>${m.w.toFixed(2)} × ${m.h.toFixed(2)} m</small></span></label>`).join('');
$('#op-color').innerHTML = Object.entries(COLORES).map(([k, c]) =>
  `<label title="${mayus(c.nombre)}"><input type="radio" name="color" value="${k}" aria-label="${mayus(c.nombre)}"><i style="--p:${c.p};--v:${c.v === c.p ? c.c : c.v}"></i></label>`).join('');

function pintar() {
  const m = MODELOS[estado.modelo], c = COLORES[estado.color];
  if (!m.precios[estado.niveles]) estado.niveles = 3;
  $('#op-niveles').innerHTML = Object.keys(m.precios).map(n =>
    `<label><input type="radio" name="niveles" value="${n}" ${+n === estado.niveles ? 'checked' : ''}><span>${n} niveles</span></label>`).join('');
  $(`input[name=modelo][value=${estado.modelo}]`).checked = true;
  $(`input[name=color][value=${estado.color}]`).checked = true;
  $('#color-nombre').textContent = c.nombre;
  $('#precio').textContent = pesos(m.precios[estado.niveles]);
  $('#resumen').textContent = `Hasta ${m.carga} kg por nivel`;
  const b = $('#cargar');
  b.setAttribute('aria-pressed', estado.carga);
  b.textContent = estado.carga ? 'Quitarle la carga' : 'Ponerle carga';
  $('#wa-armar').href = wa(`Hola, quiero cotizar un ${m.nombre} de ${m.h.toFixed(2)} × ${m.w.toFixed(2)} × ${m.d.toFixed(2)} m, ${estado.niveles} niveles, color ${c.nombre} (${pesos(m.precios[estado.niveles])} en su página).`);
  dispatchEvent(new Event('rack'));
}
$('#wa-armar').target = '_blank'; $('#wa-armar').rel = 'noopener';
$('.panel').addEventListener('change', e => {
  const { name, value } = e.target;
  estado[name] = name === 'niveles' ? +value : value;
  pintar();
  if (name === 'niveles') $(`input[name=niveles][value="${value}"]`).focus();
});
$('#cargar').addEventListener('click', () => { estado.carga = !estado.carga; pintar(); });
function verEn3D(cambios) { Object.assign(estado, cambios); pintar(); $('#armar').scrollIntoView(); }
pintar();

/* si el 3D no carga (red lenta o sin WebGL), se muestra la foto del rack */
setTimeout(() => { if (!RH.listo) document.documentElement.classList.add('sin-3d'); }, 7000);

/* ---------- Estante ---------- */
$('#estante').innerHTML = PRODUCTOS.map((p, i) => `
  <button class="producto" data-i="${i}" aria-haspopup="dialog">
    <span class="producto__foto"><img src="img/${p.id}.webp" alt="" ${i > 2 ? 'loading="lazy"' : ''}></span>
    <span class="producto__viga"><span class="etiqueta"><b>${p.nombre}</b><em>${p.unico ? '' : '<small>desde</small> '}${pesos(p.desde)}</em></span></span>
  </button>`).join('') + `
  <a class="producto producto--medida" href="${wa('Hola, necesito un mueble metálico a la medida.')}" target="_blank" rel="noopener">
    <span class="medida"><h3>¿Necesitas otra medida?</h3><span>Somos fabricantes: mándanos las medidas o una foto del espacio y te decimos cómo resolverlo.</span></span>
    <span class="producto__viga"><span class="etiqueta"><b>Pedir a la medida</b></span></span>
  </a>`;
const mira = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const n = $$('.producto').indexOf(e.target);
  e.target.style.setProperty('--r', .45 + (n % 3) * .12 + 's');
  e.target.classList.add('montado'); mira.unobserve(e.target);
}), { threshold: .2 });
$$('.producto').forEach(p => mira.observe(p));

/* ---------- Ficha de producto ---------- */
const ficha = $('#ficha');
$('#estante').addEventListener('click', e => {
  const b = e.target.closest('button.producto'); if (!b) return;
  const p = PRODUCTOS[b.dataset.i];
  $('.ficha__cuerpo').innerHTML = `
    <div class="ficha__foto"><img src="img/${p.id}.webp" alt="${p.nombre}"></div>
    <div><h2 id="ficha-titulo">${p.nombre}</h2><p>${p.texto}</p>
      <dl>${Object.entries(p.datos).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
      <fieldset class="precios"><legend>${p.precios.length > 1 ? 'Elige una opción' : 'Precio'}</legend>
        ${p.precios.map(([n, x], i) => `<label><input type="radio" name="op" value="${i}" ${i ? '' : 'checked'}>${n}<b>${pesos(x)}</b></label>`).join('')}</fieldset>
      ${p.nota ? `<p class="nota">${p.nota}</p>` : ''}
      <div class="acciones"><a class="boton boton--wa" target="_blank" rel="noopener">Cotizar por WhatsApp</a>${p.modelo ? '<button class="boton boton--linea" data-3d>Ver en 3D</button>' : ''}</div></div>`;
  const enlace = () => { const [n, x] = p.precios[$('input[name=op]:checked', ficha).value]; $('.boton--wa', ficha).href = wa(`Hola, me interesa: ${p.nombre}, ${n.toLowerCase()} (${pesos(x)} en su página).`); };
  $('.precios', ficha).onchange = enlace; enlace();
  const v = $('[data-3d]', ficha);
  if (v) v.onclick = () => { const n = parseInt(p.precios[$('input[name=op]:checked', ficha).value][0]) || 3; ficha.close(); verEn3D({ modelo: p.modelo, niveles: n }); };
  ficha.showModal(); ficha.scrollTop = 0;
});
$('.ficha__cerrar').onclick = () => ficha.close();
ficha.addEventListener('click', e => { if (e.target === ficha) ficha.close(); });

/* ---------- Acabados ---------- */
$('#tiras').innerHTML = ACABADOS.map(([k, alt], i) =>
  `<button class="tira ${i ? '' : 'abierta'}" data-c="${k}" style="--p:${COLORES[k].p};--v:${COLORES[k].v}"><img src="img/c-${k}.webp" alt="${alt}" loading="lazy"><span>${mayus(COLORES[k].nombre)}</span></button>`).join('');
const abrir = e => { const t = e.target.closest('.tira'); if (t) $$('.tira').forEach(x => x.classList.toggle('abierta', x === t)); };
$('#tiras').addEventListener('pointerover', abrir);
$('#tiras').addEventListener('focusin', abrir);
$('#tiras').addEventListener('click', e => { const t = e.target.closest('.tira'); if (t) verEn3D({ color: t.dataset.c }); });

/* ---------- Línea de fábrica ---------- */
const fabrica = $('.fabrica'), linea = $('.linea'), riel = $('#riel'), piezas = $$('.pieza');
const fija = matchMedia('(min-width:900px) and (min-height:620px) and (prefers-reduced-motion:no-preference)');
let recorrido = 0, antes = 0, giro = 0, vel = 0, activo = false;
function medir() {
  recorrido = fija.matches ? Math.max(0, riel.scrollWidth - innerWidth) : 0;
  fabrica.style.setProperty('--largo', recorrido + innerHeight + 'px');
}
const posicion = () => fija.matches ? Math.min(recorrido, Math.max(0, -fabrica.getBoundingClientRect().top)) : linea.scrollLeft;
/* las piezas cuelgan: se balancean como péndulo cuando la cadena avanza */
function mecer() {
  const x = posicion(); if (fija.matches) riel.style.setProperty('--x', -x + 'px');
  const empuje = Math.max(-14, Math.min(14, (x - antes) * .22)); antes = x;
  vel += (empuje - giro) * .05; vel *= .93; giro += vel;
  if (!quieto) piezas.forEach((p, i) => p.style.setProperty('--giro', (giro * (1 - i * .06)).toFixed(2) + 'deg'));
  if (activo) requestAnimationFrame(mecer);
}
new IntersectionObserver(([e]) => { const era = activo; activo = e.isIntersecting; if (activo && !era) { antes = posicion(); mecer(); } }).observe(fabrica);
/* con teclado: si el foco entra a la línea fija, las flechas avanzan la página */
linea.addEventListener('keydown', e => {
  if (!fija.matches || !/Arrow(Left|Right)/.test(e.key)) return;
  e.preventDefault(); scrollBy({ top: e.key === 'ArrowRight' ? 400 : -400 });
});
medir(); addEventListener('resize', medir); addEventListener('load', medir); document.fonts?.ready.then(medir);
const videos = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting && !quieto) v.play().catch(() => {}); else v.pause();
}), { threshold: .25 });
$$('video').forEach(v => { videos.observe(v); if (quieto) { v.controls = true; } });

/* ---------- Horario en vivo (hora de Guadalajara) ---------- */
function horario() {
  const f = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const h = +f.hour + f.minute / 60, dia = f.weekday;
  $$('.sede').forEach(s => {
    const abre = +s.dataset.abre, cierra = dia === 'Sat' ? +s.dataset.sab : +s.dataset.cierra;
    const ok = dia !== 'Sun' && h >= abre && h < cierra, e = $('.estado', s);
    const hora = n => `${Math.floor(n)}:${n % 1 ? '30' : '00'}`;
    e.classList.toggle('abierto', ok);
    e.textContent = ok ? `En horario de atención, cierra a las ${hora(cierra)}`
      : dia !== 'Sun' && h < abre ? `Cerrado, abre hoy a las ${hora(abre)}`
      : dia === 'Sat' ? `Cerrado, abre el lunes a las ${hora(abre)}` : `Cerrado, abre mañana a las ${hora(abre)}`;
  });
}
horario(); setInterval(horario, 60000);

/* ---------- Barra ---------- */
const menu = $('#menu'), btn = $('.barra__menu');
const alternar = v => { menu.classList.toggle('abierto', v); btn.setAttribute('aria-expanded', v); btn.textContent = v ? 'Cerrar' : 'Menú'; barra(); };
btn.onclick = () => alternar(!menu.classList.contains('abierto'));
menu.onclick = e => { if (e.target.matches('a')) alternar(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { alternar(false); btn.focus(); } });
const cat = $('#catalogo'), flota = $('.wa-flotante'), pie = $('.pie');
function barra() {
  const y = cat.getBoundingClientRect().top;
  $('.barra').classList.toggle('con-fondo', y < 90 || menu.classList.contains('abierto') || (innerWidth <= 760 && scrollY > 40));
  flota.classList.toggle('visible', y < innerHeight * .3 && pie.getBoundingClientRect().top > innerHeight * .8);
}
addEventListener('scroll', barra, { passive: true }); barra();
const enlaces = $$('.barra__nav a');
const zona = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) enlaces.forEach(a => a.classList.toggle('activo', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50%' });
$$('#armar,#catalogo,#fabrica,#acabados,#ubicaciones').forEach(s => zona.observe(s));
