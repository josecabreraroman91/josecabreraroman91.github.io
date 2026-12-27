/* Enlaces de antes: la portada tenía todo en una sola página. */
(function(){
  if (document.body.getAttribute('data-producto')) return;
  var ir = { '#gestion':'/gestion/', '#probar':'/gestion/#probar', '#tributa':'/tributa/', '#medida':'/a-medida/', '#precios':'#servicios' }[location.hash];
  if (ir) location.replace(ir);
})();

/* ============================================================
   PRECIOS
   Los precios de las páginas de cada producto salen de acá: para cambiar
   un precio o lo que incluye un plan, se toca solo este bloque.
   - mes: precio por mes en guaraníes.
   - anual: si es true, el interruptor "Anual" muestra el precio
     con el descuento por pagar el año (DESCUENTO_ANUAL).
   - aPresupuesto: true en los servicios a medida (sin precio publicado).
   - extras: una o varias listas debajo de los planes. Si el precio es un
     número, es por mes y también lleva el descuento por pagar el año.
   Todos los precios son con IVA incluido.
   ============================================================ */
var WA = 'https://wa.me/595982702613?text=';
// Registro de Orbe Gestión: los botones de probar abren esta dirección.
// Si se deja vacío (''), la prueba se vuelve a pedir por WhatsApp.
var REGISTRO_GESTION = 'https://gestion.orbepy.com/?registro';
var DESCUENTO_ANUAL = 0.20;   // pagando el año: 20% de descuento
var PRECIOS = {
  gestion: {
    anual: true,
    planes: [
      { nombre:'Inicial', codigo:'inicial', para:'Para un local', mes:150000,
        incluye:['1 local, 1 caja y 1 depósito','4 usuarios','Ventas, caja y stock','Compras, clientes y crédito','Gastos, presupuestos y devoluciones','Reportes, Excel y etiquetas'], boton:'Probar 30 días gratis',
        wa:'Hola Orbe, quiero probar Orbe Gestión 30 días. Me interesa el plan Inicial.' },
      { nombre:'Comercio', codigo:'comercio', para:'Hasta 3 locales', mes:390000,
        incluye:['3 locales, 4 cajas y 4 depósitos','12 usuarios','Todo lo del plan Inicial'], boton:'Probar 30 días gratis',
        wa:'Hola Orbe, quiero probar Orbe Gestión 30 días. Me interesa el plan Comercio.' },
      { nombre:'Empresa', codigo:'empresa', para:'Hasta 10 locales', mes:650000,
        incluye:['10 locales, 15 cajas y 12 depósitos','47 usuarios','Todo lo del plan Inicial'], boton:'Probar 30 días gratis',
        wa:'Hola Orbe, quiero probar Orbe Gestión 30 días. Me interesa el plan Empresa.' }
    ],
    extras: [
      { titulo:'Módulos aparte', items:[
        ['Tienda web conectada',90000],
        ['Consignaciones',60000],
        ['Conexión con inteligencia artificial',60000]
      ] },
      { titulo:'Para agrandar tu plan', items:[
        ['Una caja más',40000],
        ['Un local más',25000],
        ['Un depósito más',10000]
      ] }
    ],
    letra:'Precios por mes en guaraníes, IVA incluido. El 20% de descuento por pagar el año vale para el plan, los módulos y los adicionales. 30 días de prueba con todos los módulos, sin tarjeta. Si la prueba vence se corta el acceso y tus datos quedan guardados 90 días.'
  },
  tributa: {
    anual: true,
    planes: [
      { nombre:'Inicial', para:'Hasta 15 contribuyentes', mes:150000,
        incluye:['REG de ventas y compras','Importación de SIFEN y Marangatú','Validación de errores','Libros de IVA','Recordatorios de vencimientos'], boton:'Probar 30 días gratis' },
      { nombre:'Profesional', para:'Hasta 30 contribuyentes', mes:220000, dest:true, cinta:'Recomendado',
        incluye:['Todo lo del plan Inicial','Ideal para un contador con cartera armada'], boton:'Probar 30 días gratis' },
      { nombre:'Estudio', para:'Hasta 60 contribuyentes', mes:330000,
        incluye:['Todo lo del plan Inicial','Para estudios con varios clientes'], boton:'Probar 30 días gratis' },
      { nombre:'Estudio+', para:'Hasta 120 contribuyentes', mes:480000,
        incluye:['Todo lo del plan Inicial','Para estudios grandes'], boton:'Probar 30 días gratis' }
    ],
    extras: { titulo:'Para estudios grandes', items:[
      ['Más de 120 contribuyentes','Consultá'],
      ['Pasamos tus clientes desde otro sistema','Consultá']
    ] },
    letra:'Precios por mes en guaraníes, IVA incluido. Todas las funciones en todos los planes; cambia la cantidad de contribuyentes. 30 días de prueba gratis.'
  },
  medida: {
    anual: false,
    planes: [
      { nombre:'Página web', para:'Para mostrar tu negocio y recibir consultas', aPresupuesto:true, nota:'Pago único',
        incluye:['Página de una sección, lista en el celular','Botón de WhatsApp y formulario','Lista para Google','Te la entregamos publicada'],
        boton:'Pedir presupuesto', wa:'Hola Orbe, quiero una página web para mi negocio.' },
      { nombre:'Sistema a medida', para:'Reservas, ventas, inventario, cobros', aPresupuesto:true, nota:'Pago único, por etapas', dest:true, cinta:'Lo más pedido',
        incluye:['Un sistema hecho para cómo trabajás','Para usar desde el celular y la compu','Usuarios y permisos','Precio y plazo por escrito antes de empezar'],
        boton:'Contanos tu proyecto', wa:'Hola Orbe, quiero un sistema a medida para mi negocio.' },
      { nombre:'Asistente de WhatsApp con IA', para:'Contesta, toma pedidos o agenda', aPresupuesto:true, nota:'Puesta en marcha + un monto por mes',
        incluye:['Contesta las preguntas de siempre','Te pasa a vos lo que necesita una persona','Entrenado con la información de tu negocio','Los mensajes que cobra Meta van aparte'],
        boton:'Quiero un asistente', wa:'Hola Orbe, quiero un asistente de WhatsApp con IA para mi negocio.' }
    ],
    extras: { titulo:'Después de la entrega', items:[
      ['Mantenimiento de la página web','Consultá'],
      ['Soporte y cambios chicos del sistema','Consultá'],
      ['Web del negocio completa (varias secciones)','Consultá']
    ] },
    letra:'El presupuesto es sin cargo y te lo pasamos por escrito antes de empezar.'
  }
};

