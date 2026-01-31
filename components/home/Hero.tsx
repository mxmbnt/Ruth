import Button from "@/components/ui/Button";

const PLANITY_URL = "https://www.planity.com";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark/60 via-charcoal-dark/40 to-charcoal-dark/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="font-script text-gold text-4xl md:text-5xl lg:text-6xl block mb-4 animate-fade-in">
          Bienvenue chez
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 tracking-tight animate-fade-in-delay-1">
          Rituel Beauté
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-delay-2">
          Votre parenthèse bien-être à Roche la Molière. Accordez-vous un moment 
          rien qu&apos;à vous, dans un cocon de douceur où chaque soin devient 
          une invitation au lâcher-prise.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-3">
          <Button href="/prestations" variant="gold">
            Découvrir nos soins
          </Button>
          <Button href={PLANITY_URL} external variant="outline" className="border-white text-white hover:bg-white hover:text-charcoal">
            Prendre rendez-vous
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/70"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
