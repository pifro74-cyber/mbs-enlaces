import { renderToStaticMarkup } from 'react-dom/server';
import { strToU8, zipSync } from 'fflate';
import font from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?inline';
import license from '@fontsource-variable/inter/LICENSE?raw';
import BioPage from '../components/BioPage';
import styles from '../styles/bio.css?raw';
import {
  PROFILES, PROFILE_IDS, bioUrl, pagePaths, repoPath,
  type BridgeMode, type ProfileId, type Selection, type VariantId,
} from './mbs';
import { LEAD_SCRIPT, leadReady, type LeadConfig } from './leads';

// Mantiene visible cada desplegable que se abre dentro del área con scroll.
const DETAILS_SCRIPT = `document.querySelectorAll('details').forEach(function (box) {
  box.addEventListener('toggle', function () {
    if (box.open) box.scrollIntoView({ block: 'nearest' });
  });
});`;

export type HtmlFormat = 'clean' | 'embedded';

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';

const embeddedCss = `/* ${license} */
@font-face{font-family:Inter;font-weight:100 900;font-display:swap;src:url(${font}) format('woff2')}
body{margin:0}
${styles}`;

const cleanCss = `body { margin: 0; }
${styles}`;

function formatCleanHtml(raw: string): string {
  return raw
    .replace(/\bcharSet="/g, 'charset="')
    .replace(/\bnoValidate=""/g, 'novalidate')
    .replace(/\bdata-lead=""/g, 'data-lead')
    .replace(/\bdata-status=""/g, 'data-status')
    .replace(/\s*\/>/g, '>')
    .replace(/>(?=<\/?(?:html|head|meta|link|title|style|body|div|header|main|nav|section|footer|details|summary|form|label|select|option|button|input|p|h1|ul|li|a|script)\b)/g, '>\n');
}

export function getHtmlTemplate(
  profile: ProfileId,
  variant: VariantId,
  mode: BridgeMode = 'rel',
  previewWebsite?: string,
  lead?: LeadConfig | null,
  format: HtmlFormat = 'embedded',
) {
  const isClean = format === 'clean';
  // El formulario solo se publica en MBS y cuando ya está conectado a Google Sheets.
  const form = profile === 'mbs' && leadReady(lead) ? lead : null;
  const paths = pagePaths(profile, mode);
  if (previewWebsite) paths.website = previewWebsite;
  const dark = profile === 'piero' ? variant === 'A' : variant === 'B';
  const description = profile === 'piero'
    ? 'Piero Sáenz, surfista de ola grande y fundador de MBS. Programas, diagnóstico 1:1, trayectoria, talleres y contacto.'
    : 'Reconexión 1:1, Ocean Training, Talleres MBS y bienestar corporativo. Consulta los programas y escribe por WhatsApp.';
  const markup = renderToStaticMarkup(
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="theme-color" content={dark ? '#00202E' : '#FFFFFF'} />
        <meta name="description" content={description} />
        <title>{`${PROFILES[profile].name} | Enlaces MBS`}</title>
        <link rel="canonical" href={bioUrl(profile)} />
        <link rel="icon" type="image/png" href={paths.images + 'favicon.png'} />
        {isClean && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link href={GOOGLE_FONTS_URL} rel="stylesheet" />
          </>
        )}
        <style>{isClean ? cleanCss : embeddedCss}</style>
      </head>
      <body>
        <BioPage profile={profile} variant={variant} paths={paths} lead={form} embedMedia={!isClean} />
        {profile === 'mbs' && (
          <script dangerouslySetInnerHTML={{ __html: DETAILS_SCRIPT + (form ? '\n' + LEAD_SCRIPT : '') }} />
        )}
      </body>
    </html>,
  );
  const body = isClean
    ? formatCleanHtml(markup)
    : markup.replace(/>(?=<\/?(?:html|head|meta|link|title|style|body|div|header|main|nav|section|footer|details|a)\b)/g, '>\n');
  return '<!doctype html>\n' + body + '\n';
}

// Store two independent index files, never an index at the root of MBS.
export function buildArchive(
  selection: Selection,
  mode: BridgeMode = 'rel',
  lead?: LeadConfig | null,
  format: HtmlFormat = 'embedded',
) {
  const files: Record<string, Uint8Array> = {};
  for (const id of PROFILE_IDS) {
    files[repoPath(id)] = strToU8(getHtmlTemplate(id, selection[id], mode, undefined, lead, format));
  }
  return zipSync(files);
}