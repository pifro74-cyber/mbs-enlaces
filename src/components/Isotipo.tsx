export function Isotipo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="50" cy="50" r="46" strokeWidth="3.2" />
      <circle cx="50" cy="50" r="39" strokeWidth="2.2" />
      <path d="M50 22V48" />
      <path d="M44 28C33 28 27 42 27 56C27 68 33 75 41 75C44 75 45 71 45 64V33C45 29.5 44.5 28 44 28Z" />
      <path d="M56 28C67 28 73 42 73 56C73 68 67 75 59 75C56 75 55 71 55 64V33C55 29.5 55.5 28 56 28Z" />
      <path d="M11 49C20 52 26 44 36 44C45 44 47 50 50 50C53 50 55 44 64 44C74 44 80 52 89 49" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.4" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.7" cy="6.4" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M12.04 1A10.94 10.94 0 0 0 2.6 17.48L1 23.3l5.96-1.56A10.94 10.94 0 1 0 12.04 1Zm0 1.87A9.07 9.07 0 1 1 7.58 19.8l-.33-.2-3.53.93.94-3.43-.22-.35a9.07 9.07 0 0 1 7.6-13.88Z" />
      <path d="M8.66 6.99c.22 0 .46.03.64.48.24.58.78 1.95.85 2.1.08.17.1.34-.01.56-.15.3-.46.66-.7.93-.15.17-.3.35-.13.63.18.29.78 1.28 1.75 2.09 1.17 1 2.08 1.27 2.39 1.43.28.14.45.12.62-.08.18-.2.74-.88.95-1.16.2-.29.39-.23.66-.13.28.1 1.8.86 2.1 1 .29.15.47.22.55.35.06.12.06.75-.23 1.49-.27.73-1.48 1.43-2.06 1.48-.52.06-1.18.16-3.37-.75-2.84-1.19-4.7-4.13-4.84-4.31-.15-.2-1.17-1.58-1.17-3.01s.74-2.12 1.03-2.42c.27-.31.61-.39.81-.39l.16.01Z" />
    </svg>
  );
}