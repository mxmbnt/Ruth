import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import Testimonials from "@/components/home/Testimonials";
import Stats from "@/components/home/Stats";
import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* About Preview Section */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll animation="left">
            <div className="relative">
              <div className="relative h-[400px] md:h-[500px] rounded-tl-2xl rounded-tr-[80px] rounded-bl-[80px] rounded-br-2xl overflow-hidden shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=800"
                  alt="Institut Rituel Beauté"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="right" delay={0.2}>
            <div>
              <span className="font-script text-3xl md:text-4xl text-gold block mb-2">
                Notre Institut
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-charcoal mb-6">
                Un écrin de douceur dans la Loire
              </h2>
              <p className="text-charcoal-light leading-relaxed mb-6">
                Nichée au cœur de Roche la Molière, à deux pas de Saint-Étienne, 
                je vous accueille dans mon institut où le temps suspend son vol. 
                Ici, pas de bruit, pas de stress — juste vous et votre bien-être.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-8">
                Chaque soin est une attention particulière, réalisé avec des 
                produits soigneusement sélectionnés. Mon objectif : que vous 
                repartiez ressourcée, apaisée, et rayonnante.
              </p>
              <Button href="/quisuisje" variant="outline">
                En savoir plus
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </Section>

      {/* Stats Section */}
      <Section background="cream">
        <AnimateOnScroll animation="fade">
          <Stats />
        </AnimateOnScroll>
      </Section>

      {/* Services Preview Section */}
      <Section background="white" id="prestations">
        <AnimateOnScroll animation="fade">
          <ServicesPreview />
        </AnimateOnScroll>
      </Section>

      {/* Gallery Preview */}
      <Section background="cream">
        <AnimateOnScroll animation="fade">
          <SectionTitle
            subtitle="Notre Galerie"
            title="Entrez dans mon univers"
            description="Un aperçu de l'ambiance cosy qui vous attend"
          />
        </AnimateOnScroll>
        <div className="grid grid-cols-4 grid-rows-2 gap-3 md:gap-4 h-[400px] md:h-[500px]">
          {/* Grande image à gauche */}
          <AnimateOnScroll animation="scale" delay={0} className="col-span-2 row-span-2">
            <div className="relative h-full rounded-2xl overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800"
                alt="Ambiance institut"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </AnimateOnScroll>
          
          {/* Image en haut à droite */}
          <AnimateOnScroll animation="scale" delay={0.1} className="col-span-2 row-span-1">
            <div className="relative h-full rounded-2xl overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=600"
                alt="Moment détente"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </AnimateOnScroll>
          
          {/* Petite image en bas milieu */}
          <AnimateOnScroll animation="scale" delay={0.2} className="col-span-1 row-span-1">
            <div className="relative h-full rounded-2xl overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=400"
                alt="Soin visage"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </AnimateOnScroll>
          
          {/* Petite image en bas droite */}
          <AnimateOnScroll animation="scale" delay={0.3} className="col-span-1 row-span-1">
            <div className="relative h-full rounded-2xl overflow-hidden group">
              <Image
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=400"
                alt="Massage relaxant"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </AnimateOnScroll>
        </div>
        <AnimateOnScroll animation="fade" delay={0.4}>
          <div className="text-center mt-8">
            <Button href="/galerie" variant="outline">
              Voir la galerie complète
            </Button>
          </div>
        </AnimateOnScroll>
      </Section>

      {/* Testimonials Section */}
      <Section background="white">
        <AnimateOnScroll animation="fade">
          <Testimonials />
        </AnimateOnScroll>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <AnimateOnScroll animation="scale">
          <div className="text-center py-8">
            <span className="font-script text-4xl md:text-5xl text-taupe-dark block mb-4">
              Prête à vous faire chouchouter ?
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
              Réservez votre moment de détente
            </h2>
            <p className="text-charcoal max-w-2xl mx-auto mb-8">
              Offrez-vous une pause bien méritée. Je vous accueille du lundi au 
              samedi pour un moment rien qu&apos;à vous, loin du quotidien.
            </p>
            <Button href="https://www.planity.com" external variant="dark">
              Prendre rendez-vous
            </Button>
          </div>
        </AnimateOnScroll>
      </Section>
    </>
  );
}
