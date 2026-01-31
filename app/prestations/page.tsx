import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prestations | Rituel Beauté",
  description:
    "Soins beauté à Roche la Molière : massages, soins du visage, épilations et onglerie. Des prestations sur-mesure près de Saint-Étienne.",
};

const categories = [
  {
    id: "massages",
    title: "Massages",
    subtitle: "Détente & Relaxation",
    description:
      "Accordez-vous une vraie pause. Mes mains expertes libèrent vos tensions, du dos jusqu'aux pieds. Massage relaxant, pierres chaudes ou californien — choisissez votre évasion.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800",
    priceFrom: "40€",
    href: "/prestations/massages",
  },
  {
    id: "visage",
    title: "Soins du Visage",
    subtitle: "Beauté & Éclat",
    description:
      "Votre peau mérite le meilleur. Après un diagnostic personnalisé, je vous propose le soin idéal : hydratation profonde, éclat, anti-âge ou purifiant.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800",
    priceFrom: "45€",
    href: "/prestations/visage",
  },
  {
    id: "epilations",
    title: "Épilations",
    subtitle: "Douceur & Précision",
    description:
      "Une peau soyeuse en toute saison. J'utilise des cires de qualité, adaptées à chaque zone, pour un résultat impeccable et un confort optimal.",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800",
    priceFrom: "8€",
    href: "/prestations/epilations",
  },
  {
    id: "ongles",
    title: "Onglerie",
    subtitle: "Mains & Pieds",
    description:
      "Des ongles soignés jusqu'au bout. Manucure, pédicure, vernis classique ou semi-permanent — offrez à vos mains et vos pieds l'attention qu'ils méritent.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800",
    priceFrom: "25€",
    href: "/prestations/ongles",
  },
];

export default function Prestations() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-charcoal-dark/50" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-script text-gold text-3xl md:text-4xl block mb-2">
            Nos Soins
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Prestations
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <Section background="white">
        <div className="text-center max-w-3xl mx-auto">
          <SectionTitle
            subtitle="Bien-être & Beauté"
            title="Des soins pensés pour vous"
            description="Chaque prestation est réalisée avec soin et attention, dans un cadre apaisant où votre bien-être est ma priorité."
          />
        </div>
      </Section>

      {/* Categories Grid */}
      <Section background="cream">
        <div className="space-y-16">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <Link href={category.href} className="block group">
                  <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-card">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="font-script text-2xl md:text-3xl text-gold block mb-2">
                  {category.subtitle}
                </span>
                <h2 className="text-3xl md:text-4xl font-semibold text-charcoal mb-4">
                  {category.title}
                </h2>
                <p className="text-charcoal-light leading-relaxed mb-6">
                  {category.description}
                </p>
                <div className="flex items-center gap-6">
                  <div>
                    <span className="text-sm text-charcoal-light">À partir de</span>
                    <span className="block text-2xl font-semibold text-gold">
                      {category.priceFrom}
                    </span>
                  </div>
                  <Button href={category.href} variant="filled">
                    Voir les soins
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <div className="text-center py-8">
          <span className="font-script text-4xl text-taupe-dark block mb-4">
            Prête à vous faire chouchouter ?
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
            Réservez votre moment de détente
          </h2>
          <p className="text-charcoal max-w-2xl mx-auto mb-8">
            Choisissez votre soin et réservez en ligne. Je vous accueille 
            du lundi au samedi à Roche la Molière.
          </p>
          <Button href="https://www.planity.com" external variant="dark">
            Prendre rendez-vous sur Planity
          </Button>
        </div>
      </Section>
    </>
  );
}
