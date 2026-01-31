import Section from "@/components/layout/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import ContactInfo from "@/components/contact/ContactInfo";
import Map from "@/components/contact/Map";
import ContactForm from "@/components/contact/ContactForm";
import Button from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Rituel Beauté",
  description:
    "Contactez Rituel Beauté à Roche la Molière. Adresse, horaires d'ouverture et formulaire de contact. Institut de beauté près de Saint-Étienne.",
};

const schedule = [
  { day: "Lundi", hours: "9h - 12h", note: "(uniquement sur rendez-vous)" },
  { day: "Mardi", hours: "9h - 12h30 / 13h - 18h30" },
  { day: "Mercredi", hours: "9h - 12h30 / 13h - 18h30" },
  { day: "Jeudi", hours: "8h30 - 15h30" },
  { day: "Vendredi", hours: "9h - 12h30 / 13h30 - 20h" },
  { day: "Samedi", hours: "8h - 13h" },
  { day: "Dimanche", hours: "Fermé" },
];

export default function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-charcoal-dark/50" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-script text-gold text-3xl md:text-4xl block mb-2">
            Me Trouver
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Contact
          </h1>
        </div>
      </section>

      {/* Contact Info Section */}
      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Contact Details */}
          <div>
            <SectionTitle
              subtitle="Restons en contact"
              title="Mes coordonnées"
              centered={false}
            />
            <p className="text-charcoal-light mb-8 leading-relaxed">
              Une question, une envie ? N&apos;hésitez pas à me contacter. 
              Je suis là pour vous guider dans le choix de vos soins.
            </p>
            
            <ContactInfo />

            {/* CTA Button */}
            <div className="mt-10">
              <Button href="https://www.planity.com" external variant="gold">
                Réserver sur Planity
              </Button>
            </div>
          </div>

          {/* Right Column - Schedule */}
          <div>
            <SectionTitle
              subtitle="Quand venir"
              title="Mes horaires"
              centered={false}
            />
            <div className="bg-cream rounded-2xl p-6 md:p-8">
              <table className="w-full">
                <tbody>
                  {schedule.map((item, index) => (
                    <tr
                      key={index}
                      className={`${
                        item.hours === "Fermé" ? "text-charcoal-light" : "text-charcoal"
                      }`}
                    >
                      <td className="py-3 font-medium">{item.day}</td>
                      <td className="py-3 text-right">
                        {item.hours === "Fermé" ? (
                          <span className="text-taupe">{item.hours}</span>
                        ) : (
                          <div>
                            <span>{item.hours}</span>
                            {item.note && (
                              <span className="block text-sm text-taupe">{item.note}</span>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Additional Info */}
            <div className="mt-6 p-4 bg-gold/10 rounded-xl border border-gold/20">
              <p className="text-sm text-charcoal-light">
                <span className="font-semibold text-charcoal flex items-center gap-1">
                  <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Bon à savoir :
                </span>{" "}
                Des horaires en dehors des créneaux habituels ? 
                N&apos;hésitez pas à me contacter, je m&apos;adapte !
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Map Section */}
      <Section background="cream">
        <SectionTitle
          subtitle="Où me trouver"
          title="Mon emplacement"
          description="Au cœur de Roche la Molière, à quelques minutes de Saint-Étienne"
        />
        <Map />
      </Section>

      {/* Contact Form Section */}
      <Section background="white">
        <div className="max-w-2xl mx-auto">
          <SectionTitle
            subtitle="Une question ?"
            title="Écrivez-moi"
            description="Remplissez le formulaire et je vous réponds rapidement"
          />
          
          <ContactForm />

          <p className="text-center text-sm text-charcoal-light mt-6">
            En soumettant ce formulaire, vous acceptez notre{" "}
            <a href="/politique-confidentialite" className="text-gold hover:underline">
              politique de confidentialité
            </a>
            .
          </p>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gold">
        <div className="text-center py-8">
          <span className="font-script text-4xl text-taupe-dark block mb-4">
            Prête à me rejoindre ?
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-charcoal-dark mb-6">
            Réservez votre moment de bien-être
          </h2>
          <p className="text-charcoal max-w-2xl mx-auto mb-8">
            Réservez en ligne 24h/24 sur Planity. Choisissez votre soin 
            et le créneau qui vous convient — je m&apos;occupe du reste.
          </p>
          <Button href="https://www.planity.com" external variant="dark">
            Prendre rendez-vous sur Planity
          </Button>
        </div>
      </Section>
    </>
  );
}
