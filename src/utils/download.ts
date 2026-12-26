import { buildArchive, type HtmlFormat } from '../data/htmlTemplates';
import type { BridgeMode, Selection } from '../data/mbs';
import type { LeadConfig } from '../data/leads';

export function download(fileName: string, file: Blob) {
  const address = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = address;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(address), 5000);
}

export function downloadPair(
  designs: Selection,
  mode: BridgeMode,
  lead?: LeadConfig | null,
  format: HtmlFormat = 'embedded',
) {
  const bytes = new Uint8Array(buildArchive(designs, mode, lead, format));
  const fileName = format === 'clean' ? 'mbs-enlaces-limpio.zip' : 'mbs-enlaces.zip';
  download(fileName, new Blob([bytes], { type: 'application/zip' }));
}
