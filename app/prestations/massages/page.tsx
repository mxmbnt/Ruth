import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PricingItem from "@/components/ui/PricingItem";
import Button from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Massages | Rituel Beauté",
  description:
    "Découvrez nos massages relaxants : massage californien, pierres chaudes, drainant. Offrez-vous un moment de détente absolue.",
};

const massages = [
  {
    name: "Massage Relaxant",
    description: "Un massage doux pour une détente profonde du corps et de l'esprit",
    price: "60€",
    duration: "60 min",
  },
  {
    name: "Massage Californien",
    description: "Mouvements fluides et enveloppants pour un lâcher-prise total",
    price: "75€",
    duration: "75 min",
  },
  {
    name: "Massage aux Pierres Chaudes",
    description: "Alliance de la chaleur des pierres et du massage pour dénouer les tensions",
    price: "85€",
    duration: "75 min",
  },
  {
    name: "Massage du Dos",
    description: "Ciblé sur les zones de tension du dos et des épaules",
    price: "40€",
    duration: "30 min",
  },
  {
    name: "Massage Drainant",
    description: "Technique de drainage lymphatique pour éliminer les toxines",
    price: "70€",
    duration: "60 min",
  },
  {
    name: "Massage Prénatal",
    description: "Spécialement adapté aux femmes enceintes pour un moment de douceur",
    price: "65€",
    duration: "60 min",
  },
];

export default function MassagesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-charcoal-dark/50" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-script text-gold text-3xl md:text-4xl block mb-2">
            Détente & Relaxation
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Massages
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
            <span className="text-charcoal">Massages</span>
          </nav>
        </div>
      </div>

      {/* Introduction */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle
              subtitle="Un moment pour soi"
              title="L'art du massage"
              centered={false}
            />
            <div className="space-y-4 text-charcoal-light leading-relaxed">
              <p>
                Offrez-vous une parenthèse de bien-être avec nos massages
                personnalisés. Chaque séance est adaptée à vos besoins et à vos
                envies pour une relaxation profonde.
              </p>
              <p>
                Nos techniques variées – du massage californien aux pierres
                chaudes – vous permettent de choisir l&apos;expérience qui vous
                correspond. Laissez-vous guider vers un état de détente absolue.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800"
              alt="Massage relaxant"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Pricing Section */}
      <Section background="cream">
        <SectionTitle
          subtitle="Nos soins"
          title="Tarifs Massages"
          description="Tous nos massages sont réalisés avec des huiles de qualité, choisies pour leurs propriétés relaxantes"
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
            {massages.map((item, index) => (
              <PricingItem key={index} {...item} />
            ))}
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section background="white">
        <SectionTitle
          subtitle="Pourquoi"
          title="Les bienfaits du massage"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: (
                <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              ),
              title: "Relaxation profonde",
              description: "Libérez les tensions accumulées et retrouvez un état de calme intérieur.",
            },
            {
              icon: (
                <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
              title: "Soulagement musculaire",
              description: "Détendez vos muscles et soulagez les douleurs liées au stress quotidien.",
            },
            {
              icon: (
                <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              ),
              title: "Bien-être général",
              description: "Améliorez votre circulation et boostez votre énergie naturellement.",
            },
          ].map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 bg-cream rounded-2xl"
            >
              <div className="flex justify-center mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-charcoal mb-2">
                {benefit.title}
              </h3>
              <p className="text-charcoal-light">{benefit.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <div className="text-center py-8">
          <span className="font-script text-4xl text-taupe-dark block mb-4">
            Envie de vous détendre ?
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
            Réservez votre massage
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
