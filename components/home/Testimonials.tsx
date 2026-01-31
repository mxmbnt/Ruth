import SectionTitle from "@/components/ui/SectionTitle";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const testimonials = [
  {
    name: "Marie L.",
    text: "Un vrai moment de bonheur ! Ruth prend le temps de vous écouter et de s'adapter à vos besoins. Le massage aux pierres chaudes est une merveille, je ressors légère à chaque fois.",
    rating: 5,
  },
  {
    name: "Nathalie P.",
    text: "Enfin un institut où l'on se sent comme chez soi ! L'ambiance est douce, Ruth est aux petits soins. Mon rendez-vous mensuel est devenu indispensable.",
    rating: 5,
  },
  {
    name: "Camille R.",
    text: "Première visite et déjà conquise. L'accueil est chaleureux, le cadre apaisant. Ruth est une vraie professionnelle qui aime son métier, ça se sent !",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${
            i < rating ? "text-gold" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <div>
      <SectionTitle
        subtitle="Témoignages"
        title="Elles ont testé, elles en parlent"
        description="Vos retours sont ma plus belle récompense."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <AnimateOnScroll key={index} animation="fade" delay={index * 0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-card card-hover h-full">
              <StarRating rating={testimonial.rating} />
              <p className="mt-6 text-charcoal-light leading-relaxed italic">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-taupe-light flex items-center justify-center">
                  <span className="font-semibold text-taupe-dark">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <span className="font-semibold text-charcoal">
                  {testimonial.name}
                </span>
              </div>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  );
}
