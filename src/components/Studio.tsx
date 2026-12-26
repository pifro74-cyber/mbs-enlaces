import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Download, GitCompare } from 'lucide-react';
import {
  DIFFERENCES, INTENT_TRACKING, MARCA_LINKS, PALETTE, PERFIL_LINKS,
  PROFILES, PROFILE_IDS, SITE_BASE, VARIANT_SPECS, bioUrl, waUrl,
  type BridgeMode, type ProfileId, type Selection, type VariantId,
} from '../data/mbs';
import { leadReady, type LeadConfig } from '../data/leads';
import { downloadPair } from '../utils/download';
import BioPage from './BioPage';
import CopyButton from './CopyButton';
import IntegrationGuide from './IntegrationGuide';
import CodeViewer from './CodeViewer';
import LeadSetup from './LeadSetup';

const sections = {
  integracion: 'Publicación', estudio: 'Estudio A/B', contactos: 'Contactos', resumen: 'Resumen', medicion: 'Medición', codigo: 'Código HTML',
};
type Section = keyof typeof sections | 'publicacion';
export const isStudioSection = (id: string): id is Section => id === 'publicacion' || Object.prototype.hasOwnProperty.call(sections, id);

interface Props {
  section: Section;
  designs: Selection;
  setDesigns: (designs: Selection) => void;
  profile: ProfileId;
  setProfile: (profile: ProfileId) => void;
  mode: BridgeMode;
  setMode: (mode: BridgeMode) => void;
  lead: LeadConfig;
  setLead: (lead: LeadConfig) => void;
}

