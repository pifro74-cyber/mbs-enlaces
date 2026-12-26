import { useEffect, useState } from 'react';
import { Share2 } from 'lucide-react';
import BioPage from './components/BioPage';
import Studio, { isStudioSection } from './components/Studio';
import { CURRENT_DESIGNS, PROFILES, SITE_BASE, type BridgeMode, type ProfileId, type Selection } from './data/mbs';
import { DEFAULT_LEAD, leadReady, type LeadConfig } from './data/leads';

const LEAD_KEY = 'mbs-contactos';

function loadLead(): LeadConfig {
  try {
    return { ...DEFAULT_LEAD, ...JSON.parse(localStorage.getItem(LEAD_KEY) || '{}') };
  } catch {
    return DEFAULT_LEAD;
  }
}

export default function App() {
  const [section, setSection] = useState(() => location.hash.slice(1));
  const [designs, setDesigns] = useState<Selection>(CURRENT_DESIGNS);
  const [editorProfile, setEditorProfile] = useState<ProfileId>('mbs');
  const [mode, setMode] = useState<BridgeMode>('rel');
  const [lead, setLead] = useState<LeadConfig>(loadLead);

  // Guarda la conexión del formulario solo en este navegador.
  useEffect(() => {
    try { localStorage.setItem(LEAD_KEY, JSON.stringify(lead)); } catch { /* almacenamiento no disponible */ }
  }, [lead]);
  const route = location.pathname.match(/\/enlaces(\/mbs)?(?:\/(?:index\.html)?)?$/);
  const profile = route ? (route[1] ? 'mbs' : 'piero') : section === 'piero' ? 'piero' : 'mbs';
  const inStudio = !route && isStudioSection(section);

  useEffect(() => {
    function navigate() {
      setSection(location.hash.slice(1));
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  useEffect(() => {
    document.title = inStudio ? 'MBS | Publicación de enlaces' : `${PROFILES[profile].name} | Enlaces MBS`;
  }, [inStudio, profile]);

  if (inStudio) {
    return (
      <Studio
        section={section}
        designs={designs}
        setDesigns={setDesigns}
        profile={editorProfile}
        setProfile={setEditorProfile}
        mode={mode}
        setMode={setMode}
        lead={lead}
        setLead={setLead}
      />
    );
  }

  // Vite's dev server can fall back to the app for directory URLs instead of index.html.
  if (route) {
    const root = location.pathname.slice(0, route.index) + '/';
    const otherPage = root + PROFILES[profile === 'piero' ? 'mbs' : 'piero'].folder;
    const images = import.meta.env.DEV ? import.meta.env.BASE_URL : root;
    return <BioPage profile={profile} paths={{ images, otherPage, website: SITE_BASE }} variant={CURRENT_DESIGNS[profile]} />;
  }

  return (
    <BioPage
      key={profile}
      profile={profile}
      variant={designs[profile]}
      lead={leadReady(lead) ? lead : null}
      paths={{ images: './', website: SITE_BASE, otherPage: profile === 'piero' ? '#mbs' : '#piero' }}
      tools={
        <a
          className="bio-share"
          href="#integracion"
          aria-label="Compartir enlaces y descargar archivos"
          title="Compartir enlaces y descargar archivos"
          onClick={() => setEditorProfile(profile)}
        >
          <Share2 />
        </a>
      }
    />
  );
}