import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PricingItem from "@/components/ui/PricingItem";
import Button from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Épilations | Rituel Beauté",
  description:
    "Découvrez nos épilations à la cire : visage, corps, maillot. Des techniques douces pour une peau lisse et douce.",
};

const epilationsVisage = [
  {
    name: "Sourcils",
    description: "Restructuration et épilation soignée",
    price: "12€",
    duration: "15 min",
  },
  {
    name: "Lèvre supérieure",
    description: "Épilation douce du duvet",
    price: "8€",
    duration: "10 min",
  },
  {
    name: "Menton",
    description: "Épilation précise de la zone menton",
    price: "10€",
    duration: "10 min",
  },
  {
    name: "Visage complet",
    description: "Sourcils, lèvre, menton, joues",
    price: "28€",
    duration: "30 min",
  },
];

const epilationsCorps = [
  {
    name: "Aisselles",
    description: "Épilation à la cire tiède",
    price: "15€",
    duration: "15 min",
  },
  {
    name: "Demi-bras",
    description: "Avant-bras uniquement",
    price: "15€",
    duration: "20 min",
  },
  {
    name: "Bras complets",
    description: "Épilation des bras entiers",
    price: "20€",
    duration: "25 min",
  },
  {
    name: "Demi-jambes",
    description: "Du genou à la cheville",
    price: "22€",
    duration: "25 min",
  },
  {
    name: "Cuisses",
    description: "Du genou à l'aine",
    price: "25€",
    duration: "30 min",
  },
  {
    name: "Jambes complètes",
    description: "Épilation intégrale des jambes",
    price: "35€",
    duration: "40 min",
  },
];

const epilationsMaillot = [
  {
    name: "Maillot simple",
    description: "Épilation classique du maillot",
    price: "18€",
    duration: "15 min",
  },
  {
    name: "Maillot brésilien",
    description: "Épilation échancré, bikini",
    price: "28€",
    duration: "25 min",
  },
  {
    name: "Maillot intégral",
    description: "Épilation complète",
    price: "38€",
    duration: "30 min",
  },
];

export default function EpilationsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-charcoal-dark/50" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-script text-gold text-3xl md:text-4xl block mb-2">
            Douceur & Précision
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Épilations
          </h1>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-taupe-light/30">
        <div className="container-custom px-4 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-charcoal-light hover:text-gold transition-colors">
              Accueil
            </Link>
            <span className="text-charcoal-light">/</span>
            <Link href="/prestations" className="text-charcoal-light hover:text-gold transition-colors">
              Prestations
            </Link>
            <span className="text-charcoal-light">/</span>
            <span className="text-charcoal">Épilations</span>
          </nav>
        </div>
      </div>

      {/* Introduction */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle
              subtitle="Une peau douce"
              title="Épilation à la cire"
              centered={false}
            />
            <div className="space-y-4 text-charcoal-light leading-relaxed">
              <p>
                Nous utilisons des cires de haute qualité, adaptées à chaque zone
                et à chaque type de peau. Notre technique douce garantit un
                résultat impeccable et un confort optimal.
              </p>
              <p>
                Que ce soit pour le visage, le corps ou le maillot, nos
                épilations vous assurent une peau lisse et douce pour plusieurs
                semaines.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800"
              alt="Épilation"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Épilations Visage */}
      <Section background="cream">
        <SectionTitle
          subtitle="Zone visage"
          title="Épilations Visage"
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
            {epilationsVisage.map((item, index) => (
              <PricingItem key={index} {...item} />
            ))}
          </div>
        </div>
      </Section>

      {/* Épilations Corps */}
      <Section background="white">
        <SectionTitle
          subtitle="Zone corps"
          title="Épilations Corps"
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-cream rounded-2xl p-6 md:p-8">
            {epilationsCorps.map((item, index) => (
              <PricingItem key={index} {...item} />
            ))}
          </div>
        </div>
      </Section>

      {/* Épilations Maillot */}
      <Section background="cream">
        <SectionTitle
          subtitle="Zone maillot"
          title="Épilations Maillot"
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
            {epilationsMaillot.map((item, index) => (
              <PricingItem key={index} {...item} />
            ))}
          </div>
        </div>
      </Section>

      {/* Forfaits */}
      <Section background="white">
        <SectionTitle
          subtitle="Économisez"
          title="Nos forfaits épilation"
          description="Combinez plusieurs zones et bénéficiez de tarifs avantageux"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              name: "Forfait Essentiel",
              zones: "Aisselles + Maillot simple",
              price: "28€",
              saving: "5€ économisés",
            },
            {
              name: "Forfait Complète",
              zones: "Jambes + Maillot + Aisselles",
              price: "60€",
              saving: "8€ économisés",
            },
            {
              name: "Forfait Intégral",
              zones: "Jambes + Maillot intégral + Aisselles + Bras",
              price: "95€",
              saving: "13€ économisés",
            },
          ].map((forfait, index) => (
            <div
              key={index}
              className="bg-cream rounded-2xl p-6 text-center border-2 border-transparent hover:border-gold transition-colors"
            >
              <h3 className="font-semibold text-charcoal text-lg mb-2">
                {forfait.name}
              </h3>
              <p className="text-charcoal-light text-sm mb-4">{forfait.zones}</p>
              <span className="text-3xl font-bold text-gold block mb-2">
                {forfait.price}
              </span>
              <span className="text-sm text-taupe">{forfait.saving}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <div className="text-center py-8">
          <span className="font-script text-4xl text-taupe-dark block mb-4">
            Une peau douce vous attend
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
            Réservez votre épilation
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="https://www.planity.com" external variant="dark">
              Prendre rendez-vous
            </Button>
            <Button href="/prestations" variant="dark">
              Voir toutes les prestations
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
