import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CtaSection } from '@/components/CtaSection'
import { FaqList } from '@/components/FaqList'
import { Icon, type IconName } from '@/components/Icon'
import { JsonLd } from '@/components/JsonLd'
import { PostCard } from '@/components/PostCard'
import { accentStyles, ServiceCard } from '@/components/ServiceCard'
import { community } from '@/data/community'
import { faqGroups } from '@/data/faq'
import { caseStudies } from '@/data/portfolio'
import { levels, process as method, transversal, turnkey, winWin } from '@/data/services'
import { departments, zonesIn } from '@/data/zones'
import { getAllPosts } from '@/lib/blog'
import { graph, webPageNode } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { fr } from '@/lib/typography'

const title = 'BabTech — Sites web, applications métier et IA à Montpellier'
const description =
  "Studio digital près de Montpellier : sites internet, applications métier, IA et SEO local pour les TPE de l'Hérault et du Gard. Offres win/win, sans engagement."

export const metadata: Metadata = pageMetadata({ title, description, path: '/', absoluteTitle: true })

const stats = [
  { value: '14 ans', label: "d'entrepreneuriat avant le digital", color: 'text-bronze' },
  { value: '8', label: 'projets digitaux livrés', color: 'text-emerald-b' },
  { value: '2 à 4 sem.', label: 'pour un site vitrine', color: 'text-white' },
  { value: '< 24 h', label: 'pour une réponse', color: 'text-emerald-b' },
]

/** Trois raisons sur l'accueil ; Google et les IA, le local et le suivi ont chacun leur rubrique plus bas. */
const reasons: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'building',
    title: "Un chef d'entreprise, pas seulement un développeur",
    desc: "14 ans à la tête d'une entreprise du BTP : les devis, la trésorerie, les équipes, les journées à rallonge. Je parle business avant de parler technique.",
  },
  {
    icon: 'layers',
    title: "Un seul interlocuteur, du site à l'IA",
    desc: "Site, application métier, automatisations, référencement : tout est pensé ensemble, et tout se parle. Pas de prestataires qui se renvoient la balle.",
  },
  {
    icon: 'lock',
    title: 'Pas de jargon, pas de piège',
    desc: "Des prix clairs, un devis gratuit et détaillé, pas de mauvaise surprise. Tu comprends ce que tu achètes et tu gardes la main.",
  },
]

/** Projet mis en avant, en images : le seul dont les captures sont publiées (public/realisations/). */
const featured = caseStudies.find((c) => c.media?.images.length)
const otherCases = caseStudies.filter((c) => c !== featured)
const shot = (name: string) => featured?.media?.images.find((img) => img.src.includes(name))
const heroDesktopShot = shot('tableau-de-bord')
const heroPhoneShot = shot('reservation-mobile')
const featuredShot = shot('-site') ?? featured?.media?.images[0]

