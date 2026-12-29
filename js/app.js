/* Funcionamiento de la web. Normalmente no hace falta tocar este archivo:
   las camisetas y los datos de la tienda están en camisetas.js */
{
  const $ = id => document.getElementById(id);
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const simple = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const COLORES = { negro: '#000', blanco: '#fff', rojo: '#c81e32', azul: '#1f56b8', celeste: '#56a6e4', verde: '#4d6146', amarillo: '#f2c230', rosado: '#eb8fb2', morado: '#6a3d92', naranja: '#ee7623', gris: '#8b9094' };
  const TIPOS = { club: 'Club', seleccion: 'Selección' };
  const TITULOS = { '': 'Todas las camisetas', club: 'Clubes', seleccion: 'Selecciones' };
  const RUTAS = { camisetas: '', clubes: 'club', selecciones: 'seleccion' };

  const filtro = { tipo: '', color: '', texto: '' };
  let alturaCatalogo = null;   // para volver al mismo punto del catálogo

  const nombre = c => `${c.equipo} ${c.version}`;
  const foto = (src, alt, extra = '') => `<img src="${esc(src)}" alt="${esc(alt)}" ${extra}>`;

  const tarjeta = c => `<li><a class="tarjeta" href="#${esc(c.id)}">
      <span class="foto">${c.nueva ? '<span class="etiqueta">Nueva</span>' : ''}
        ${foto(c.fotos[0], 'Camiseta ' + nombre(c), 'loading="lazy"')}
        ${c.fotos[1] ? foto(c.fotos[1], '', 'class="segunda" loading="lazy"') : ''}
      </span>
      <span class="datos"><b>${esc(c.equipo)}</b><small>${esc(c.version)}</small>${c.precio ? `<strong>${esc(c.precio)}</strong>` : ''}</span>
    </a></li>`;

    function pintarPortada() {
    const CANTIDAD = 5;      // cuántas camisetas rotan
    const SEGUNDOS = 4;      // cada cuánto cambian

    // Elige camisetas al azar, sin repetir
    const elegidas = CAMISETAS.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).slice(0, CANTIDAD).map(x => x[1]);
    const fotoDe = c => c.id === TIENDA.portada.camiseta ? TIENDA.portada.foto : c.fotos[1] || c.fotos[0];
    elegidas.forEach(c => { new Image().src = fotoDe(c); });   // las carga antes de mostrarlas

    let actual = 0;
    const mostrar = () => {
      const c = elegidas[actual];
      $('portada').innerHTML = foto(fotoDe(c), 'Modelo con la camiseta ' + nombre(c)) +
        `<div><h1>${esc(c.equipo)}</h1><p>Camiseta ${esc(c.version)}</p><a class="boton" href="#${esc(c.id)}">Ver camiseta</a></div>`;
    };
    mostrar();

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => {
      // Se detiene con el mouse encima o si la portada no está a la vista
      if (document.hidden || $('vista-tienda').hidden || $('portada').matches(':hover, :focus-within')) return;
      actual = (actual + 1) % elegidas.length;
      mostrar();
    }, SEGUNDOS * 1000);

    $('bloques').innerHTML =
      `<a href="#clubes">${foto(TIENDA.fotoClubes, '')}<span>Clubes</span></a>` +
      `<a href="#selecciones">${foto(TIENDA.fotoSelecciones, '')}<span>Selecciones</span></a>`;
  }

  function pintarCatalogo() {
    const palabras = simple(filtro.texto).split(/\s+/).filter(Boolean);
    const lista = CAMISETAS.filter(c => {
      const texto = simple([c.equipo, c.version, c.codigo, c.color].join(' '));
      return (!filtro.tipo || c.tipo === filtro.tipo) && (!filtro.color || c.color === filtro.color) && palabras.every(p => texto.includes(p));
    });
    const usados = [...new Set(CAMISETAS.map(c => c.color).filter(Boolean))];
    $('titulo-catalogo').textContent = TITULOS[filtro.tipo];
    $('cuenta').textContent = lista.length === 1 ? '1 camiseta' : `${lista.length} camisetas`;
    $('filtros').innerHTML = ['', ...usados].map(k =>
      `<button type="button" data-color="${esc(k)}" aria-pressed="${filtro.color === k}">${k ? `<i style="background:${COLORES[k] || '#999'}"></i>${esc(k[0].toUpperCase() + k.slice(1))}` : 'Todos los colores'}</button>`).join('');
    $('rejilla').innerHTML = lista.map(tarjeta).join('');
    $('vacio').hidden = lista.length > 0;
    document.querySelectorAll('.cabecera nav a').forEach(a => a.classList.toggle('activo', $('vista-camiseta').hidden && filtro.tipo !== '' && RUTAS[a.hash.slice(1)] === filtro.tipo));
  }

  function pintarCamiseta(c) {
    const i = CAMISETAS.indexOf(c);
    const otras = [1, 2, 3, 4].map(n => CAMISETAS[(i + n) % CAMISETAS.length]).filter((x, n, l) => x !== c && l.indexOf(x) === n);
    const tallas = c.tallas || [];
    const datos = [['Tipo', TIPOS[c.tipo] || c.tipo], ['Color', c.color && c.color[0].toUpperCase() + c.color.slice(1)], ['Código', c.codigo]].filter(d => d[1]);
    $('vista-camiseta').innerHTML = `<a class="volver" href="#camisetas">← Volver al catálogo</a>
      <article class="ficha">
        <div class="galeria" tabindex="0" aria-label="Fotos">${c.fotos.map((f, n) => `<span>${foto(f, `Camiseta ${nombre(c)}, foto ${n + 1}`)}</span>`).join('')}</div>
        <div class="info">
          ${c.nueva ? '<p>Nueva</p>' : ''}
          <h1>${esc(c.equipo)}</h1><p class="version">${esc(c.version)}</p>
          ${c.precio ? `<p class="precio">${esc(c.precio)}</p>` : ''}
          ${tallas.length ? `<h2>Talla</h2><div class="tallas">${tallas.map(t => `<button type="button" aria-pressed="false">${esc(t)}</button>`).join('')}</div>` : ''}
          ${TIENDA.whatsapp ? '<a class="boton" id="pedir" target="_blank" rel="noopener">Pedir por WhatsApp</a>' : ''}
          <dl>${datos.map(d => `<dt>${d[0]}</dt><dd>${esc(d[1])}</dd>`).join('')}</dl>
         <ul class="notas">${(TIENDA.notas || []).map(n => `<li>${esc(n)}</li>`).join('')}</ul>
        </div>
      </article>
      <section class="mas"><h2>Más camisetas</h2><ul class="rejilla">${otras.map(tarjeta).join('')}</ul></section>`;

    const enlace = talla => {
      if (!$('pedir')) return;
      const mensaje = `Hola toty, quiero la camiseta ${nombre(c)}${c.codigo ? ` (${c.codigo})` : ''}${talla ? `, talla ${talla}` : ''}.`;
      $('pedir').href = `https://wa.me/${String(TIENDA.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;
    };
    enlace('');
    const botones = $('vista-camiseta').querySelectorAll('.tallas button');
    botones.forEach(b => b.addEventListener('click', () => {
      botones.forEach(o => o.setAttribute('aria-pressed', o === b));
      enlace(b.textContent);
    }));
  }

  // Muestra la vista según la dirección: #clubes, #espana-1994, etc.
  function navegar() {
    const ruta = decodeURIComponent(location.hash.slice(1));
    const c = CAMISETAS.find(x => x.id === ruta);
    const veniaDeCamiseta = !$('vista-camiseta').hidden;
    $('vista-tienda').hidden = !!c;
    $('vista-camiseta').hidden = !c;
    document.title = c ? `${nombre(c)} | toty` : 'toty camisetas';
    if (c) { pintarCamiseta(c); pintarCatalogo(); scrollTo(0, 0); return; }
    if (ruta in RUTAS && !(veniaDeCamiseta && ruta === 'camisetas')) {
      filtro.tipo = RUTAS[ruta];
      if (!veniaDeCamiseta) { filtro.color = filtro.texto = ''; $('buscar').value = ''; }
    }
    if (ruta === 'inicio') { filtro.tipo = filtro.color = filtro.texto = ''; $('buscar').value = ''; }
    pintarCatalogo();
    if (veniaDeCamiseta && alturaCatalogo !== null && ruta !== 'inicio') scrollTo(0, alturaCatalogo);
    else if (ruta in RUTAS) $('catalogo').scrollIntoView();
    else if (ruta === 'inicio') scrollTo(0, 0);
  }

  // Si una foto no carga, avisa en su lugar
  document.addEventListener('error', e => {
    if (e.target.tagName !== 'IMG') return;
    if (!e.target.classList.contains('segunda')) e.target.parentElement.classList.add('sin-foto');
    e.target.remove();
  }, true);

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    if ($('vista-camiseta').hidden) alturaCatalogo = scrollY;
    else if (!a.classList.contains('volver')) { if (a.hash.slice(1) in RUTAS) alturaCatalogo = null; }
    if (a.hash === location.hash) { e.preventDefault(); navegar(); }   // mismo enlace otra vez
  });
  $('filtros').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { filtro.color = b.dataset.color; pintarCatalogo(); $('filtros').querySelector('[aria-pressed=true]').focus(); }
  });
  $('buscar').addEventListener('input', e => {
    const texto = e.target.value;
    if (!$('vista-camiseta').hidden) { history.replaceState(null, '', '#camisetas'); alturaCatalogo = null; navegar(); }
    filtro.texto = texto; pintarCatalogo();
    if (texto) $('catalogo').scrollIntoView();
  });
  $('limpiar').addEventListener('click', () => { filtro.tipo = filtro.color = filtro.texto = ''; $('buscar').value = ''; pintarCatalogo(); });
  addEventListener('hashchange', navegar);

  pintarPortada();
  navegar();
}
