import Section from "@/components/layout/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales | Rituel Beauté",
  description: "Mentions légales du site Rituel Beauté - Institut de beauté",
};

export default function MentionsLegales() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-charcoal-dark">
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Mentions Légales
          </h1>
        </div>
      </section>

      <Section background="white">
        <div className="max-w-4xl mx-auto prose prose-lg">
          {/* Éditeur du site */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              1. Éditeur du site
            </h2>
            <div className="bg-cream rounded-xl p-6">
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Raison sociale :</strong> Rituel Beauté
              </p>
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Statut :</strong> Entreprise individuelle
              </p>
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Dirigeante :</strong> Ruth
              </p>
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Adresse :</strong> 21 rue du Vercors, 42230 Roche la Molière
              </p>
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Email :</strong> rituel.beaute42@gmail.com
              </p>
              <p className="text-charcoal-light">
                <strong className="text-charcoal">SIRET :</strong> [Numéro SIRET]
              </p>
            </div>
          </div>

          {/* Hébergeur */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              2. Hébergement
            </h2>
            <div className="bg-cream rounded-xl p-6">
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Hébergeur :</strong> DIGITAL VISION
              </p>
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Site web :</strong> www.digitalvision.fr
              </p>
            </div>
          </div>

          {/* Propriété intellectuelle */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              3. Propriété intellectuelle
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              L&apos;ensemble du contenu de ce site (textes, images, vidéos, logos, icônes, etc.) 
              est la propriété exclusive de Rituel Beauté ou de ses partenaires. Toute reproduction, 
              représentation, modification, publication ou adaptation de tout ou partie des éléments 
              du site, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation 
              écrite préalable de Rituel Beauté.
            </p>
            <p className="text-charcoal-light leading-relaxed">
              Toute exploitation non autorisée du site ou de son contenu sera considérée comme 
              constitutive d&apos;une contrefaçon et poursuivie conformément aux dispositions des 
              articles L.335-2 et suivants du Code de la propriété intellectuelle.
            </p>
          </div>

          {/* Responsabilité */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              4. Limitation de responsabilité
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Rituel Beauté s&apos;efforce d&apos;assurer au mieux l&apos;exactitude et la mise à jour 
              des informations diffusées sur ce site. Toutefois, Rituel Beauté ne peut garantir 
              l&apos;exactitude, la précision ou l&apos;exhaustivité des informations mises à disposition 
              sur ce site.
            </p>
            <p className="text-charcoal-light leading-relaxed">
              En conséquence, Rituel Beauté décline toute responsabilité pour toute imprécision, 
              inexactitude ou omission portant sur des informations disponibles sur ce site, ainsi 
              que pour tous dommages résultant d&apos;une intrusion frauduleuse d&apos;un tiers ayant 
              entraîné une modification des informations mises à disposition sur le site.
            </p>
          </div>

          {/* Liens hypertextes */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              5. Liens hypertextes
            </h2>
            <p className="text-charcoal-light leading-relaxed">
              Le site peut contenir des liens hypertextes vers d&apos;autres sites. Rituel Beauté 
              n&apos;exerce aucun contrôle sur ces sites et décline toute responsabilité quant à 
              leur contenu. La décision d&apos;activer ces liens relève de la pleine et entière 
              responsabilité de l&apos;utilisateur.
            </p>
          </div>

          {/* Droit applicable */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              6. Droit applicable
            </h2>
            <p className="text-charcoal-light leading-relaxed">
              Les présentes mentions légales sont régies par le droit français. En cas de litige, 
              les tribunaux français seront seuls compétents.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              7. Contact
            </h2>
            <p className="text-charcoal-light leading-relaxed">
              Pour toute question relative aux présentes mentions légales, vous pouvez nous 
              contacter à l&apos;adresse suivante : rituel.beaute42@gmail.com
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