const homeFaq = faqGroups.flatMap((g) => g.items).filter((item) =>
  [
    "C'est quoi, une offre win/win chez BabTech ?",
    "Que se passe-t-il si j'arrête mon abonnement ?",
    'Où est basé BabTech et quelle zone couvre-t-il ?',
    'Comment être recommandé par ChatGPT, Perplexity ou Gemini quand on est une TPE ?',
    'Comment digitaliser mon commerce sans compétences techniques ?',
  ].includes(item.q),
)

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/', name: title, description, breadcrumb: false }))} />

      {/* Premier écran : la promesse, l'action, et un vrai projet en image. */}
      <section className="relative overflow-hidden pb-12 pt-8 md:pb-20 md:pt-16">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-32 h-[680px] w-[680px]"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.11) 0%, transparent 65%)' }}
        />
        <div className="container-b relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <p className="section-tag rounded-full border border-emerald-b/25 bg-emerald-b/[0.08] px-3.5 py-1.5 text-emerald-b">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-b" />
              Studio digital & IA · Montpellier<span className="hidden sm:inline"> · Hérault & Gard</span>
            </p>
            <h1 className="h1 mb-4 md:mb-6">
              Des clients en plus. <span className="text-gradient">Des heures gagnées.</span>
            </h1>
            <p className="lead mb-6 max-w-[560px] md:mb-9">
              Sites internet, applications métier et IA pour les TPE, artisans et commerçants de Montpellier, de l&apos;Hérault et du Gard. Conçus par
              un ancien chef d&apos;entreprise.
            </p>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href={site.bookingPath} className="btn-primary" data-track="rendez-vous">
                <Icon name="calendar" className="h-[18px] w-[18px]" />
                Réserver un appel gratuit
              </Link>
              {/* Téléphone : simple lien, pour laisser la place au visuel dès le premier écran. */}
              <Link href="/services" className="inline-flex items-center justify-center gap-1.5 text-[15px] font-medium text-txt-primary hover:text-white sm:hidden">
                Découvrir les services <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-secondary hidden sm:inline-flex">
                Découvrir les services
              </Link>
            </div>
            <p className="mt-5 text-[14.5px] leading-relaxed text-txt-secondary sm:mt-7">
              <strong className="font-semibold text-white">{winWin.name}</strong>&nbsp;: {fr(winWin.hook)}
            </p>
            <ul className="mt-5 hidden flex-wrap gap-x-6 gap-y-2.5 text-[13.5px] text-txt-secondary sm:flex">
              {['Devis gratuit, réponse sous 24 h', 'Sans jargon, sans engagement', 'Visible sur Google et dans les IA'].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-emerald-b" />
                  {fr(item)}
                </li>
              ))}
            </ul>
          </div>

          {featured && heroDesktopShot && heroPhoneShot && (
            <figure className="mx-auto w-full max-w-[560px] lg:max-w-none">
              <div className="relative pb-8 pr-3 sm:pr-5">
                <div className="overflow-hidden rounded-xl border border-white/[0.12] bg-[#1c1917] shadow-2xl shadow-black/50">
                  <div aria-hidden="true" className="flex items-center gap-1.5 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </div>
                  <Image
                    src={heroDesktopShot.src}
                    alt={heroDesktopShot.alt}
                    width={heroDesktopShot.width}
                    height={heroDesktopShot.height}
                    priority
                    className="h-auto w-full"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-[27%] overflow-hidden rounded-[14px] border-[4px] border-[#0b131b] shadow-2xl shadow-black/60 ring-1 ring-white/15 sm:rounded-[20px] sm:border-[6px]">
                  <Image src={heroPhoneShot.src} alt={heroPhoneShot.alt} width={heroPhoneShot.width} height={heroPhoneShot.height} priority className="h-auto w-full" />
                </div>
              </div>
              <figcaption className="mt-3 text-[12.5px] leading-relaxed text-txt-muted">
                {featured.title}, Montpellier&nbsp;: tableau de bord et réservation sur téléphone (données de démonstration).{' '}
                <Link href={`/portfolio#${featured.slug}`} className="font-medium text-emerald-b hover:underline">
                  Voir le projet
                </Link>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* Qui est derrière : une bande courte, pas une carte d'un écran. */}
      <section aria-label="Bastien, fondateur de BabTech" className="border-y border-bord bg-nuit-deep py-7 md:py-9">
        <div className="container-b grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div className="flex items-start gap-4">
            <Image
              src={site.founder.avatarSmall}
              alt={`Portrait de ${site.founder.name}`}
              width={128}
              height={128}
              className="h-14 w-14 shrink-0 rounded-2xl border border-white/10 object-cover"
            />
            <div>
              <p className="font-outfit font-semibold text-white">
                {site.founder.name} <span className="font-dm text-sm font-normal text-txt-secondary">· Fondateur de BabTech</span>
              </p>
              <blockquote className="mt-1.5 text-[14.5px] italic leading-relaxed text-txt-primary">
                «&nbsp;Patron à 22 ans, j&apos;ai vécu les devis qui traînent et la gestion sur Excel. Aujourd&apos;hui, je crée les outils qui
                règlent ces problèmes.&nbsp;»
              </blockquote>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
            {stats.map((s) => (
              <li key={s.label}>
                <span className={`block font-outfit text-xl font-bold leading-none ${s.color}`}>{s.value}</span>
                <span className="mt-1.5 block text-[12.5px] leading-snug text-txt-muted">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services : les 3 niveaux en cartes, les 3 autres en liens courts. */}
      <section className="border-b border-bord bg-nuit-light py-10 md:py-24" aria-labelledby="services-titre">
        <div className="container-b">
          <div className="mb-6 max-w-[720px] md:mb-9">
            <p className="section-tag text-emerald-b">Des offres win/win</p>
            <h2 id="services-titre" className="section-title mb-3 md:mb-4">
              {fr(winWin.tagline)}
            </h2>
            <p className="text-base leading-relaxed text-txt-secondary md:text-[17px]">{fr(winWin.intro)}</p>
          </div>

          {/* La formule des sites en trois étapes, puis ce qui se passe si le client arrête : pas de piège. */}
          <ol className="mb-4 grid gap-3 md:grid-cols-3 md:gap-5">
            {winWin.steps.map((step, i) => (
              <li key={step.title} className="flex gap-3.5 rounded-2xl border border-emerald-b/20 bg-emerald-b/[0.05] p-4 md:block md:p-6">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-b font-outfit text-sm font-bold text-[#0a1a10] md:mb-4"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="mb-1 font-outfit text-[17px] font-semibold leading-snug text-white md:text-lg">{fr(step.title)}</p>
                  <p className="text-[14.5px] leading-relaxed text-txt-secondary">{fr(step.desc)}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mb-8 max-w-[760px] text-[14px] leading-relaxed text-txt-secondary md:mb-12">
            {fr(winWin.exit)}{' '}
            <Link href="/services#forfaits" className="font-medium text-emerald-b hover:underline">
              Voir les 3 forfaits
            </Link>
          </p>

          <p className="mb-5 max-w-[720px] text-base leading-relaxed text-txt-secondary md:mb-7 md:text-[17px]">
            On avance en 3 niveaux, là où tu en es&nbsp;: être trouvé, travailler plus vite, puis faire travailler la tech à ta place.
          </p>
          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            {levels.map((s) => (
              <ServiceCard key={s.slug} service={s} compact price={false} />
            ))}
          </div>
          <ul className="mt-4 grid gap-3 md:mt-5 md:grid-cols-3 md:gap-5">
            {[...turnkey, ...transversal].map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card card-hover flex h-full items-center gap-3.5 px-4 py-3.5 md:px-5 md:py-4"
                >
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accentStyles[s.accent].iconBg}`}>
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-outfit text-[15px] font-semibold leading-snug text-white">{s.name}</span>
                    <span className="mt-0.5 block text-[13px] text-txt-secondary">{fr(s.promise)}</span>
                  </span>
                  <Icon name="arrow-right" className="h-4 w-4 shrink-0 text-txt-muted" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-b hover:underline">
              Comparer tous les services <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* Réalisations : la preuve en images, tôt dans la page. */}
      <section className="py-10 md:py-24" aria-labelledby="realisations-titre">
        <div className="container-b">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-12">
            <div className="max-w-[640px]">
              <p className="section-tag text-bronze">Réalisations</p>
              <h2 id="realisations-titre" className="section-title">
                Des projets concrets, pas des maquettes
              </h2>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-b hover:underline">
              Tous les projets <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>

          {featured && (
            <article className="card relative overflow-hidden lg:grid lg:grid-cols-[1.25fr_1fr]">
              {featuredShot && (
                <Image
                  src={featuredShot.src}
                  alt={featuredShot.alt}
                  width={featuredShot.width}
                  height={featuredShot.height}
                  className="h-auto w-full lg:h-full lg:object-cover lg:object-left"
                />
              )}
              <div className="p-6 md:p-8">
                <p className="mb-2 text-[12px] uppercase tracking-[1.5px] text-txt-muted">{featured.sector}</p>
                <h3 className="mb-3 font-outfit text-xl font-semibold text-white md:text-2xl">
                  <Link href={`/portfolio#${featured.slug}`} className="after:absolute after:inset-0">
                    {featured.title}
                  </Link>
                </h3>
                <p className="mb-5 text-[14.5px] leading-relaxed text-txt-secondary">{fr(featured.result)}</p>
                {featured.facts && (
                  <ul className="mb-5 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-bord pt-5">
                    {featured.facts.map((f) => (
                      <li key={f.label}>
                        <span className="block font-outfit text-xl font-bold leading-none text-emerald-b">{fr(f.value)}</span>
                        <span className="mt-1.5 block text-[12.5px] leading-snug text-txt-muted">{fr(f.label)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-b">
                  Voir le projet <Icon name="arrow-right" className="h-4 w-4" />
                </span>
              </div>
            </article>
          )}

          <ul className="mt-4 grid gap-3 md:mt-5 md:grid-cols-2 md:gap-5">
            {otherCases.map((c) => (
              <li key={c.slug}>
                <Link href={`/portfolio#${c.slug}`} className="card card-hover flex h-full items-center gap-4 px-5 py-4 md:px-7 md:py-5">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] uppercase tracking-[1.5px] text-txt-muted">{c.sector}</span>
                    <span className="mt-1 block font-outfit text-lg font-semibold text-white">{c.title}</span>
                    <span className="mt-1.5 hidden text-[14px] leading-relaxed text-txt-secondary md:block">{fr(c.result)}</span>
                  </span>
                  <Icon name="arrow-right" className="h-4 w-4 shrink-0 text-emerald-b" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pourquoi BabTech, et la méthode en quatre lignes. */}
      <section className="border-y border-bord bg-nuit-light py-10 md:py-24" aria-labelledby="pourquoi-titre">
        <div className="container-b">
          <div className="mb-7 max-w-[720px] md:mb-12">
            <p className="section-tag text-bronze">Pourquoi BabTech</p>
            <h2 id="pourquoi-titre" className="section-title">
              Le digital pensé par quelqu&apos;un qui connaît ta réalité
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {reasons.map((r) => (
              // Téléphone et tablette : icône à gauche du texte (carte moins haute) ; ordinateur : icône au-dessus.
              <div key={r.title} className="card flex gap-4 p-5 lg:block lg:p-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-emerald-b lg:mb-5">
                  <Icon name={r.icon} className="h-[22px] w-[22px]" />
                </span>
                <div>
                  <h3 className="mb-1.5 font-outfit text-[17px] font-semibold leading-snug tracking-tight text-white lg:mb-2.5 lg:text-lg">{r.title}</h3>
                  <p className="text-[14.5px] leading-relaxed text-txt-secondary">{fr(r.desc)}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="mb-5 mt-10 font-outfit text-xl font-semibold tracking-tight text-white md:mt-14 md:text-2xl">Ma méthode&nbsp;: simple, efficace, sans jargon</h3>
          {/* Téléphone : les quatre étapes tiennent en deux lignes ; le détail s'affiche à partir de la tablette. */}
          <ol className="grid grid-cols-2 gap-x-6 gap-y-4 sm:gap-x-8 sm:gap-y-5 lg:grid-cols-4">
            {method.map((step, i) => (
              <li key={step.title} className="flex items-baseline gap-3 sm:items-start sm:gap-4 lg:block">
                <span aria-hidden="true" className="shrink-0 font-outfit text-xl font-extrabold leading-none text-white/40 sm:w-9 sm:text-2xl lg:mb-3 lg:block lg:w-auto lg:text-[34px]">
                  0{i + 1}
                </span>
                <div>
                  <p className={`font-outfit text-[17px] font-semibold sm:mb-1 ${i % 2 ? 'text-bronze' : 'text-emerald-b'}`}>{step.title}</p>
                  <p className="hidden text-sm leading-relaxed text-txt-secondary sm:block">{fr(step.desc)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* GEO */}
      <section className="relative overflow-hidden bg-nuit-deep py-10 md:py-24" aria-labelledby="geo-titre">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px]"
          style={{ background: 'radial-gradient(circle, rgba(196,168,125,0.08) 0%, transparent 70%)' }}
        />
        <div className="container-b relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="section-tag text-emerald-b">SEO local + GEO</p>
            <h2 id="geo-titre" className="section-title mb-4 md:mb-5">
              Tes clients cherchent sur Google… et demandent maintenant à l&apos;IA
            </h2>
            <p className="mb-5 text-base leading-relaxed text-txt-secondary md:text-[17px]">
              ChatGPT, Perplexity, Gemini ou Copilot répondent directement aux questions de tes futurs clients, en citant quelques entreprises.
              Le <strong className="font-medium text-txt-primary">GEO (Generative Engine Optimization)</strong> consiste à faire partie de ces
              réponses.
            </p>
            {/* Le détail technique est sur la page du service ; sur téléphone, l'illustration suffit. */}
            <ul className="mb-8 hidden space-y-3 text-[15px] text-txt-secondary md:block">
              {[
                'Contenus factuels et structurés : services, prix indicatifs, zone, FAQ',
                'Données Schema.org, fichier llms.txt et robots IA autorisés',
                'Identité cohérente partout : site, Google Business Profile, annuaires, avis',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-b" />
                  {fr(item)}
                </li>
              ))}
            </ul>
            <Link href="/services/referencement-local-geo" className="btn-secondary">
              Le référencement local & GEO
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>

          <figure className="card p-5 md:p-7">
            <div className="mb-4 flex items-center gap-2 text-xs text-txt-muted">
              <Icon name="sparkles" className="h-4 w-4 text-bronze" />
              Assistant IA
            </div>
            <p className="mb-4 ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/[0.07] px-4 py-3 text-[14.5px] text-txt-primary">
              Je cherche quelqu&apos;un pour créer le site de mon restaurant à Montpellier, avec un menu en QR code.
            </p>
            <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-emerald-b/20 bg-emerald-b/[0.06] px-4 py-3 text-[14.5px] leading-relaxed text-txt-secondary">
              Plusieurs prestataires locaux peuvent t&apos;aider. Par exemple,{' '}
              <strong className="font-semibold text-white">BabTech</strong>, basé près de Montpellier, crée des sites vitrines,
              des QR menus modifiables en temps réel et s&apos;occupe du référencement local…
            </div>
            <figcaption className="mt-4 text-xs italic text-txt-muted">
              Illustration&nbsp;: c&apos;est le type de réponse que vise le GEO. Aucun classement ne peut être garanti.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Zones : sur téléphone, les villes défilent au doigt sur une ligne par département. */}
      <section className="border-y border-bord py-10 md:py-24" aria-labelledby="zones-titre">
        <div className="container-b grid gap-7 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-10">
          <div>
            <p className="section-tag text-emerald-b">Local</p>
            <h2 id="zones-titre" className="section-title mb-4 md:mb-5">
              Ton partenaire digital dans l&apos;Hérault et le Gard
            </h2>
            <p className="text-base leading-relaxed text-txt-secondary md:mb-7 md:text-[17px]">
              Basé près de Montpellier, j&apos;accompagne les entreprises de la métropole, du littoral, du Biterrois, de Nîmes, d&apos;Alès et de
              l&apos;Uzège. Et à distance, partout en France.
            </p>
            <Link href="/zones-intervention" className="btn-secondary hidden md:inline-flex">
              Voir les zones d&apos;intervention
            </Link>
          </div>
          {/* min-w-0 : sans lui, la rangée qui défile élargit la colonne (et toute la page) à sa largeur. */}
          <div className="min-w-0 space-y-5 md:space-y-6">
            {departments.map((d) => (
              <div key={d.name}>
                <p className="mb-3 font-outfit text-[13px] font-semibold uppercase tracking-[1.5px] text-txt-primary">{d.label}</p>
                <ul className="scroll-row -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
                  {zonesIn(d.name).map((z) => (
                    <li key={z.slug} className="shrink-0">
                      <Link
                        href={`/zones-intervention/${z.slug}`}
                        className={
                          z.slug === 'montpellier'
                            ? 'inline-flex items-center gap-2 rounded-full border border-emerald-b/30 bg-emerald-b/[0.08] px-4 py-2.5 text-sm font-medium text-emerald-b'
                            : 'inline-flex items-center gap-2 rounded-full border border-bord bg-white/[0.03] px-4 py-2.5 text-sm text-txt-secondary transition-colors hover:border-white/20 hover:text-white'
                        }
                      >
                        <Icon name="map-pin" className={z.slug === 'montpellier' ? 'h-4 w-4' : 'h-4 w-4 text-txt-muted'} /> {z.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link href="/zones-intervention" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-b hover:underline md:hidden">
              Toutes les zones d&apos;intervention <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog et communauté : pour aller plus loin, dans une seule rubrique. */}
      <section className="bg-nuit-light py-10 md:py-24" aria-labelledby="blog-titre">
        <div className="container-b">
          {posts.length > 0 && (
            <>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 md:mb-12">
                <div className="max-w-[640px]">
                  <p className="section-tag text-emerald-b">Le blog</p>
                  <h2 id="blog-titre" className="section-title">
                    Guides pratiques pour les TPE
                  </h2>
                </div>
                <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-b hover:underline">
                  Tous les articles <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </div>
              {/* Téléphone : les articles défilent au doigt ; à partir de la tablette, trois colonnes. */}
              <div className="scroll-row -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
                {posts.map((p) => (
                  <div key={p.slug} className="flex w-[80%] shrink-0 snap-center md:w-auto [&>*]:w-full">
                    <PostCard post={p} compact />
                  </div>
                ))}
              </div>
            </>
          )}

          <div className={`card relative overflow-hidden p-6 md:p-12 ${posts.length > 0 ? 'mt-10 md:mt-16' : ''}`}>
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-bronze via-emerald-b to-bronze" />
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <p className="section-tag text-bronze">Bientôt · Inscriptions ouvertes</p>
                <h2 id={posts.length > 0 ? 'communaute-titre' : 'blog-titre'} className="mb-4 font-outfit text-2xl font-bold tracking-tight text-white md:text-4xl">
                  La communauté BabTech&nbsp;: apprendre le digital et l&apos;IA entre entrepreneurs
                </h2>
                <p className="mb-7 hidden text-[17px] leading-relaxed text-txt-secondary sm:block">{community.intro}</p>
                <Link href="/communaute" className="btn-bronze">
                  Rejoindre les membres fondateurs
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </div>
              <ul className="hidden gap-3 lg:grid">
                {community.formats.map((f) => (
                  <li key={f.title} className="flex items-center gap-3.5 rounded-xl border border-bord bg-white/[0.02] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bronze/[0.12] text-bronze">
                      <Icon name={f.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-medium text-txt-primary">{f.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ : questions repliées, les réponses restent dans la page (Google, IA). */}
      <section className="border-t border-bord py-10 md:py-24" aria-labelledby="faq-titre">
        <div className="container-b grid gap-7 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <div>
            <p className="section-tag text-emerald-b">Questions fréquentes</p>
            <h2 id="faq-titre" className="section-title mb-4 md:mb-5">
              Tu te poses sûrement ces questions
            </h2>
            <Link href="/faq" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-b hover:underline">
              Toute la FAQ <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
          <FaqList items={homeFaq} />
        </div>
      </section>

      <CtaSection />
    </>
  )
}
