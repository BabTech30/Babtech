import Link from 'next/link'
import { plans, winWin } from '@/data/services'
import { site } from '@/lib/site'
import { fr } from '@/lib/typography'
import { Icon } from './Icon'

/**
 * Les trois forfaits mensuels des sites (site vitrine, site de réservation), sans engagement.
 * Source unique : `plans` et `winWin` dans `src/data/services.ts`.
 */
export function Plans({ id = 'forfaits', headingLevel = 'h2' }: { id?: string; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  const PlanName = headingLevel === 'h2' ? 'h3' : 'h4'
  return (
    <div>
      <div className="mb-8 max-w-[720px] md:mb-10">
        <p className="section-tag text-emerald-b">Après la mise en ligne</p>
        <Heading id={id} className="section-title mb-4">
          Un abonnement sans engagement, selon ce dont tu as besoin
        </Heading>
        <p className="text-base leading-relaxed text-txt-secondary md:text-[17px]">
          Ton site est hébergé, suivi et mis à jour. Tu choisis ton forfait, tu peux en changer, et tu arrêtes quand tu veux.
        </p>
      </div>

      <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
        {plans.map((plan) => (
          <li
            key={plan.name}
            className={`card relative flex flex-col overflow-hidden p-6 md:p-7 ${plan.badge ? 'border-emerald-b/40 bg-emerald-b/[0.05]' : ''}`}
          >
            {plan.badge && (
              <span className="chip mb-4 self-start border-emerald-b/30 bg-emerald-b/[0.12] text-emerald-b">{plan.badge}</span>
            )}
            <PlanName className="font-outfit text-xl font-semibold text-white">{plan.name}</PlanName>
            <p className="mt-2">
              <span className="font-outfit text-[34px] font-bold leading-none text-white">{fr(`${plan.price} €`)}</span>
              <span className="text-sm text-txt-secondary"> par mois</span>
            </p>
            <p className="mb-5 mt-3 text-[14.5px] font-medium text-emerald-b">{fr(plan.pitch)}</p>
            <ul className="flex-1 space-y-2.5 border-t border-bord pt-5 text-[14.5px] leading-relaxed text-txt-secondary">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-emerald-b" />
                  {fr(feature)}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <p className="mt-6 max-w-[760px] text-[14.5px] leading-relaxed text-txt-secondary">
        {fr(winWin.exit)} Le prix de création du site se règle à part, sur devis, après des maquettes à 99&nbsp;€ déduits si on lance.
      </p>
      <p className="mt-5">
        <Link href={site.bookingPath} className="btn-primary" data-track="rendez-vous">
          <Icon name="calendar" className="h-[18px] w-[18px]" />
          Réserver un appel gratuit
        </Link>
      </p>
    </div>
  )
}
