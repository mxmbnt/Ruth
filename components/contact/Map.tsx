export default function Map() {
  return (
    <div className="relative w-full h-[400px] rounded-2xl overflow-hidden bg-taupe-light/30">
      {/* Google Maps Embed - Roche la Molière */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2783.8076714774847!2d4.3847!3d45.4319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f5a9c8c8c8c8c8%3A0x0!2s21%20Rue%20du%20Vercors%2C%2042230%20Roche-la-Moli%C3%A8re!5e0!3m2!1sfr!2sfr!4v1704000000000!5m2!1sfr!2sfr"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Localisation Rituel Beauté"
        className="grayscale hover:grayscale-0 transition-all duration-500"
      />
      
      {/* Overlay card with address */}
      <div className="absolute bottom-4 left-4 bg-white rounded-xl p-4 shadow-lg max-w-xs">
        <h4 className="font-semibold text-charcoal mb-1">Rituel Beauté</h4>
        <p className="text-sm text-charcoal-light">
          21 rue du Vercors, 42230 Roche la Molière
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=21+rue+du+Vercors+42230+Roche+la+Moliere"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-gold hover:text-gold-dark mt-2 transition-colors"
        >
          Ouvrir dans Google Maps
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
    </div>
  );
}
