import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { useReveal } from '../hooks/useReveal'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Statement from './sections/Statement'
import Problem from './sections/Problem'
import Pillars from './sections/Pillars'
import HowItWorks from './sections/HowItWorks'
import Proof from './sections/Proof'
import AppBand from './sections/AppBand'
import ProTeaser from './sections/ProTeaser'
import Story from './sections/Story'
import FAQ from './sections/FAQ'
import Join from './sections/Join'
import Footer from './sections/Footer'
import ExitIntent from './sections/ExitIntent'
import StickyCta from '../components/StickyCta'
import { clubSignupUrl } from '../lib/siteUrls'
import './home.css'

/**
 * sweyl.com, refondu le 17/12/2026 sur le modèle des grands sites du sport : des photos de salle
 * pour que chacun se reconnaisse, de vraies captures, de grands titres qui montent au défilement.
 * L'ordre suit le parcours de la page : accrocher (hero, manifeste), faire dire « c'est mon
 * problème », montrer chaque public, rassurer (3 gestes, preuve, récit, FAQ), convertir.
 */
export default function HomePage() {
  const { t } = useTranslation()
  useDocumentMeta('home')
  useReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Statement />
        <Problem />
        <Pillars />
        <HowItWorks />
        <Proof />
        <AppBand />
        <Story />
        <ProTeaser />
        <FAQ />
        <Join />
      </main>
      <Footer />
      <StickyCta href={clubSignupUrl()} label={t('cta.label')} micro={t('cta.micro')} microShort={t('cta.microShort')} />
      <ExitIntent />
    </>
  )
}
