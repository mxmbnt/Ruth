import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Qui suis-je | Rituel Beauté",
  description:
    "Découvrez Ruth, esthéticienne passionnée à Roche la Molière. Une approche personnalisée du bien-être avec des produits de qualité, près de Saint-Étienne.",
};

const values = [
  {
    icon: (
      <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "Produits de qualité",
    description:
      "Je sélectionne avec soin des produits professionnels, naturels et respectueux de votre peau pour des résultats optimaux.",
  },
  {
    icon: (
      <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "Approche holistique",
    description:
      "Chaque soin est pensé pour harmoniser corps et esprit, en prenant en compte vos besoins spécifiques et votre bien-être global.",
  },
  {
    icon: (
      <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Bienveillance",
    description:
      "Un accueil chaleureux et une écoute attentive pour vous offrir un moment de détente dans un environnement serein.",
  },
];

const certifications = [
  "CAP Esthétique Cosmétique Parfumerie",
  "BP Esthétique Cosmétique Parfumerie",
  "Formation Massage Californien",
  "Formation Soins Anti-âge",
  "Certification Prothésie Ongulaire",
];

export default function QuiSuisJe() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-charcoal-dark/50" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-script text-gold text-3xl md:text-4xl block mb-2 animate-fade-in">
            À propos
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white animate-fade-in-delay-1">
            Qui suis-je
          </h1>
        </div>
      </section>

      {/* About Section */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <AnimateOnScroll animation="left">
            <div className="relative">
              <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=800"
                  alt="Portrait esthéticienne"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-gold rounded-full -z-10" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-taupe-light/20 rounded-2xl -z-10" />
            </div>
          </AnimateOnScroll>

          {/* Text Content */}
          <AnimateOnScroll animation="right" delay={0.15}>
            <div>
              <span className="font-script text-3xl text-gold block mb-2">
                Enchantée
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-charcoal mb-6">
                Je suis Ruth, votre esthéticienne
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  La beauté m&apos;a toujours fascinée. Après mon BP Esthétique et 
                  plusieurs années d&apos;expérience, j&apos;ai voulu créer un lieu 
                  qui me ressemble : chaleureux, intimiste, où chaque cliente 
                  se sent unique et écoutée.
                </p>
                <p>
                  C&apos;est à Roche la Molière que j&apos;ai posé mes valises pour 
                  ouvrir Rituel Beauté. Un petit coin de la Loire où le temps 
                  s&apos;arrête, loin de l&apos;agitation. Ici, pas de file d&apos;attente 
                  ni de soins à la chaîne — juste vous et moi.
                </p>
                <p>
                  Je me forme continuellement pour vous proposer le meilleur : 
                  nouvelles techniques, produits naturels, approche personnalisée. 
                  Votre bien-être est ma passion, votre sourire ma récompense.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/prestations" variant="filled">
                  Découvrir mes soins
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </Section>

      {/* Values Section */}
      <Section background="cream">
        <AnimateOnScroll animation="fade">
          <SectionTitle
            subtitle="Ma philosophie"
            title="Ce qui me guide"
            description="Trois piliers pour des soins qui vous ressemblent"
          />
        </AnimateOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <AnimateOnScroll key={index} animation="fade" delay={index * 0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-card card-hover text-center h-full">
                <div className="flex justify-center mb-6">{value.icon}</div>
                <h3 className="text-xl font-semibold text-charcoal mb-4">
                  {value.title}
                </h3>
                <p className="text-charcoal-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </Section>

      {/* Certifications Section */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll animation="left">
            <div>
              <span className="font-script text-3xl text-gold block mb-2">
                Mon parcours
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-charcoal mb-6">
                Formations & Certifications
              </h2>
              <p className="text-charcoal-light leading-relaxed mb-8">
                Pour vous accompagner au mieux, je me forme régulièrement. 
                Chaque nouvelle technique apprise est une façon de vous offrir 
                des soins toujours plus efficaces et agréables.
              </p>
              <ul className="space-y-4">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-4 h-4 text-gold"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-charcoal">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll animation="right" delay={0.15}>
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800"
                alt="Formation esthétique"
                fill
                className="object-cover"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <AnimateOnScroll animation="fade">
          <div className="text-center py-8">
            <span className="font-script text-4xl text-taupe-dark block mb-4">
              Envie de me rencontrer ?
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
              Venez découvrir l&apos;institut
            </h2>
            <p className="text-charcoal max-w-2xl mx-auto mb-8">
              Je serai ravie de vous accueillir à Roche la Molière pour 
              un moment de détente rien qu&apos;à vous.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="https://www.planity.com" external variant="dark">
                Réserver un soin
              </Button>
              <Button href="/contact" variant="dark">
                Me contacter
              </Button>
            </div>
          </div>
        </AnimateOnScroll>
      </Section>
    </>
  );
}
