import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CopyButton({ value, label = 'Copiar', what = '' }: {
  value: string;
  label?: string;
  what?: string;
}) {
  const [result, setResult] = useState<'copied' | 'failed'>();
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      const field = document.createElement('textarea');
      field.style.cssText = 'position:fixed;inset:0;opacity:0;pointer-events:none';
      field.value = value;
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      field.remove();
    }
    setResult(copied ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setResult(undefined), 2000);
  }

  const text = result === 'copied' ? 'Copiado' : result === 'failed' ? 'No se pudo copiar' : label;
  return (
    <button type="button" className="studio-btn" onClick={copy} aria-label={`${text} ${what}`.trim()}>
      {result === 'copied' ? <Check /> : <Copy />}
      <span aria-live="polite">{text}</span>
    </button>
  );
}