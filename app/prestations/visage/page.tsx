import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PricingItem from "@/components/ui/PricingItem";
import Button from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Soins du Visage | Rituel Beauté",
  description:
    "Découvrez nos soins du visage : hydratation, anti-âge, éclat, purifiant. Des soins sur mesure pour sublimer votre peau.",
};

const soinsVisage = [
  {
    name: "Soin Découverte",
    description: "Nettoyage, gommage, masque et hydratation pour une peau éclatante",
    price: "55€",
    duration: "45 min",
  },
  {
    name: "Soin Hydratation Intense",
    description: "Cocktail d'actifs hydratants pour les peaux déshydratées",
    price: "70€",
    duration: "60 min",
  },
  {
    name: "Soin Anti-Âge Premium",
    description: "Soin complet avec techniques anti-rides et produits haute technologie",
    price: "95€",
    duration: "75 min",
  },
  {
    name: "Soin Éclat",
    description: "Réveillez l'éclat de votre peau avec ce soin illuminateur",
    price: "75€",
    duration: "60 min",
  },
  {
    name: "Soin Purifiant",
    description: "Nettoyage profond et extraction pour les peaux mixtes à grasses",
    price: "65€",
    duration: "60 min",
  },
  {
    name: "Soin Contour des Yeux",
    description: "Traitement ciblé pour réduire cernes, poches et rides d'expression",
    price: "45€",
    duration: "30 min",
  },
];

export default function VisagePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-charcoal-dark/50" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-script text-gold text-3xl md:text-4xl block mb-2">
            Beauté & Éclat
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Soins du Visage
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
            <span className="text-charcoal">Soins du Visage</span>
          </nav>
        </div>
      </div>

      {/* Introduction */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=800"
                alt="Soin du visage"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle
              subtitle="Votre peau mérite le meilleur"
              title="Des soins sur mesure"
              centered={false}
            />
            <div className="space-y-4 text-charcoal-light leading-relaxed">
              <p>
                Chaque peau est unique et mérite une attention particulière. Nos
                soins du visage sont conçus pour répondre aux besoins spécifiques
                de votre peau, qu&apos;elle soit sèche, mixte, grasse ou mature.
              </p>
              <p>
                Nous utilisons des produits professionnels de haute qualité,
                sélectionnés pour leur efficacité et leur respect de votre peau.
                Laissez-vous guider par nos conseils personnalisés.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Pricing Section */}
      <Section background="cream">
        <SectionTitle
          subtitle="Nos soins"
          title="Tarifs Soins Visage"
          description="Chaque soin débute par un diagnostic personnalisé pour adapter le protocole à votre type de peau"
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
            {soinsVisage.map((item, index) => (
              <PricingItem key={index} {...item} />
            ))}
          </div>
        </div>
      </Section>

      {/* Skin Types */}
      <Section background="white">
        <SectionTitle
          subtitle="Conseils"
          title="Quel soin pour votre peau ?"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              type: "Peau sèche",
              icon: (
                <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              ),
              recommendation: "Soin Hydratation Intense",
              description: "Nourrit en profondeur et restaure le confort cutané.",
            },
            {
              type: "Peau mixte/grasse",
              icon: (
                <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              ),
              recommendation: "Soin Purifiant",
              description: "Régule le sébum et resserre les pores dilatés.",
            },
            {
              type: "Peau terne",
              icon: (
                <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              ),
              recommendation: "Soin Éclat",
              description: "Ravive l'éclat naturel et unifie le teint.",
            },
            {
              type: "Peau mature",
              icon: (
                <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              ),
              recommendation: "Soin Anti-Âge",
              description: "Lisse les rides et raffermit les contours.",
            },
          ].map((skin, index) => (
            <div
              key={index}
              className="bg-cream rounded-2xl p-6 text-center"
            >
              <div className="flex justify-center mb-3">{skin.icon}</div>
              <h3 className="font-semibold text-charcoal mb-2">{skin.type}</h3>
              <p className="text-gold font-medium text-sm mb-2">
                {skin.recommendation}
              </p>
              <p className="text-charcoal-light text-sm">{skin.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <div className="text-center py-8">
          <span className="font-script text-4xl text-taupe-dark block mb-4">
            Offrez à votre peau ce qu&apos;elle mérite
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
            Réservez votre soin visage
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
