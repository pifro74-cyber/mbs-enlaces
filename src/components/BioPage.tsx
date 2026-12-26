import { useEffect, type MouseEventHandler, type ReactNode } from 'react';
import {
  ArrowRight, ArrowUpRight, Award, BriefcaseBusiness,
  ChevronDown, CircleHelp, Globe, UsersRound, Waves, Wind,
} from 'lucide-react';
import {
  ANCHORS, IG_MBS, MESSAGES, PROFILES, RECONEXION_ACTION, REPO_IMAGES, waUrl,
  type ProfileId, type VariantId, type pagePaths,
} from '../data/mbs';
import { InstagramIcon, Isotipo, WhatsAppIcon } from './Isotipo';
import LeadForm from './LeadForm';
import { runLeadScript, type LeadConfig } from '../data/leads';
import { showAnswer } from '../utils/details';
import ocean from '../assets/oceano.webp?inline';
import catalogOcean from '../assets/oceano-catalogo.webp?inline';

type Paths = ReturnType<typeof pagePaths>;
type PageProps = {
  profile: ProfileId;
  variant: VariantId;
  paths: Paths;
  tools?: ReactNode;
  switchPage?: MouseEventHandler<HTMLAnchorElement>;
  /** Formulario de contactos activo (solo en el catálogo MBS). */
  lead?: LeadConfig | null;
  /** Muestra el formulario abierto y sin envío, para diseñar. */
  demo?: boolean;
  /** Si es false, omite las imágenes base64 y usa degradados oceánicos CSS (versión HTML liviana). */
  embedMedia?: boolean;
};

const external = { target: '_blank', rel: 'noopener noreferrer' };

function BioHeader({ paths, tools }: Pick<PageProps, 'paths' | 'tools'>) {
  const home = paths.website + ANCHORS.inicio;
  return (
    <header className="bio-top">
      <a className="bio-lockup" href={home} aria-label="MBS, sitio principal">
        <Isotipo />
        <span><b>MBS</b><small>Mind | Body | Spirit</small></span>
      </a>
      <div className="bio-tools">
        <a className="bio-home" href={home}>Ver sitio web <ArrowUpRight /></a>
        {tools}
      </div>
    </header>
  );
}

function PersonalLinks({ paths, switchPage }: Pick<PageProps, 'paths' | 'switchPage'>) {
  const links = [
    { title: 'Explorar MBS', subtitle: 'Programas y servicios', tag: 'Marca', Icon: Waves, href: paths.otherPage },
    { title: 'Diagnóstico 1:1', subtitle: 'Estrés y descanso', tag: '1:1', Icon: Wind, href: waUrl(MESSAGES.diagnostico), external: true },
    { title: 'Mi trayectoria', subtitle: 'Apnea y certificaciones', tag: 'Perfil', Icon: Award, href: paths.website + ANCHORS.historia },
    { title: 'Instagram', subtitle: PROFILES.mbs.handle, tag: 'Social', Icon: InstagramIcon, href: IG_MBS, external: true },
    { title: 'Bienestar para empresas', subtitle: 'Talleres presenciales y online', tag: 'B2B', Icon: BriefcaseBusiness, href: waUrl(MESSAGES.empresasPerfil), external: true },
  ];

  return (
    <>
      <div className="bio-intro">
        <div className="bio-avatar">
          <img src={paths.images + REPO_IMAGES.avatar} width="400" height="400" alt="Piero Sáenz" />
        </div>
        <h1>{PROFILES.piero.name}</h1>
        <p className="bio-handle">{PROFILES.piero.handle}</p>
        <p className="bio-about">
          Surfista de ola grande y fundador de MBS.<br />
          Especialista en respiración y apnea.
        </p>
      </div>
      <nav className="bio-list" aria-label="Enlaces de Piero Sáenz">
        {links.map(({ title, subtitle, Icon, tag, href, external: newTab }, index) => (
          <a
            key={title}
            className={`bio-row${index === 0 ? ' bio-primary' : ''}`}
            href={href}
            onClick={index === 0 ? switchPage : undefined}
            {...(newTab ? external : {})}
          >
            <span className="bio-symbol"><Icon /></span>
            <span className="bio-label">
              <strong>{title}</strong>
              <span>{subtitle}</span>
            </span>
            <span className="bio-tag">{tag}</span>
            {index === 0 ? <ArrowRight className="bio-arrow" /> : <ArrowUpRight className="bio-arrow" />}
          </a>
        ))}
      </nav>
    </>
  );
}

// Cada servicio: botón «Ver web» (su sección en la web de MBS) + WhatsApp con mensaje propio.
const programs = [
  {
    slug: 'reconexion', title: 'Programa Reconexión', mode: 'Online', subtitle: '1:1 · 8 semanas',
    image: REPO_IMAGES.reconexion1, Icon: Wind, anchor: ANCHORS.reconexion,
    chat: MESSAGES.reconexion, action: RECONEXION_ACTION,
  },
  {
    slug: 'ocean', title: 'Ocean Training', mode: 'Presencial', subtitle: 'Live Safely · Piscina y mar',
    image: REPO_IMAGES.ocean1, Icon: Waves, anchor: ANCHORS.ocean,
    chat: MESSAGES.oceanTraining, action: 'Horarios',
  },
  {
    slug: 'talleres', title: 'Talleres MBS', mode: 'Presencial y online', subtitle: 'Estrés, sueño y apnea',
    image: REPO_IMAGES.taller1, Icon: UsersRound, anchor: ANCHORS.talleres,
    chat: MESSAGES.talleres, action: 'Consultar',
  },
  {
    slug: 'b2b', title: 'Bienestar corporativo (B2B)', mode: 'Empresas', subtitle: 'Talleres presenciales y online',
    image: REPO_IMAGES.taller3, Icon: BriefcaseBusiness, anchor: ANCHORS.talleres,
    chat: MESSAGES.empresasMarca, action: 'Cotizar',
  },
] as const;