(function(){
  function gs(n){ return 'Gs. ' + Math.round(n).toLocaleString('es-PY').replace(/,/g,'.'); }
  function enc(s){ return encodeURIComponent(s); }
  var check = '<svg viewBox="0 0 24 24"><path d="m5 12 5 5L19 7"/></svg>';
  var acentos = { gestion:'var(--azul)', tributa:'var(--cyan)', medida:'var(--lime)' };
  var nombres = { gestion:'Orbe Gestión', tributa:'Orbe Tributa', medida:'software a medida' };
  var anual = false, producto = document.body.getAttribute('data-producto');   // vacío en la portada

  function pintar(clave){
    var cfg = PRECIOS[clave], cont = document.getElementById('planes-' + clave);
    cont.className = 'planes n' + Math.min(Math.max(cfg.planes.length,1),4);
    cont.innerHTML = cfg.planes.map(function(p){
      var precio, nota = '';
      var anio = Math.round(p.mes * 12 * (1 - DESCUENTO_ANUAL) / 100) * 100;
      if (p.aPresupuesto) {
        precio = '<span class="precio"><b>A presupuesto</b></span>';
        nota = p.nota || '';
      } else if (anual && cfg.anual) {
        precio = '<span class="precio"><b>' + gs(anio / 12) + '</b> / mes</span>';
        nota = 'Pagás ' + gs(anio) + ' por año <em>· ahorrás ' + gs(p.mes * 12 - anio) + '</em>';
      } else {
        precio = '<span class="precio"><b>' + gs(p.mes) + '</b> / mes</span>';
        nota = cfg.anual ? 'O ' + gs(anio) + ' pagando el año' : '';
      }
      var texto = p.wa || ('Hola Orbe, me interesa el plan ' + p.nombre + ' de ' + nombres[clave] + (anual && cfg.anual && !p.aPresupuesto ? ' (pago anual)' : '') + '.');
      var href = clave === 'tributa' ? '/app.html?registro'
               : clave === 'gestion' && REGISTRO_GESTION ? REGISTRO_GESTION + '&plan=' + p.codigo
               : WA + enc(texto);
      var ext = href.indexOf('https://wa.me') === 0 ? ' target="_blank" rel="noopener"' : '';
      return '<article class="plan' + (p.dest ? ' dest' : '') + '" style="--ac:' + acentos[clave] + '">' +
        (p.cinta ? '<span class="cinta">' + p.cinta + '</span>' : '') +
        '<h3>' + p.nombre + '</h3><p class="para">' + p.para + '</p>' +
        '<div class="precio">' + precio + '</div><div class="nota">' + nota + '</div>' +
        '<ul>' + p.incluye.map(function(i){ return '<li>' + check + '<span>' + i + '</span></li>'; }).join('') + '</ul>' +
        '<a class="btn ' + (p.dest ? 'btn-dark' : 'btn-line') + '" href="' + href + '"' + ext + '>' + p.boton + '</a>' +
        '</article>';
    }).join('');
    var ex = document.getElementById('extras-' + clave);
    var listas = [].concat(cfg.extras || []);
    if (listas.length) {
      ex.hidden = false;
      ex.classList.toggle('dos', listas.length > 1);
      ex.innerHTML = listas.map(function(l){ return '<div><h4>' + l.titulo + '</h4><ul>' + l.items.map(function(i){
        var v = typeof i[1] === 'number' ? gs(anual && cfg.anual ? i[1] * (1 - DESCUENTO_ANUAL) : i[1]) + ' / mes' : i[1];
        return '<li><span>' + i[0] + '</span><b>' + v + '</b></li>'; }).join('') + '</ul></div>'; }).join('');
    } else { ex.hidden = true; ex.innerHTML = ''; }
  }
  function pintarTodo(){
    if (producto) {
      pintar(producto);
      document.getElementById('periodo').hidden = !PRECIOS[producto].anual;
      document.getElementById('letraPrecios').textContent = PRECIOS[producto].letra;
    }
    // "Desde" de las tarjetas de la portada
    Object.keys(PRECIOS).forEach(function(k){
      var el = document.querySelector('[data-desde="' + k + '"]'); if (!el) return;
      var ps = PRECIOS[k].planes; if (!ps.length) return;
      if (ps[0].aPresupuesto) return;   // sin precio publicado: queda el texto fijo
      var min = Math.min.apply(null, ps.map(function(p){ return p.mes; }));
      el.innerHTML = gs(min) + ' <small>/ mes</small>';
    });
  }
  var btnAnual = document.getElementById('btnAnual'), swAnual = document.getElementById('swAnual');
  if (btnAnual) btnAnual.addEventListener('click', function(){
    anual = !anual; swAnual.classList.toggle('on', anual); btnAnual.setAttribute('aria-pressed', anual ? 'true' : 'false'); pintarTodo();
  });
  pintarTodo();
  document.getElementById('anio').textContent = new Date().getFullYear();
})();

