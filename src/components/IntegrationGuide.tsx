import { ArrowUpRight, FileCode2 } from 'lucide-react';
import { PROFILES, PROFILE_IDS, REPOSITORY, REPO_IMAGES, bioUrl, repoPath } from '../data/mbs';
import CopyButton from './CopyButton';
import { Isotipo } from './Isotipo';

const menuLinks = '<li><a href="enlaces/">Piero Sáenz</a></li>\n<li><a href="enlaces/mbs/">Enlaces MBS</a></li>';

// Textos actuales de la sección Talleres de la web principal y su versión con modalidad online.
const onlineEdits = [
  ['Grupales · Empresas · 1 a 1', 'Presencial u online · Grupales · Empresas · 1 a 1'],
  ['Sesiones prácticas · Herramientas aplicables desde el primer día', 'Presencial u online · Herramientas aplicables desde el primer día'],
];

export default function IntegrationGuide() {
  return (
    <section aria-labelledby="publish-title">
      <h1 id="publish-title">Compartir enlaces</h1>
      <p className="studio-intro">Prueba las páginas aquí. Cuando GitHub Pages las publique, copia la dirección de cada perfil en su bio.</p>
      <div className="divide-y divide-[#d0d8dd] border-y border-[#d0d8dd]">
        {PROFILE_IDS.map((id) => (
          <div key={id} className="flex flex-wrap items-center gap-x-5 gap-y-4 py-5 sm:py-6">
            <div className="flex min-w-0 flex-1 basis-full items-center gap-3 sm:basis-72">
              {id === 'piero' ? (
                <img className="size-12 shrink-0 rounded-full object-cover grayscale" src={`./${REPO_IMAGES.avatar}`} alt="" />
              ) : (
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#003146] text-white"><Isotipo className="size-9" /></span>
              )}
              <div className="min-w-0">
                <p className="font-semibold">{PROFILES[id].handle}</p>
                <a className="mt-1 block text-sm break-words text-[#4a6572] hover:underline" href={bioUrl(id)} target="_blank" rel="noopener noreferrer">{bioUrl(id)}</a>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a className="studio-btn" href={`#${id}`} aria-label={`Vista previa de ${PROFILES[id].name}`}>Vista previa <ArrowUpRight /></a>
              <CopyButton value={bioUrl(id)} label="Copiar enlace" what={PROFILES[id].name} />
            </div>
          </div>
        ))}
      </div>

      <section className="mt-9 max-w-3xl">
        <h2>¿La página devuelve un error 404?</h2>
        <p className="mt-3 text-[#4a6572]">
          Si el archivo se llama <code>index.html.html</code>, quita el segundo <code>.html</code>. No necesitas volver a subirlo ni cambiar el código.
        </p>
        <ol className="my-5 ml-5 list-decimal space-y-4 marker:font-semibold">
          <li>
            En <strong>Code</strong>, abre cada carpeta y pulsa el lápiz del archivo. El nombre debe ser <code>index.html</code> en las dos.
            <div className="mt-3 flex flex-col items-start gap-3">
              {PROFILE_IDS.map((id) => (
                <a className="studio-link font-mono" key={id} href={`${REPOSITORY}/tree/main/${PROFILES[id].folder}`} target="_blank" rel="noopener noreferrer" title="Abrir carpeta en GitHub">
                  <FileCode2 /> {repoPath(id)} <ArrowUpRight />
                </a>
              ))}
            </div>
          </li>
          <li>Pulsa <strong>Commit changes</strong> en cada archivo y confirma el cambio en <code>main</code>. No cambies el <code>index.html</code> de la raíz de MBS.</li>
          <li>
            Espera a que termine el despliegue en <a className="studio-link" href={`${REPOSITORY}/actions`} target="_blank" rel="noopener noreferrer">Actions <ArrowUpRight /></a>.
            Abre las páginas públicas, no la pestaña Code, y comprueba el botón «Explorar MBS».
          </li>
        </ol>
      </section>

      <div className="mt-8 divide-y divide-[#d0d8dd] border-y border-[#d0d8dd]">
        <details className="studio-help">
          <summary>Usar el ZIP como respaldo</summary>
          <p>Descomprime <code>mbs-enlaces.zip</code>. Sube la carpeta <code>enlaces/</code> a la raíz del repositorio MBS con <strong>Add file &gt; Upload files</strong>. No subas el ZIP ni agregues otra extensión. Los dos archivos ya se llaman <code>index.html</code> y cada uno está en su carpeta.</p>
          <p>El ZIP usa las versiones elegidas en <a className="studio-link" href="#estudio">Estudio A/B</a>. Las fotos se leen desde la raíz actual de MBS. Si sustituyes una foto, conserva el nombre y usa un recorte cuadrado de 400 x 400 px.</p>
        </details>
        <details className="studio-help">
          <summary>Copiar o pegar el HTML limpio (GitHub / GPT)</summary>
          <p>En <a className="studio-link" href="#codigo">Código HTML</a> viene seleccionada por defecto la opción <strong>HTML limpio (GPT / GitHub)</strong>: sin código base64, con Google Fonts <code>Inter</code> y degradados CSS. Puedes copiarlo y pegarlo directo en el editor de GitHub o en ChatGPT sin romper el límite de tamaño.</p>
          <p>Si prefieres llevar la foto subacuática y la fuente integradas offline, cambia a <strong>Con fondo integrado</strong> o usa el botón <strong>Descargar ZIP</strong> de arriba.</p>
        </details>
        <details className="studio-help">
          <summary>Agregar un formulario de contactos (opcional)</summary>
          <p>Puedes sumar al catálogo de MBS una lista de espera que guarde nombre, correo o WhatsApp en tu Google Sheets. Configúralo en <a className="studio-link" href="#contactos">Contactos</a>; luego solo tendrás que reemplazar <code>enlaces/mbs/index.html</code>.</p>
        </details>
        <details className="studio-help">
          <summary>Indicar en tu web que los talleres también son online</summary>
          <p>Los botones «Ver web» de Talleres y Empresas llevan a la sección Talleres de tu web. Para que diga lo mismo que el catálogo, abre <code>index.html</code> en GitHub y reemplaza estos dos textos:</p>
          <div className="divide-y divide-[#d0d8dd] rounded-lg border border-[#d0d8dd] bg-white">
            {onlineEdits.map(([current, next]) => (
              <div key={current} className="grid gap-2 p-4 text-sm sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="min-w-0">
                  <p className="text-[#4a6572]">Busca: <code className="break-words">{current}</code></p>
                  <p className="mt-1">Reemplaza por: <code className="break-words font-semibold">{next}</code></p>
                </div>
                <CopyButton value={next} label="Copiar texto nuevo" />
              </div>
            ))}
          </div>
        </details>
        <details className="studio-help">
          <summary>Mostrar los enlaces en el menú de la web principal</summary>
          <p>Publicar dos páginas no añade botones a la portada. Solo si los quieres allí, pega estos dos elementos dentro de <code>&lt;ul class="nav-links"&gt;</code> en el archivo principal.</p>
          <pre className="mb-3 overflow-auto rounded-lg bg-[#00202e] p-4 text-[13px] text-white">{menuLinks}</pre>
          <CopyButton value={menuLinks} label="Copiar enlaces del menú" />
        </details>
      </div>
    </section>
  );
}