import { waUrl } from './mbs';

/** Conexión del formulario de contactos con la hoja de Google de Piero. */
export interface LeadConfig {
  endpoint: string;
  owner: string;
  privacyEmail: string;
}

export const DEFAULT_LEAD: LeadConfig = {
  endpoint: '',
  owner: 'Piero Sáenz Salas (MBS), Punta Hermosa, Lima',
  privacyEmail: '',
};

const ENDPOINT = /^https:\/\/script\.google\.com\/(?:a\/macros\/[^/\s]+|macros)\/s\/[\w-]{20,}\/exec$/;
export const isEndpoint = (url: string) => ENDPOINT.test(url.trim());
export const isEmail = (value: string) => /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(value.trim());
export const leadReady = (lead?: LeadConfig | null): lead is LeadConfig => !!lead && isEndpoint(lead.endpoint);

export const INTERESTS = [
  'Lista de espera de Reconexión 1:1',
  'Fechas de Ocean Training',
  'Fechas de Talleres MBS',
  'Bienestar corporativo (B2B)',
  'Todas las novedades de MBS',
];

export const CONSENT =
  'Acepto que MBS use mis datos para contactarme e informarme sobre cupos, fechas y programas. Puedo pedir la baja cuando quiera.';

const PRIVACY_MESSAGE =
  'Hola Piero, quiero ejercer mis derechos sobre mis datos personales (acceso, rectificación, cancelación u oposición).';

/** Canal para solicitudes de privacidad: correo si existe, si no WhatsApp (sin mostrar el número). */
export function privacyContact(lead: LeadConfig) {
  const email = lead.privacyEmail.trim();
  return isEmail(email)
    ? { href: `mailto:${email}?subject=${encodeURIComponent('Mis datos personales')}`, label: `a ${email}`, external: false }
    : { href: waUrl(PRIVACY_MESSAGE), label: 'por WhatsApp', external: true };
}

/**
 * Comportamiento del formulario en las páginas publicadas (sin dependencias).
 * Se inserta tal cual en el HTML exportado y también se ejecuta en la vista previa.
 */
export const LEAD_SCRIPT = String.raw`(function () {
  var forms = document.querySelectorAll('form[data-lead]:not([data-ready])');
  Array.prototype.forEach.call(forms, function (form) {
    form.setAttribute('data-ready', '');
    var field = function (name) { return form.elements.namedItem(name); };
    var email = field('correo');
    var phone = field('whatsapp');
    var status = form.querySelector('[data-status]');
    var button = form.querySelector('button[type="submit"]');
    function check() {
      var digits = phone.value.replace(/\D/g, '').length;
      email.setCustomValidity(email.value.trim() || phone.value.trim() ? '' : 'Escribe tu correo o tu WhatsApp.');
      phone.setCustomValidity(!phone.value.trim() || (digits >= 8 && digits <= 15) ? '' : 'Revisa el número e incluye el código de país.');
    }
    function show(text, state) {
      status.textContent = text;
      status.setAttribute('data-state', state);
    }
    email.addEventListener('input', check);
    phone.addEventListener('input', check);
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      check();
      if (!form.reportValidity()) return;
      var endpoint = form.getAttribute('action');
      if (!endpoint) {
        show('Vista previa: conecta Google Sheets para activar el envío.', 'error');
        return;
      }
      var body = new URLSearchParams(new FormData(form));
      var name = field('nombre').value.trim().split(/\s+/)[0];
      button.disabled = true;
      show('Enviando…', 'sending');
      fetch(endpoint, { method: 'POST', body: body })
        .then(function (response) { return response.json(); }, function () {
          // Si el navegador no puede leer la respuesta de Google, reenvía sin leerla.
          return fetch(endpoint, { method: 'POST', body: body, mode: 'no-cors' }).then(function () { return { ok: true }; });
        })
        .then(function (result) {
          if (!result || !result.ok) throw new Error('rechazado');
          form.reset();
          form.setAttribute('data-sent', '');
          show('¡Gracias' + (name ? ', ' + name : '') + '! Te escribiremos pronto.', 'done');
          status.focus();
        })
        .catch(function () {
          show('No se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp.', 'error');
        })
        .then(function () { button.disabled = false; });
    });
  });
})();`;

