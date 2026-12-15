/* ============================================================
   Estadísticas anónimas del simulacro — CSIRT Defensa (MDN)
   ------------------------------------------------------------
   SOLO cuenta eventos de forma AGREGADA y ANÓNIMA en el
   navegador de cada persona (localStorage). NO guarda ni envía
   nombres, correos, credenciales ni ningún dato escrito.
   Pensado para la demo del facilitador (contador local).
   ============================================================ */
(function (w) {
  var KEY = 'cib_stats_v1';
  var EVENTS = {
    qr_visita:        'Lab 1 · QR — abrió la página',
    qr_cayo:          'Lab 1 · QR — llegó a la revelación',
    login_visita:     'Login — abrió la página',
    login_cayo:       'Login — envió el formulario',
    whatsapp_visita:  'WhatsApp — abrió el generador',
    reunion_visita:   'Reunión — abrió la invitación',
    reunion_cayo:     'Reunión — aceptó la cámara',
    reunion_evito:    'Reunión — rechazó la cámara (bien)'
  };

  function load() {
    try { return JSON.parse(w.localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function save(o) {
    try { w.localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }

  function mark(evt) {
    if (!EVENTS[evt]) return;
    var s = load();
    if (!s.primera) s.primera = new Date().toISOString();
    s.ultima = new Date().toISOString();
    s[evt] = (s[evt] || 0) + 1;
    save(s);
  }

  // Totales derivados (anónimos): "cayeron" = acciones de riesgo.
  function resumen() {
    var s = load();
    var cayo = (s.qr_cayo || 0) + (s.login_cayo || 0) + (s.reunion_cayo || 0);
    var evito = (s.reunion_evito || 0);
    var visitas = (s.qr_visita || 0) + (s.login_visita || 0) +
                  (s.whatsapp_visita || 0) + (s.reunion_visita || 0);
    return { datos: s, eventos: EVENTS, cayo: cayo, evito: evito, visitas: visitas };
  }

  function reset() { save({}); }

  w.CIBStats = { mark: mark, resumen: resumen, reset: reset, EVENTS: EVENTS };
})(window);