function IntentList() {
  return (
    <section>
      <h1>Mensajes de WhatsApp</h1>
      <p className="studio-intro">Cada mensaje identifica la página y el motivo de la consulta. El visitante puede editarlo antes de enviarlo. Estos enlaces no registran clics ni hacen llamadas.</p>
      <p className="mb-6 text-sm leading-relaxed text-[#4a6572]">El número no se imprime en las páginas. Sí está en la dirección de WhatsApp y puede verse al copiarla o al abrir el chat.</p>
      <ul className="divide-y divide-[#d0d8dd] border-y border-[#d0d8dd]">
        {INTENT_TRACKING.map((intent) => (
          <li key={intent.code} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-1 text-sm text-[#4a6572]">{intent.origin}</p>
              <h3 className="font-semibold">{intent.intent}</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed">{intent.message}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <CopyButton value={waUrl(intent.message)} label="Copiar URL" what={intent.intent} />
              <a href={waUrl(intent.message)} className="studio-btn" target="_blank" rel="noopener noreferrer">Probar <ArrowUpRight /></a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Summary() {
  return (
    <section>
      <h1>Dos perfiles, un recorrido</h1>
      <p className="studio-intro">Piero presenta su experiencia y dirige a los programas. MBS ofrece los detalles y abre la conversación para solicitar un cupo.</p>
      <div className="grid gap-5 border-y border-[#d0d8dd] py-5 sm:grid-cols-2">
        {PROFILE_IDS.map(id => (
          <div key={id}>
            <a href={`#${id}`} className="studio-link text-lg">{PROFILES[id].name} <ArrowUpRight /></a>
            <p className="mt-1 text-sm break-all text-[#4a6572]">{bioUrl(id)}</p>
          </div>
        ))}
      </div>
      <dl className="divide-y divide-[#d0d8dd]">
        {DIFFERENCES.map(row => (
          <div key={row.dimension} className="grid grid-cols-2 gap-x-5 gap-y-2 py-4 text-sm sm:text-[15px]">
            <dt className="col-span-2 font-semibold">{row.dimension}</dt>
            <dd>{row.piero}</dd><dd>{row.mbs}</dd>
          </div>
        ))}
      </dl>
      <h2 className="my-5">Colores de MBS</h2>
      <div className="flex flex-wrap gap-2">
        {Object.values(PALETTE).map(value => (
          <div key={value} className="flex items-center gap-2 text-xs">
            <span className="size-6 rounded-full border border-black/10" style={{ backgroundColor: value }} />
            <CopyButton value={value} label={value} />
          </div>
        ))}
      </div>
    </section>
  );
}

function DesignSpec({ profile, variant }: { profile: ProfileId; variant: VariantId }) {
  const spec = VARIANT_SPECS[profile][variant];
  const links = profile === 'piero' ? PERFIL_LINKS : MARCA_LINKS;
  return (
    <div className="min-w-0 flex-1 sm:pt-3">
      <h2>{spec.name}</h2>
      <p className="mt-2 text-[#4a6572]">{spec.tagline}</p>
      <ul className="mt-5 ml-5 list-disc space-y-2.5 text-sm leading-relaxed marker:text-[#5d8d95]">
        {spec.details.map(detail => <li key={detail}>{detail}</li>)}
      </ul>
      <h3 className="mt-8 mb-2 font-semibold">Enlaces del perfil</h3>
      <ol className="divide-y divide-[#d0d8dd] border-y border-[#d0d8dd]">
        {links.map(link => (
          <li className="flex gap-3 py-3 text-sm" key={link.order}>
            <span className="text-[#4c7981]">{link.order}</span>
            <div className="min-w-0">
              <p className="font-medium">{link.label}</p>
              <p className="mt-1 text-[13px] break-words text-[#4a6572]">{link.destinationLabel}</p>
            </div>
          </li>
        ))}
      </ol>
      <a href="#codigo" className="studio-link mt-6">Ver el HTML de este perfil <ArrowUpRight /></a>
    </div>
  );
}

const variants: VariantId[] = ['A', 'B'];

export default function Studio({ section, designs, setDesigns, profile, setProfile, mode, setMode, lead, setLead }: Props) {
  const [compare, setCompare] = useState(false);
  const active = section === 'publicacion' ? 'integracion' : section;
  const variant = designs[profile];
  const activeLead = leadReady(lead) ? lead : null;
  const switchProfile = (id: ProfileId) => { setProfile(id); setCompare(false); };
  const choose = (v: VariantId) => { setDesigns({ ...designs, [profile]: v }); setCompare(false); };
  const downloadZip = () => downloadPair(designs, mode, activeLead);

  return (
    <div className="studio min-h-svh bg-[#f7f9fa] text-[#003146]">
      <header className="bg-[#00202e] text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <a className="flex items-center gap-2 text-sm font-semibold" href={`#${profile}`}><ArrowLeft size={17} /> Volver al perfil</a>
          <button className="studio-btn" type="button" onClick={downloadZip}><Download /> Descargar ZIP</button>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <nav className="studio-tabs" aria-label="Herramientas de publicación">
          {Object.entries(sections).map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <main>
          {active === 'integracion' && <IntegrationGuide />}
          {active === 'contactos' && <LeadSetup lead={lead} setLead={setLead} variant={designs.mbs} onDownload={downloadZip} />}
          {active === 'resumen' && <Summary />}
          {active === 'medicion' && <IntentList />}
          {(active === 'estudio' || active === 'codigo') && (
            <>
              <h1>{active === 'estudio' ? 'Estudio A/B' : 'Archivos HTML'}</h1>
              <p className="studio-intro">El ZIP contiene dos archivos con sus carpetas: Piero (opción {designs.piero}) y MBS (opción {designs.mbs}). Elige una opción para cada perfil. No tienes que renombrarlos.</p>
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <div className="studio-choice" role="group" aria-label="Perfil">
                  {PROFILE_IDS.map(id => (
                    <button key={id} aria-pressed={id === profile} onClick={() => switchProfile(id)}>{PROFILES[id].name}</button>
                  ))}
                </div>
                <div className="studio-choice" role="group" aria-label="Diseño">
                  {variants.map(v => <button key={v} aria-pressed={v === variant} onClick={() => choose(v)}>Opción {v}</button>)}
                </div>
                {active === 'estudio' && <button className="studio-btn" aria-pressed={compare} onClick={() => setCompare(!compare)}><GitCompare /> {compare ? 'Ver detalles' : 'Comparar A/B'}</button>}
              </div>
            </>
          )}
          {active === 'codigo' && <CodeViewer mode={mode} setMode={setMode} profile={profile} variant={variant} designs={designs} lead={activeLead} />}
          {active === 'estudio' && (
            <div className="flex flex-col items-center justify-evenly gap-9 md:flex-row md:items-start">
              {(compare ? variants : [variant]).map(v => (
                <section key={profile + v} className="w-full max-w-[386px] shrink-0 md:w-[46%]">
                  <div className="studio-phone pv-scroll">
                    <BioPage
                      paths={{ images: './', website: SITE_BASE, otherPage: profile === 'piero' ? '#mbs' : '#piero' }}
                      profile={profile}
                      variant={v}
                      lead={activeLead}
                      switchPage={(event) => { event.preventDefault(); switchProfile(profile === 'piero' ? 'mbs' : 'piero'); }}
                    />
                  </div>
                  {compare && (
                    <div className="mt-3 text-center">
                      <p className="mb-3 font-semibold">{VARIANT_SPECS[profile][v].name}</p>
                      <button className="studio-btn" onClick={() => choose(v)}>Usar opción {v}</button>
                    </div>
                  )}
                </section>
              ))}
              {!compare && <DesignSpec profile={profile} variant={variant} />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}