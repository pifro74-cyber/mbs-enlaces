import type { SyntheticEvent } from 'react';

/** Al abrir un desplegable, lo deja visible dentro del área con scroll. */
export function showAnswer(event: SyntheticEvent<HTMLDetailsElement>) {
  const box = event.currentTarget;
  if (box.open && event.target === box) box.scrollIntoView({ block: 'nearest' });
}