const questions = [
  ['¿Necesito experiencia previa?', 'Para Reconexión y los talleres de respiración no hace falta experiencia. Para Ocean Training, consulta los requisitos de natación antes de inscribirte.'],
  ['¿Cómo funciona Reconexión?', 'Son 8 semanas de acompañamiento individual online. Cada semana tienes una sesión privada de 60 minutos, videos a medida y seguimiento directo de Piero.'],
  ['¿Las sesiones son presenciales u online?', 'Reconexión es 100 % online. Los talleres pueden ser presenciales u online: grupales, para empresas o individuales. Ocean Training es presencial, en piscina y mar en Punta Hermosa, Lima.'],
  ['¿Cómo consulto los cupos?', 'Elige el botón de WhatsApp del programa que te interesa. Puedes revisar el mensaje antes de enviárselo a Piero.'],
];

function Catalog({ paths, variant, lead, demo, switchPage, tools, embedMedia = true }: Omit<PageProps, 'profile'>) {
  return (
    <>
      <div className="bio-intro" style={variant === 'A' && embedMedia ? { backgroundImage: `url(${catalogOcean})` } : undefined}>
        {variant === 'A' && <BioHeader paths={paths} tools={tools} />}
        <h1>{PROFILES.mbs.name}</h1>
        <p className="bio-handle">{PROFILES.mbs.handle}</p>
        <p className="bio-about">Respiración, apnea y manejo del estrés.</p>
        <a className="bio-founder" href={paths.otherPage} onClick={switchPage}>Conoce a Piero Sáenz <ArrowRight /></a>
      </div>
      <section className="bio-list" aria-label="Programas y servicios MBS">
        {programs.map(({ slug, title, mode, subtitle, Icon, image, anchor, chat, action }) => (
          <div className={`bio-program ${slug}${slug === 'reconexion' ? ' featured' : ''}`} key={slug}>
            <div className="bio-details">
              {variant === 'A'
                ? <img className="bio-thumb" src={paths.images + image} alt="" width="400" height="400" />
                : <span className="bio-symbol"><Icon /></span>}
              <span className="bio-label">
                <small>{mode}</small>
                <strong>{title}</strong>
                <span>{subtitle}</span>
              </span>
            </div>
            <div className="bio-actions" role="group" aria-label={title}>
              <a className="web-action" href={paths.website + anchor} aria-label={`Ver web: ${title}`}>
                <Globe /> Ver web
              </a>
              <a className="program-action" href={waUrl(chat)} {...external} aria-label={`${action} por WhatsApp: ${title}`}>
                <WhatsAppIcon /> {action}
              </a>
            </div>
          </div>
        ))}
        {lead && <LeadForm lead={lead} demo={demo} origin={`/enlaces/mbs/ · Opción ${variant}`} />}
        <details className="bio-faq" id="preguntas-frecuentes" onToggle={showAnswer}>
          <summary><CircleHelp />Preguntas frecuentes<ChevronDown /></summary>
          {questions.map(([question, answer]) => (
            <details key={question} onToggle={showAnswer}>
              <summary>{question}<ChevronDown /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </details>
      </section>
    </>
  );
}

// Both the live preview and the static HTML use these native links and disclosures.
export default function BioPage({ profile, variant, paths, tools, switchPage, lead, demo, embedMedia = true }: PageProps) {
  const personal = profile === 'piero';
  const dark = personal ? variant === 'A' : variant === 'B';
  const form = personal ? null : lead;
  // En la vista previa, React no ejecuta <script>: se aplica el mismo comportamiento aquí.
  useEffect(() => { if (form) runLeadScript(); }, [form, variant]);
  return (
    <div className={`bio-page ${personal ? 'personal' : 'catalog'} ${dark ? 'dark-bio' : 'light-bio'}`}>
      {dark && <div className="bio-sea" style={embedMedia ? { backgroundImage: `url(${ocean})` } : undefined} aria-hidden="true" />}
      {(personal || dark) && <BioHeader paths={paths} tools={tools} />}
      <main className="bio-scroll">
        <div className="bio-center">
          {personal
            ? <PersonalLinks paths={paths} switchPage={switchPage} />
            : <Catalog paths={paths} variant={variant} lead={form} demo={demo} switchPage={switchPage} tools={tools} embedMedia={embedMedia} />}
        </div>
      </main>
      <footer className="bio-footer">
        <div className="bio-divider" aria-hidden="true">
          <svg viewBox="0 0 52 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M1 7h10c4 0 5-5.5 9-5.5C26 1.5 26 12.5 32 12.5c4 0 5-5.5 9-5.5h10" />
          </svg>
        </div>
        <a className="bio-chat" href={waUrl(personal ? MESSAGES.contacto : MESSAGES.consultaGeneral)} {...external}>
          <WhatsAppIcon /> {personal ? 'Escríbeme por WhatsApp' : 'Escríbenos por WhatsApp'}
        </a>
      </footer>
    </div>
  );
}