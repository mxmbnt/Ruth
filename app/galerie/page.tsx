import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import GallerySlider from "@/components/gallery/GallerySlider";
import Button from "@/components/ui/Button";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerie | Rituel Beauté",
  description:
    "Visitez en images l'institut Rituel Beauté à Roche la Molière. Découvrez l'ambiance cosy et les soins proposés près de Saint-Étienne.",
};

const sliderImages = [
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800",
    alt: "Ambiance spa relaxante",
  },
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800",
    alt: "Massage détente",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800",
    alt: "Soin du visage",
  },
  {
    src: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800",
    alt: "Moment de détente",
  },
  {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800",
    alt: "Manucure soignée",
  },
  {
    src: "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800",
    alt: "Produits de beauté",
  },
];

const gridImages = [
  {
    src: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800",
    alt: "Notre espace d'accueil",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=600",
    alt: "Cabine de soins",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=600",
    alt: "Produits professionnels",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=600",
    alt: "Espace détente",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600",
    alt: "Décoration zen",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=800",
    alt: "Soins personnalisés",
    span: "col-span-2 row-span-1",
  },
];

export default function Galerie() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-charcoal-dark/50" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-script text-gold text-3xl md:text-4xl block mb-2">
            Notre Univers
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Galerie Photos
          </h1>
        </div>
      </section>

      {/* Slider Section */}
      <Section background="white">
        <SectionTitle
          subtitle="En images"
          title="Bienvenue dans mon cocon"
          description="Un aperçu de l'atmosphère douce et chaleureuse qui vous attend"
        />
        <GallerySlider images={sliderImages} />
      </Section>

      {/* Grid Gallery */}
      <Section background="cream">
        <SectionTitle
          subtitle="Mon espace"
          title="Un cadre pensé pour vous"
          description="Chaque détail a été choisi avec soin pour que vous vous sentiez comme chez vous"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {gridImages.map((image, index) => (
            <div
              key={index}
              className={`relative rounded-2xl overflow-hidden group ${image.span}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-6">
                <span className="text-white font-medium text-sm md:text-base">
                  {image.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Instagram Section */}
      <Section background="white">
        <div className="text-center">
          <SectionTitle
            subtitle="Suivez-moi"
            title="Sur Instagram"
            description="Coulisses, inspirations et actualités de l'institut"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {[
              "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=400",
              "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400",
              "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?q=80&w=400",
              "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=400",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400",
              "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=400",
            ].map((src, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={src}
                  alt={`Instagram ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-taupe hover:text-gold transition-colors font-medium"
          >
            <span>@rituelbeaute</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <div className="text-center py-8">
          <span className="font-script text-4xl text-taupe-dark block mb-4">
            Envie de vivre l&apos;expérience ?
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
            Venez me rendre visite
          </h2>
          <p className="text-charcoal max-w-2xl mx-auto mb-8">
            Les photos ne rendent pas justice à l&apos;ambiance. Venez découvrir 
            par vous-même et laissez-vous chouchouter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="https://www.planity.com" external variant="dark">
              Réserver un soin
            </Button>
            <Button href="/contact" variant="dark">
              Nous trouver
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