/** Ejecuta el comportamiento del formulario sobre la vista previa de React. */
export function runLeadScript() {
  new Function(LEAD_SCRIPT)();
}

/** Código para Extensiones > Apps Script de la hoja de Google de Piero. */
export const APPS_SCRIPT = String.raw`/**
 * Formulario de contactos MBS -> Google Sheets
 * 1. Pega este código en Extensiones > Apps Script de tu hoja y guarda.
 * 2. Implementar > Nueva implementación > Aplicación web.
 *    Ejecutar como: Yo. Quién tiene acceso: Cualquier usuario.
 */
var HOJA = 'Contactos';
var AVISAR_POR_CORREO = true; // Te envía un correo con cada registro nuevo.
var COLUMNAS = ['Fecha', 'Nombre', 'Correo', 'WhatsApp', 'Interés', 'Origen', 'Consentimiento', 'Texto aceptado', 'Estado', 'Notas'];

function doGet() {
  return ContentService.createTextOutput('Formulario MBS activo.');
}

function doPost(e) {
  var datos = (e && e.parameter) || {};
  if (datos.sitio) return responder(true); // Campo trampa: solo lo completan los bots.
  var nombre = limpiar(datos.nombre, 80);
  var correo = limpiar(datos.correo, 120).toLowerCase();
  var whatsapp = limpiar(datos.whatsapp, 30);
  var digitos = whatsapp.replace(/\D/g, '');
  var interes = limpiar(datos.interes, 60);
  if (!nombre || datos.consentimiento !== 'si') return responder(false, 'faltan-datos');
  if (!correo && !whatsapp) return responder(false, 'falta-contacto');
  if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) return responder(false, 'correo');
  if (whatsapp && (digitos.length < 8 || digitos.length > 15)) return responder(false, 'whatsapp');

  var clave = 'mbs:' + (correo || digitos) + ':' + interes;
  var cache = CacheService.getScriptCache();
  var bloqueo = LockService.getScriptLock();
  if (!bloqueo.tryLock(10000)) return responder(false, 'ocupado');
  try {
    if (cache.get(clave)) return responder(true); // Mismo registro hace menos de 10 minutos.
    obtenerHoja().appendRow([
      Utilities.formatDate(new Date(), 'America/Lima', 'yyyy-MM-dd HH:mm'),
      texto(nombre), texto(correo), texto(whatsapp), texto(interes),
      texto(limpiar(datos.origen, 80)), 'Sí', texto(limpiar(datos.texto_consentimiento, 400)), '', ''
    ]);
    cache.put(clave, '1', 600);
  } finally {
    bloqueo.releaseLock();
  }
  if (AVISAR_POR_CORREO) avisar(nombre, correo, whatsapp, interes);
  return responder(true);
}

function obtenerHoja() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(COLUMNAS);
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold');
  }
  return hoja;
}

function avisar(nombre, correo, whatsapp, interes) {
  try {
    var destino = Session.getEffectiveUser().getEmail();
    if (!destino) return;
    MailApp.sendEmail(destino, 'Nuevo contacto MBS: ' + nombre,
      'Nombre: ' + nombre + '\nCorreo: ' + (correo || '-') + '\nWhatsApp: ' + (whatsapp || '-') +
      '\nInterés: ' + (interes || '-') + '\n\nHoja: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
  } catch (error) {
    console.error(error);
  }
}

// Quita caracteres de control y recorta textos demasiado largos.
function limpiar(valor, maximo) {
  return String(valor || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maximo);
}

// Impide que un texto se interprete como fórmula en la hoja.
function texto(valor) {
  return /^[=+\-@]/.test(valor) ? "'" + valor : valor;
}

function responder(ok, motivo) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok, motivo: motivo || '' }))
    .setMimeType(ContentService.MimeType.JSON);
}
`;
