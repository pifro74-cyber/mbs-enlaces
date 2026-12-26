import { Download } from 'lucide-react';
import { useMemo, useState } from 'react';
import { getHtmlTemplate, type HtmlFormat } from '../data/htmlTemplates';
import { WHATSAPP_DIGITS, repoPath, type BridgeMode, type ProfileId, type Selection, type VariantId } from '../data/mbs';
import type { LeadConfig } from '../data/leads';
import { download, downloadPair } from '../utils/download';
import CopyButton from './CopyButton';

export default function CodeViewer({ profile, variant, designs, mode, setMode, lead }: {
  profile: ProfileId;
  variant: VariantId;
  designs: Selection;
  mode: BridgeMode;
  setMode: (mode: BridgeMode) => void;
  lead?: LeadConfig | null;
}) {
  const [format, setFormat] = useState<HtmlFormat>('clean');
  const file = useMemo(
    () => getHtmlTemplate(profile, variant, mode, undefined, lead, format),
    [profile, variant, mode, lead, format],
  );
  const sizeKb = Math.max(1, Math.round(new Blob([file]).size / 1024));
  // Mask private and very long values only on screen, never in the exported HTML.
  const preview = file
    .split(WHATSAPP_DIGITS).join('...')
    .replace(/base64,[A-Za-z0-9+/=]+/g, 'base64,...')
    .replace(/\/\* Copyright 2020[\s\S]*?\*\//, '/* Inter: licencia OFL incluida */');

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4 py-4">
        <div>
          <h2 className="break-all"><code>{repoPath(profile)}</code></h2>
          <p className="mt-2 text-sm text-[#4a6572]">
            {format === 'clean'
              ? `~${sizeKb} KB · HTML limpio sin base64 (Google Fonts Inter + degradados CSS). Listo para pegar en GitHub o GPT.`
              : `~${sizeKb} KB · HTML autocontenido con fondo oceánico y fuente Inter integrados.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="studio-choice" role="group" aria-label="Formato del HTML">
            <button type="button" aria-pressed={format === 'clean'} onClick={() => setFormat('clean')}>
              HTML limpio (GPT / GitHub)
            </button>
            <button type="button" aria-pressed={format === 'embedded'} onClick={() => setFormat('embedded')}>
              Con fondo integrado
            </button>
          </div>
          <label className="flex items-center gap-2 text-sm font-medium">
            Rutas
            <select className="rounded-lg border border-[#becdd3] bg-white p-2" value={mode} onChange={(event) => setMode(event.target.value as BridgeMode)}>
              <option value="rel">Relativas (recomendadas)</option>
              <option value="abs">Absolutas (/MBS/)</option>
            </select>
          </label>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 pb-4">
        <CopyButton value={file} label="Copiar HTML" />
        <button className="studio-btn" type="button" onClick={() => download('index.html', new Blob([file], { type: 'text/html;charset=utf-8' }))}>
          <Download /> Descargar index.html
        </button>
        <button className="studio-btn" type="button" onClick={() => downloadPair(designs, mode, lead, format)}>
          <Download /> {format === 'clean' ? 'Descargar ZIP limpio' : 'Descargar ZIP'}
        </button>
      </div>
      <pre className="code-scroll max-h-[50vh] overflow-auto rounded-xl bg-[#00202e] p-5 text-[13px] leading-relaxed text-[#e2e7ea]" tabIndex={0} aria-label="Vista del archivo HTML"><code>{preview}</code></pre>
      <p className="mt-3 text-[13px] text-[#4a6572]">
        {format === 'clean'
          ? 'Guarda este archivo como index.html en su carpeta, nunca en la raíz. En esta vista se oculta el número de WhatsApp; al copiar o descargar se incluyen los enlaces completos.'
          : 'Solo en esta vista se abrevia el contenido multimedia y se oculta el número de WhatsApp. El HTML copiado o descargado incluye los enlaces completos.'}
      </p>
    </section>
  );
}