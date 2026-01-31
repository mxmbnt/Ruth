import Section from "@/components/layout/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité | Rituel Beauté",
  description: "Politique de confidentialité et protection des données personnelles - Rituel Beauté",
};

export default function PolitiqueConfidentialite() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-charcoal-dark">
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Politique de Confidentialité
          </h1>
        </div>
      </section>

      <Section background="white">
        <div className="max-w-4xl mx-auto prose prose-lg">
          {/* Introduction */}
          <div className="mb-12">
            <p className="text-charcoal-light leading-relaxed text-lg">
              La présente politique de confidentialité a pour but d&apos;informer les utilisateurs 
              du site Rituel Beauté sur la manière dont leurs données personnelles sont collectées, 
              traitées et protégées, conformément au Règlement Général sur la Protection des Données 
              (RGPD) et à la loi Informatique et Libertés.
            </p>
          </div>

          {/* Responsable du traitement */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              1. Responsable du traitement
            </h2>
            <div className="bg-cream rounded-xl p-6">
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Responsable :</strong> Rituel Beauté - Ruth
              </p>
              <p className="text-charcoal-light mb-2">
                <strong className="text-charcoal">Adresse :</strong> 21 rue du Vercors, 42230 Roche la Molière
              </p>
              <p className="text-charcoal-light">
                <strong className="text-charcoal">Email :</strong> rituel.beaute42@gmail.com
              </p>
            </div>
          </div>

          {/* Données collectées */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              2. Données personnelles collectées
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Dans le cadre de l&apos;utilisation de notre site et de nos services, nous sommes 
              susceptibles de collecter les données personnelles suivantes :
            </p>
            <ul className="list-disc list-inside text-charcoal-light space-y-2 ml-4">
              <li>Nom et prénom</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone</li>
              <li>Données de navigation (cookies, adresse IP)</li>
            </ul>
          </div>

          {/* Finalités */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              3. Finalités du traitement
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Vos données personnelles sont collectées pour les finalités suivantes :
            </p>
            <ul className="list-disc list-inside text-charcoal-light space-y-2 ml-4">
              <li>Répondre à vos demandes de contact</li>
              <li>Gérer vos rendez-vous et prestations</li>
              <li>Vous envoyer des informations sur nos services (avec votre consentement)</li>
              <li>Améliorer notre site et nos services</li>
              <li>Respecter nos obligations légales</li>
            </ul>
          </div>

          {/* Base légale */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              4. Base légale du traitement
            </h2>
            <p className="text-charcoal-light leading-relaxed">
              Le traitement de vos données personnelles est fondé sur votre consentement, 
              l&apos;exécution d&apos;un contrat (prise de rendez-vous), nos intérêts légitimes 
              (amélioration de nos services) ou le respect de nos obligations légales.
            </p>
          </div>

          {/* Destinataires */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              5. Destinataires des données
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Vos données personnelles sont destinées uniquement à Rituel Beauté et ne sont 
              jamais vendues à des tiers. Elles peuvent être partagées avec :
            </p>
            <ul className="list-disc list-inside text-charcoal-light space-y-2 ml-4">
              <li>Notre prestataire de réservation en ligne (Planity)</li>
              <li>Notre hébergeur (DIGITAL VISION)</li>
              <li>Les autorités compétentes en cas d&apos;obligation légale</li>
            </ul>
          </div>

          {/* Durée de conservation */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              6. Durée de conservation
            </h2>
            <p className="text-charcoal-light leading-relaxed">
              Vos données personnelles sont conservées pendant une durée de 3 ans à compter 
              de votre dernière interaction avec nous. Passé ce délai, vos données seront 
              supprimées ou anonymisées.
            </p>
          </div>

          {/* Vos droits */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              7. Vos droits
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Conformément au RGPD, vous disposez des droits suivants concernant vos données 
              personnelles :
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "Droit d'accès", desc: "Obtenir une copie de vos données" },
                { title: "Droit de rectification", desc: "Corriger vos données inexactes" },
                { title: "Droit à l'effacement", desc: "Demander la suppression de vos données" },
                { title: "Droit à la limitation", desc: "Limiter le traitement de vos données" },
                { title: "Droit à la portabilité", desc: "Recevoir vos données dans un format structuré" },
                { title: "Droit d'opposition", desc: "Vous opposer au traitement de vos données" },
              ].map((right, index) => (
                <div key={index} className="bg-cream rounded-lg p-4">
                  <h4 className="font-semibold text-charcoal mb-1">{right.title}</h4>
                  <p className="text-charcoal-light text-sm">{right.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-charcoal-light leading-relaxed mt-4">
              Pour exercer ces droits, contactez-nous à : rituel.beaute42@gmail.com
            </p>
          </div>

          {/* Cookies */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              8. Cookies
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              Notre site utilise des cookies pour améliorer votre expérience de navigation. 
              Les cookies sont de petits fichiers texte stockés sur votre appareil.
            </p>
            <p className="text-charcoal-light leading-relaxed mb-4">
              <strong className="text-charcoal">Types de cookies utilisés :</strong>
            </p>
            <ul className="list-disc list-inside text-charcoal-light space-y-2 ml-4">
              <li><strong>Cookies essentiels :</strong> nécessaires au fonctionnement du site</li>
              <li><strong>Cookies analytiques :</strong> pour comprendre comment vous utilisez notre site</li>
            </ul>
            <p className="text-charcoal-light leading-relaxed mt-4">
              Vous pouvez gérer vos préférences de cookies via les paramètres de votre navigateur.
            </p>
          </div>

          {/* Sécurité */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              9. Sécurité des données
            </h2>
            <p className="text-charcoal-light leading-relaxed">
              Nous mettons en œuvre toutes les mesures techniques et organisationnelles 
              appropriées pour protéger vos données personnelles contre tout accès non autorisé, 
              modification, divulgation ou destruction. Notre site utilise le protocole HTTPS 
              pour sécuriser les échanges de données.
            </p>
          </div>

          {/* Réclamation */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              10. Réclamation
            </h2>
            <p className="text-charcoal-light leading-relaxed">
              Si vous estimez que le traitement de vos données personnelles constitue une 
              violation de vos droits, vous pouvez introduire une réclamation auprès de la 
              Commission Nationale de l&apos;Informatique et des Libertés (CNIL) : www.cnil.fr
            </p>
          </div>

          {/* Modification */}
          <div>
            <h2 className="text-2xl font-semibold text-charcoal mb-4">
              11. Modification de la politique
            </h2>
            <p className="text-charcoal-light leading-relaxed">
              Nous nous réservons le droit de modifier cette politique de confidentialité à 
              tout moment. Toute modification sera publiée sur cette page avec la date de 
              mise à jour.
            </p>
            <p className="text-charcoal-light leading-relaxed mt-4">
              <strong className="text-charcoal">Dernière mise à jour :</strong> Janvier 2026
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
