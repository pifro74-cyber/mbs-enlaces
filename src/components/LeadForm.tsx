import { BellRing, ChevronDown } from 'lucide-react';
import { CONSENT, INTERESTS, privacyContact, type LeadConfig } from '../data/leads';
import { showAnswer } from '../utils/details';

/**
 * Tarjeta desplegable con el formulario de lista de espera.
 * En modo demo se muestra abierta y no envía datos.
 */
export default function LeadForm({ lead, origin, demo = false }: {
  lead: LeadConfig;
  origin: string;
  demo?: boolean;
}) {
  const privacy = privacyContact(lead);
  return (
    <details className="bio-faq bio-lead" id="lista-de-espera" open={demo} onToggle={demo ? undefined : showAnswer}>
      <summary><BellRing />Lista de espera y novedades<ChevronDown /></summary>
      {/* noValidate: el script aplica primero la regla «correo o WhatsApp» y luego muestra los avisos. */}
      <form className="lead-form" method="post" data-lead="" noValidate action={demo ? undefined : lead.endpoint}>
        <p className="lead-intro">
          Déjanos tu correo o WhatsApp y te avisaremos cuando se abran cupos de Reconexión o nuevas fechas de talleres y Ocean Training.
        </p>
        <label className="lead-field">
          <span>Nombre</span>
          <input name="nombre" required maxLength={80} autoComplete="name" />
        </label>
        <label className="lead-field">
          <span>Correo</span>
          <input type="email" name="correo" maxLength={120} autoComplete="email" inputMode="email" />
        </label>
        <label className="lead-field">
          <span>WhatsApp</span>
          <input type="tel" name="whatsapp" maxLength={30} autoComplete="tel" inputMode="tel" placeholder="Con código de país, p. ej. +51" />
        </label>
        <p className="lead-hint">Completa al menos uno. Solo te escribiremos; no hacemos llamadas.</p>
        <label className="lead-field">
          <span>Me interesa</span>
          <select name="interes" required defaultValue="">
            <option value="" disabled>Elige una opción</option>
            {INTERESTS.map((interest) => <option key={interest}>{interest}</option>)}
          </select>
        </label>
        <label className="lead-consent">
          <input type="checkbox" name="consentimiento" value="si" required />
          <span>{CONSENT}</span>
        </label>
        <details className="lead-privacy">
          <summary>Cómo usamos tus datos</summary>
          <ul>
            <li><b>Responsable:</b> {lead.owner.trim() || 'MBS'}.</li>
            <li><b>Para qué:</b> responder tu solicitud y avisarte de cupos, fechas y programas de MBS por correo o WhatsApp. No vendemos ni cedemos tus datos.</li>
            <li><b>Dónde se guardan:</b> en Google Sheets (Google LLC), con servidores fuera del Perú. Solo el responsable tiene acceso.</li>
            <li><b>Por cuánto tiempo:</b> hasta que pidas la baja o retires tu consentimiento.</li>
            <li>
              <b>Tus derechos:</b> puedes pedir acceso, rectificación, cancelación u oposición escribiendo{' '}
              <a href={privacy.href} {...(privacy.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{privacy.label}</a>.
            </li>
            <li>Si tienes menos de 14 años, pide a tu madre, padre o tutor que complete el formulario.</li>
          </ul>
        </details>
        <input type="hidden" name="origen" defaultValue={origin} />
        <input type="hidden" name="texto_consentimiento" defaultValue={CONSENT} />
        <div className="lead-trap" aria-hidden="true">
          <label>No completar <input name="sitio" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button className="lead-submit" type="submit">Unirme a la lista</button>
        <p className="lead-status" data-status="" role="status" aria-live="polite" tabIndex={-1} />
      </form>
    </details>
  );
}
