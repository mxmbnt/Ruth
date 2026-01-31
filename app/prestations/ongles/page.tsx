import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PricingItem from "@/components/ui/PricingItem";
import Button from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Onglerie | Rituel Beauté",
  description:
    "Découvrez nos prestations onglerie : manucure, pédicure, vernis semi-permanent. Sublimez vos mains et vos pieds.",
};

const manucure = [
  {
    name: "Manucure Simple",
    description: "Limage, cuticules, pose de vernis classique",
    price: "25€",
    duration: "30 min",
  },
  {
    name: "Manucure Semi-Permanent",
    description: "Préparation + pose vernis semi-permanent, tenue 2-3 semaines",
    price: "38€",
    duration: "45 min",
  },
  {
    name: "Dépose Semi-Permanent",
    description: "Retrait en douceur du vernis semi-permanent",
    price: "10€",
    duration: "15 min",
  },
  {
    name: "Beauté des Mains",
    description: "Gommage, masque, massage et vernis pour des mains sublimées",
    price: "40€",
    duration: "45 min",
  },
];

const pedicure = [
  {
    name: "Pédicure Simple",
    description: "Soin des pieds, limage et vernis classique",
    price: "30€",
    duration: "40 min",
  },
  {
    name: "Pédicure Semi-Permanent",
    description: "Soin complet avec pose de vernis semi-permanent",
    price: "45€",
    duration: "50 min",
  },
  {
    name: "Beauté des Pieds",
    description: "Soin complet avec gommage, masque et massage relaxant",
    price: "50€",
    duration: "60 min",
  },
];

const extras = [
  {
    name: "Nail Art (par ongle)",
    description: "Décoration personnalisée de vos ongles",
    price: "3€",
    duration: "-",
  },
  {
    name: "French manucure",
    description: "Supplément pour finition french",
    price: "+5€",
    duration: "-",
  },
  {
    name: "Réparation ongle cassé",
    description: "Réparation avec capsule ou soie",
    price: "5€",
    duration: "10 min",
  },
];

export default function OnglesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-charcoal-dark/50" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-script text-gold text-3xl md:text-4xl block mb-2">
            Mains & Pieds
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Onglerie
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
            <span className="text-charcoal">Onglerie</span>
          </nav>
        </div>
      </div>

      {/* Introduction */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1610992015732-2449b0dd2b85?q=80&w=800"
                alt="Manucure"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle
              subtitle="Des ongles sublimés"
              title="Manucure & Pédicure"
              centered={false}
            />
            <div className="space-y-4 text-charcoal-light leading-relaxed">
              <p>
                Offrez à vos mains et vos pieds le soin qu&apos;ils méritent. Nos
                prestations d&apos;onglerie allient technicité et détente pour un
                résultat impeccable.
              </p>
              <p>
                Du vernis classique au semi-permanent longue tenue, en passant
                par les soins complets beauté des mains et des pieds, nous avons
                la prestation qu&apos;il vous faut.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Manucure */}
      <Section background="cream">
        <SectionTitle
          subtitle="Beauté des mains"
          title="Manucure"
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
            {manucure.map((item, index) => (
              <PricingItem key={index} {...item} />
            ))}
          </div>
        </div>
      </Section>

      {/* Pédicure */}
      <Section background="white">
        <SectionTitle
          subtitle="Beauté des pieds"
          title="Pédicure"
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-cream rounded-2xl p-6 md:p-8">
            {pedicure.map((item, index) => (
              <PricingItem key={index} {...item} />
            ))}
          </div>
        </div>
      </Section>

      {/* Extras */}
      <Section background="cream">
        <SectionTitle
          subtitle="En plus"
          title="Options & Extras"
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
            {extras.map((item, index) => (
              <PricingItem key={index} {...item} />
            ))}
          </div>
        </div>
      </Section>

      {/* Vernis Colors */}
      <Section background="white">
        <SectionTitle
          subtitle="Nos couleurs"
          title="Large choix de vernis"
          description="Des teintes classiques aux couleurs tendances, trouvez la nuance parfaite pour chaque occasion"
        />
        <div className="flex flex-wrap justify-center gap-4">
          {[
            "bg-red-400",
            "bg-pink-300",
            "bg-rose-400",
            "bg-fuchsia-400",
            "bg-purple-400",
            "bg-violet-400",
            "bg-blue-400",
            "bg-cyan-400",
            "bg-teal-400",
            "bg-green-400",
            "bg-amber-400",
            "bg-orange-400",
            "bg-stone-300",
            "bg-stone-800",
            "bg-white border border-gray-200",
          ].map((color, index) => (
            <div
              key={index}
              className={`w-12 h-12 rounded-full ${color} shadow-md`}
            />
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <div className="text-center py-8">
          <span className="font-script text-4xl text-taupe-dark block mb-4">
            Des ongles parfaits vous attendent
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
            Réservez votre séance onglerie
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