/* ============================================================
   ENVIO DEL FORMULARIO
   Aca va la direccion del script de Google (Apps Script) que recibe el
   formulario y reenvia el mensaje al buzon de Orbe. El correo de destino
   vive DENTRO de ese script, no en esta pagina.
   Todos los botones con data-abrir-form abren el formulario. Mientras esta
   constante este vacia, solo bajan a la seccion Contacto.
   Desde otras paginas se llega con orbepy.com/?consulta=<texto>#contacto:
   abre el formulario con el mensaje ya escrito.
   ============================================================ */
var ENVIO_URL = 'https://script.google.com/macros/s/AKfycbzsZYIpO37TkoUMsmcdaJlfLj8z9tyosWmyCUwSfqAKZrm7b1IyWgqGNq3T0nowju5u/exec';

(function(){
  var nav = document.getElementById('nav');

  /* menu movil */
  var burger = document.getElementById('burger'), panel = document.getElementById('panel');
  var abrio = burger;
  function cerrar(){ nav.classList.remove('open'); panel.classList.remove('show'); burger.setAttribute('aria-expanded','false'); }
  burger.addEventListener('click', function(){
    abrio = burger;
    var abierto = nav.classList.toggle('open');
    panel.classList.toggle('show', abierto);
    burger.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });
  panel.addEventListener('click', function(e){ if (e.target.closest('a')) cerrar(); });
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && panel.classList.contains('show')){ cerrar(); abrio.focus(); } });
  addEventListener('resize', function(){ if (innerWidth > 1100) cerrar(); });
  document.getElementById('ingMovil').addEventListener('click', function(){
    abrio = this; nav.classList.add('open'); panel.classList.add('show'); burger.setAttribute('aria-expanded','true');
    var pi = document.getElementById('panelIngresar'); panel.scrollTop = pi.offsetTop - 16;
    var primero = panel.querySelector('a[href="https://gestion.orbepy.com"]'); if (primero) primero.focus({ preventScroll:true });
  });

  /* menús de Ingresar y Probar gratis */
  var accesos = document.querySelectorAll('.acceso');
  function cerrarAccesos(salvo){
    accesos.forEach(function(ac){ if (ac !== salvo){ ac.classList.remove('abierto'); ac.querySelector('button').setAttribute('aria-expanded','false'); } });
  }
  accesos.forEach(function(ac){
    var b = ac.querySelector('button');
    b.addEventListener('click', function(e){
      e.stopPropagation(); cerrarAccesos(ac);
      var ab = ac.classList.toggle('abierto'); b.setAttribute('aria-expanded', ab ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function(e){ if (!e.target.closest('.desp') || e.target.closest('a')) cerrarAccesos(); });
  addEventListener('keydown', function(e){ if (e.key !== 'Escape') return; var ab = document.querySelector('.acceso.abierto'); cerrarAccesos(); if (ab) ab.querySelector('button').focus(); });

  /* ingresar o probar Orbe Gestión: con REGISTRO_GESTION, los botones de probar van
     directo al registro y el formulario se cambia por "Crear mi cuenta gratis". */
  if (REGISTRO_GESTION) document.querySelectorAll('a[href$="#probar"]').forEach(function(a){ a.href = REGISTRO_GESTION; });
  if (document.getElementById('formPrueba')) (function(){
  var acTabs = [document.getElementById('ac-tab-nueva'), document.getElementById('ac-tab-ingresar')];
  function elegirAcceso(i, foco){
    acTabs.forEach(function(t, k){
      t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = k !== i;
    });
    if (foco) acTabs[i].focus();
  }
  acTabs.forEach(function(t, i){
    t.addEventListener('click', function(){ elegirAcceso(i); });
    t.addEventListener('keydown', function(e){ if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); elegirAcceso(1 - i, true); } });
  });
  document.querySelectorAll('a[href$="#probar"]').forEach(function(a){ a.addEventListener('click', function(){ elegirAcceso(0); }); });
  var formPrueba = document.getElementById('formPrueba');
  if (REGISTRO_GESTION){
    formPrueba.hidden = true;
    var directo = document.getElementById('registroDirecto'); directo.hidden = false; directo.querySelector('a').href = REGISTRO_GESTION;
  }
  formPrueba.addEventListener('submit', function(e){
    e.preventDefault();
    var d = formPrueba.elements;
    window.open(WA + encodeURIComponent('Hola Orbe, quiero probar Orbe Gestión 30 días.\nNombre: ' + d.nombre.value.trim() + '\nNegocio: ' + d.negocio.value.trim() + '\nCorreo: ' + d.correo.value.trim()), '_blank', 'noopener');
  });
  })();

  /* formulario de correo */
  var modal = document.getElementById('modalForm');
  var form = document.getElementById('formContacto');
  var aviso = document.getElementById('avisoForm');
  var btnEnviar = document.getElementById('btnEnviar');
  var abridores = document.querySelectorAll('[data-abrir-form]');
  var ultimoFoco = null;

  function mostrarAviso(texto, tipo){
    aviso.innerHTML = texto;
    aviso.className = 'aviso ver ' + tipo;
  }
  function abrirForm(){
    ultimoFoco = document.activeElement;
    modal.hidden = false; modal.classList.add('abierto');
    document.body.style.overflow = 'hidden';
    document.getElementById('fNombre').focus();
  }
  function cerrarForm(){
    modal.classList.remove('abierto'); modal.hidden = true;
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
  }
  for (var j = 0; j < abridores.length; j++) abridores[j].addEventListener('click', function(e){
    if (!ENVIO_URL) return;
    e.preventDefault(); abrirForm();
  });
  var consulta = new URLSearchParams(location.search).get('consulta');
  if (consulta && ENVIO_URL) {
    form.mensaje.value = consulta.slice(0, 4000);
    abrirForm();
  }
  document.getElementById('cerrarForm').addEventListener('click', cerrarForm);
  modal.addEventListener('click', function(e){ if (e.target === modal) cerrarForm(); });
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && modal.classList.contains('abierto')) cerrarForm(); });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (form.web.value) return;                       // lo lleno un robot: no mandamos nada
    var datos = {
      nombre:  form.nombre.value.trim(),
      correo:  form.correo.value.trim(),
      negocio: form.negocio.value.trim(),
      mensaje: form.mensaje.value.trim()
    };
    if (!datos.nombre || !datos.correo || !datos.mensaje) {
      return mostrarAviso('Faltan el nombre, el correo o el mensaje.', 'mal');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) {
      return mostrarAviso('Revisá el correo: parece que le falta algo.', 'mal');
    }
    btnEnviar.disabled = true; btnEnviar.textContent = 'Enviando…';
    aviso.className = 'aviso';
    // text/plain evita el pedido previo de CORS, que Apps Script no contesta.
    fetch(ENVIO_URL, {
      method: 'POST',
      headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify(datos)
    }).then(function(r){ return r.json(); }).then(function(r){
      if (!r || !r.ok) throw new Error('rechazado');
      form.reset();
      mostrarAviso('Listo, nos llegó. Te respondemos a ' + datos.correo + '.', 'bien');
      btnEnviar.textContent = 'Enviar mensaje';
    })['catch'](function(){
      mostrarAviso('No pudimos enviarlo. Probá de nuevo o escribinos por <a href="https://wa.me/595982702613" target="_blank" rel="noopener">WhatsApp</a>.', 'mal');
      btnEnviar.disabled = false; btnEnviar.textContent = 'Enviar mensaje';
    }).then(function(){ btnEnviar.disabled = false; });
  });

})();
