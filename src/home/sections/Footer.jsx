import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import logoSvg from '/assets/LogoSweyl.svg'
import StoreBadges from '../../components/StoreBadges'
import { CONTACT_EMAIL } from '../../lib/leadOptions'
import { appUrl, clubSignupUrl, proUrl } from '../../lib/siteUrls'
import { ANCHORS } from '../copy'
import { PUBLISHED_LEGAL_DOCUMENTS } from '../../legal/documents'

// Les réseaux s'ouvrent dans un nouvel onglet (`newTab`) ; l'application, dans le même.
const FooterLink = ({ href, newTab, children }) => {
  if (href.startsWith('/') && !href.endsWith('.html')) return <Link to={href}>{children}</Link>
  return <a href={href} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
}

// Libellés dans footer.columns et footer.links ; `label` seul = texte non traduit (marque, adresse).
const columns = [
  {
    id: 'product',
    l: [
      { id: 'coach', href: '#coach' },
      { id: 'player', href: '#player' },
      { id: 'family', href: '#family' },
      { id: 'club', href: '#club' },
      { id: 'faq', href: `#${ANCHORS.faq}` },
      { id: 'pro', href: proUrl() },
    ],
  },
  {
    id: 'contact',
    l: [
      { id: 'signup', href: clubSignupUrl() },
      { id: 'app', href: appUrl() },
      { id: 'demo', href: `#${ANCHORS.join}` },
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
  {
    id: 'follow',
    l: [
      { label: 'Instagram', href: 'https://instagram.com/sweylapp', newTab: true },
      { label: 'TikTok', href: 'https://tiktok.com/@sweylapp', newTab: true },
    ],
  },
]

/**
 * Le pied de page : la marque, l'app sur les stores, les liens, et le nom SWEYL en très grand
 * qui ferme la page, comme le bas d'un maillot.
 */
export default function Footer() {
  const { t } = useTranslation(['home', 'common'])
  const linkLabel = li => li.label ?? t(`footer.links.${li.id}`)

  return (
    <footer id={ANCHORS.footer} className="h-footer h-force-dark">
      <div className="h-wrap">
        <div className="h-footer-grid">
          <div className="h-footer-brand">
            <img src={logoSvg} alt="SWEYL" />
            <p>{t('footer.tagline')}</p>
            <p className="mono h-footer-col-title">{t('footer.columns.app')}</p>
            <StoreBadges size="sm" />
          </div>
          {columns.map(c => (
            <div key={c.id} className="h-footer-col">
              <p className="mono h-footer-col-title">{t(`footer.columns.${c.id}`)}</p>
              {c.l.map(li => <FooterLink key={li.href} href={li.href} newTab={li.newTab}>{linkLabel(li)}</FooterLink>)}
            </div>
          ))}
        </div>

        <p className="h-footer-word" aria-hidden="true">SWEYL</p>

        <div className="h-footer-bottom mono">
          <span>© 2026 SWEYL</span>
          {PUBLISHED_LEGAL_DOCUMENTS.map(document => (
            <Link key={document.id} to={document.route}>{t(`common:legal.documents.${document.id}`)}</Link>
          ))}
          <span>{t('common:madeIn')}</span>
          <span>{t('footer.signature')}</span>
        </div>
      </div>
    </footer>
  )
}
