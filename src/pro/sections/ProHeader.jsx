import React from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../contexts/theme'
import { IconSun, IconMoon, IconArrow } from '../../components/Icons'
import SweylProMark from '../../components/SweylProMark'
import SiteSwitch from '../../components/SiteSwitch'
import { mainSiteUrl } from '../../lib/siteUrls'
import LanguageSwitch from '../../components/LanguageSwitch'
import { DEMO_ANCHOR } from '../copy'
import { ANALYTICS_ATTR } from '../../lib/analytics'

// Le logo du site, puis la marque Pro dans son cadre.
export function ProBrand() {
  const { theme } = useTheme()
  return (
    <span className="pro-brand">
      <img src="/assets/LogoSweyl.svg" alt="" className={`pro-logo${theme === 'dark' ? ' pro-logo--white' : ''}`} />
      <SweylProMark />
    </span>
  )
}

// Le logo remonte en haut de la page Pro : un logo qui quitte la page perd le lead.
// Symétrique de sweyl.com (refonte du 17/12/2026) : transparent sur la photo du hero, un fond dès
// qu'on défile ; à droite, le passage vers l'autre site, « SWEYL CLUB », puis « Réserver une démo »
// sur ordinateur. Sur téléphone, le bouton reste dans la barre du bas.
export default function ProHeader() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useTranslation(['pro', 'common'])
  const [scrolled, setScrolled] = React.useState(false)
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`pro-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="pro-header-row">
        <a href="#top" aria-label="Sweyl Pro" className="pro-header-brand"><ProBrand /></a>
        <span className="pro-header-sp" />
        <LanguageSwitch />
        <button type="button" className="pro-theme" onClick={toggleTheme}>
          {theme === 'dark' ? <IconSun size={14} /> : <IconMoon size={14} />}
          <span className="pro-theme-label">{t(theme === 'dark' ? 'common:theme.light' : 'common:theme.dark')}</span>
        </button>
        <SiteSwitch href={mainSiteUrl()} suffix="CLUB" label={t('header.back')} />
        <a className="btn-primary pro-header-cta" href={`#${DEMO_ANCHOR}`} data-attr={ANALYTICS_ATTR.demoHeader}>{t('hero.cta')}<IconArrow size={14} /></a>
      </div>
    </header>
  )
}
