// Informational draft based on verified brand/contact facts.
// This page is intentionally NOT marked legally complete until the actual seller
// and publication director are identified and the applicable jurisdiction verified.
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { buildMetadata } from '@/lib/seo'
import type { Locale } from '@/types/locale'

type Props = {
  params: Promise<{ locale: string }>
}

const PHONE = '+33 7 61 50 69 10'
const WHATSAPP = 'https://wa.me/33761506910'
const INSTAGRAM = 'https://www.instagram.com/pureva__cosmetics/'
const WEBSITE = 'https://pureva-cosmetics.fr'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const l = locale as Locale
  return {
    ...buildMetadata({
      locale: l,
      title: l === 'fr' ? 'Mentions légales | Pureva Cosmetics' : 'Legal notice | Pureva Cosmetics',
      description: l === 'fr'
        ? 'Informations publiques relatives au site Pureva Cosmetics.'
        : 'Public information about the Pureva Cosmetics website.',
      path: '/legal-notice',
    }),
    // Do not index a legal notice that lacks the seller's legally required identity.
    robots: { index: false, follow: false },
  }
}

export default async function LegalNoticePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const fr = locale === 'fr'

  return (
    <div className="section-padding">
      <div className="container-pureva max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-green-900 mb-8">
          {fr ? 'Mentions légales' : 'Legal notice'}
        </h1>
        <div className="mb-8 rounded-xl bg-cream p-5 text-sm text-green-900">
          {fr
            ? "Pureva Cosmetics est actuellement un nom commercial utilisé pour présenter le projet. Aucune société n'a encore été constituée sous ce nom. Ces informations ne constituent pas, à elles seules, des mentions légales complètes pour une activité de vente professionnelle."
            : 'Pureva Cosmetics is currently a trade name used to present the project. No company has yet been incorporated under this name. This information does not, by itself, constitute a complete legal notice for professional online sales.'}
        </div>

        <section className="mb-7">
          <h2 className="text-lg font-semibold text-green-900 mb-2">
            {fr ? 'Site et nom commercial' : 'Website and trade name'}
          </h2>
          <p className="text-sm text-green-800/80">Pureva Cosmetics</p>
          <a className="text-sm underline text-green-800" href={WEBSITE}>{WEBSITE}</a>
        </section>

        <section className="mb-7">
          <h2 className="text-lg font-semibold text-green-900 mb-2">
            {fr ? 'Contacter Pureva Cosmetics' : 'Contact Pureva Cosmetics'}
          </h2>
          <p className="text-sm text-green-800/80">{fr ? 'Téléphone : ' : 'Telephone: '}<a className="underline" href="tel:+33761506910">{PHONE}</a></p>
          <p className="text-sm text-green-800/80">
            WhatsApp : <a className="underline" href={WHATSAPP} target="_blank" rel="noopener noreferrer">{PHONE}</a>
          </p>
          <p className="text-sm text-green-800/80">
            Instagram : <a className="underline" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@pureva__cosmetics</a>
          </p>
        </section>

        <section className="mb-7">
          <h2 className="text-lg font-semibold text-green-900 mb-2">
            {fr ? 'Hébergement technique' : 'Technical hosting'}
          </h2>
          <p className="text-sm text-green-800/80">
            Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States.
          </p>
          <a className="text-sm underline text-green-800" href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>
        </section>

        <section className="mb-7">
          <h2 className="text-lg font-semibold text-green-900 mb-2">
            {fr ? 'Identité du responsable' : 'Responsible publisher'}
          </h2>
          <p className="text-sm text-green-800/80">
            {fr
              ? "Personne indiquée comme exploitante de Pureva Cosmetics : Hasna Elouri. Son statut professionnel, son adresse de contact légalement requise et l'identité du directeur ou de la directrice de publication restent à confirmer avant l'exploitation commerciale du site. Aucun numéro d'immatriculation n'est déclaré ici."
              : "Person identified as the operator of Pureva Cosmetics: Hasna Elouri. Her business status, legally required contact address and the identity of the publication director remain to be confirmed before commercial operation. No business registration number is declared here."}
          </p>
        </section>

        <section className="mb-7">
          <h2 className="text-lg font-semibold text-green-900 mb-2">
            {fr ? 'Données personnelles' : 'Personal data'}
          </h2>
          <p className="text-sm text-green-800/80">
            {fr
              ? 'Pour connaître les informations relatives aux données personnelles, consultez la politique de confidentialité du site.'
              : 'For information on personal data, please consult the website privacy policy.'}
          </p>
          <a className="text-sm underline text-green-800" href={fr ? '/fr/privacy' : '/en/privacy'}>
            {fr ? 'Politique de confidentialité' : 'Privacy policy'}
          </a>
        </section>
      </div>
    </div>
  )
}
