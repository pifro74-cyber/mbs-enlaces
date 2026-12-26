import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { ArrowUpRight, CircleAlert, CircleCheck, Download, Send } from 'lucide-react';
import { APPS_SCRIPT, CONSENT, isEmail, isEndpoint, type LeadConfig } from '../data/leads';
import { SITE_BASE, type VariantId } from '../data/mbs';
import BioPage from './BioPage';
import CopyButton from './CopyButton';

type TestState = 'idle' | 'sending' | 'ok' | 'unreadable' | 'error';

const testMessages: Record<Exclude<TestState, 'idle'>, string> = {
  sending: 'Enviando prueba…',
  ok: 'Conexión correcta. Revisa la pestaña «Contactos» de tu hoja: debe aparecer «Prueba MBS». Puedes borrar esa fila.',
  unreadable: 'No pude confirmar la respuesta. Revisa tu hoja: si apareció «Prueba MBS», funciona. Si no, comprueba que el acceso sea «Cualquier usuario» y que la URL termine en /exec.',
  error: 'Google respondió con un error. Comprueba que pegaste el código completo y vuelve a implementar la aplicación web.',
};

const external = { target: '_blank', rel: 'noopener noreferrer' };

export default function LeadSetup({ lead, setLead, variant, onDownload }: {
  lead: LeadConfig;
  setLead: (lead: LeadConfig) => void;
  variant: VariantId;
  onDownload: () => void;
}) {
  const [test, setTest] = useState<TestState>('idle');
  const phone = useRef<HTMLDivElement>(null);
  const endpoint = lead.endpoint.trim();
  const ready = isEndpoint(endpoint);
  const endpointError = endpoint !== '' && !ready;
  const emailError = lead.privacyEmail.trim() !== '' && !isEmail(lead.privacyEmail);

  // Desplaza la vista previa del teléfono hasta el formulario.
  useEffect(() => {
    const scroller = phone.current?.querySelector('.bio-scroll');
    const form = phone.current?.querySelector('.bio-lead');
    if (scroller && form) {
      scroller.scrollTop += form.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 12;
    }
  }, [variant]);

  const update = (key: keyof LeadConfig) => (event: ChangeEvent<HTMLInputElement>) => {
    setLead({ ...lead, [key]: event.target.value });
    setTest('idle');
  };

  async function sendTest() {
    setTest('sending');
    const body = new URLSearchParams({
      nombre: 'Prueba MBS',
      correo: `prueba+${Date.now()}@example.com`,
      whatsapp: '',
      interes: 'Prueba de conexión',
      origen: 'Estudio de enlaces · prueba',
      consentimiento: 'si',
      texto_consentimiento: CONSENT,
    });
    try {
      const response = await fetch(endpoint, { method: 'POST', body });
      const result = await response.json();
      setTest(result?.ok ? 'ok' : 'error');
    } catch (error) {
      setTest(error instanceof TypeError ? 'unreadable' : 'error');
    }
  }

  return (
    <section aria-labelledby="leads-title">
      <h1 id="leads-title">Base de contactos</h1>
      <p className="studio-intro">
        Sí lo recomiendo, como complemento de WhatsApp. Muchas personas abren el enlace sin estar listas para escribir.
        Con un formulario breve puedes armar la lista de espera de Reconexión (máximo 5 cupos) y avisar nuevas fechas sin depender de Instagram.
      </p>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_370px]">
        <div className="min-w-0">
          <ul className="mb-8 ml-5 list-disc space-y-2.5 text-[15px] leading-relaxed marker:text-[#5d8d95]">
            <li>Aparece solo en el catálogo de MBS, como tarjeta desplegable «Lista de espera y novedades». Tu página personal mantiene sus cinco enlaces.</li>
            <li>Pide nombre, correo o WhatsApp (al menos uno), interés y consentimiento. Abajo sigue habiendo un único botón de WhatsApp.</li>
            <li>Los datos llegan a una hoja de Google Sheets que solo tú ves, y recibes un correo con cada registro.</li>
          </ul>

          <p className={`lead-pill${ready ? ' is-ready' : ''}`} role="status">
            {ready ? <CircleCheck /> : <CircleAlert />}
            {ready ? 'Formulario activo: se incluirá en el ZIP.' : 'Formulario inactivo: falta conectar Google Sheets.'}
          </p>

          <ol className="lead-steps">
            <li>
              <h2>Crea una hoja en Google Sheets</h2>
              <p>Ponle un nombre, por ejemplo «Contactos MBS».</p>
              <a className="studio-link" href="https://sheets.new" {...external}>Abrir Google Sheets <ArrowUpRight /></a>
            </li>
            <li>
              <h2>Pega el código en Apps Script</h2>
              <p>En la hoja, abre <strong>Extensiones &gt; Apps Script</strong>. Borra el código de ejemplo, pega este código y guarda.</p>
              <div className="flex flex-wrap items-center gap-3">
                <CopyButton value={APPS_SCRIPT} label="Copiar código" what="de Apps Script" />
                <details className="studio-help">
                  <summary>Ver código</summary>
                  <pre className="code-scroll max-h-72 overflow-auto rounded-lg bg-[#00202e] p-4 text-[12px] leading-relaxed text-[#e2e7ea]">{APPS_SCRIPT}</pre>
                </details>
              </div>
            </li>
            <li>
              <h2>Publícalo como aplicación web</h2>
              <p>
                Pulsa <strong>Implementar &gt; Nueva implementación</strong> y elige <strong>Aplicación web</strong>.
                Selecciona <strong>Ejecutar como: Yo</strong> y <strong>Quién tiene acceso: Cualquier usuario</strong>. Pulsa Implementar y autoriza los permisos.
              </p>
              <p className="text-sm">Si Google advierte que la aplicación no está verificada, abre «Avanzado» y continúa: es tu propio script.</p>
            </li>
            <li>
              <h2>Pega aquí la URL de la aplicación web</h2>
              <label className="lead-label">
                URL que termina en /exec
                <input
                  className="studio-input"
                  type="url"
                  inputMode="url"
                  spellCheck={false}
                  placeholder="https://script.google.com/macros/s/…/exec"
                  value={lead.endpoint}
                  onChange={update('endpoint')}
                  aria-invalid={endpointError}
                  aria-describedby="endpoint-help"
                />
              </label>
              <p id="endpoint-help" className={`text-sm ${endpointError ? 'text-[#b3261e]' : ''}`}>
                {endpointError ? 'La URL debe empezar por https://script.google.com/ y terminar en /exec.' : 'Se guarda solo en este navegador.'}
              </p>
            </li>
            <li>
              <h2>Envía un registro de prueba</h2>
              <button className="studio-btn" type="button" onClick={sendTest} disabled={!ready || test === 'sending'}>
                <Send /> Enviar registro de prueba
              </button>
              {test !== 'idle' && (
                <p className={`lead-test is-${test}`} role="status" aria-live="polite">{testMessages[test]}</p>
              )}
            </li>
            <li>
              <h2>Publica el catálogo actualizado</h2>
              <p>Descarga el ZIP y sube a GitHub solo <code>enlaces/mbs/index.html</code>, reemplazando el actual. Tu página personal no cambia.</p>
              <button className="studio-btn" type="button" onClick={onDownload} disabled={!ready}><Download /> Descargar ZIP</button>
            </li>
          </ol>

          <h2 className="mt-10 mb-4">Aviso de privacidad</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="lead-label">
              Responsable de los datos
              <input className="studio-input" value={lead.owner} onChange={update('owner')} maxLength={120} />
            </label>
            <label className="lead-label">
              Correo para solicitudes (opcional)
              <input
                className="studio-input"
                type="email"
                value={lead.privacyEmail}
                onChange={update('privacyEmail')}
                aria-invalid={emailError}
                placeholder="Si lo dejas vacío, se usará WhatsApp"
              />
            </label>
          </div>
          <p className="mt-2 text-sm text-[#4a6572]">Estos datos aparecen en «Cómo usamos tus datos». Tu número de WhatsApp no se muestra.</p>

          <div className="lead-legal">
            <h2>Antes de publicarlo</h2>
            <ul className="ml-5 list-disc space-y-2.5 marker:text-[#5d8d95]">
              <li>
                Inscribe el banco de datos «Contactos web MBS» en el registro del Ministerio de Justicia. El trámite es virtual, gratuito y de aprobación automática.
                Declara también que los datos se guardan en Google, fuera del Perú.{' '}
                <a className="studio-link" href="https://www.gob.pe/8060" {...external}>Ver trámite <ArrowUpRight /></a>
              </li>
              <li>Usa los datos solo para lo que indica el aviso. Si alguien pide la baja o una corrección, atiéndela y actualiza la hoja.</li>
              <li>Protege tu cuenta de Google con verificación en dos pasos y no compartas la hoja.</li>
              <li>Si cambias el código, usa <strong>Implementar &gt; Gestionar implementaciones &gt; Editar &gt; Nueva versión</strong>. Así la URL no cambia.</li>
            </ul>
            <p className="mt-4 text-sm">Resume la Ley 29733 y su reglamento (D. S. 016-2024-JUS). No reemplaza la asesoría de un abogado.</p>
          </div>
        </div>

        <div className="lg:sticky lg:top-6">
          <p className="mb-3 text-sm font-semibold text-[#4a6572]">Vista previa en el catálogo</p>
          <div className="studio-phone pv-scroll" ref={phone}>
            <BioPage
              profile="mbs"
              variant={variant}
              paths={{ images: './', website: SITE_BASE, otherPage: '#piero' }}
              lead={lead}
              demo
            />
          </div>
        </div>
      </div>
    </section>
  );
}
