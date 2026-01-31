import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const services = [
  {
    title: "Massages",
    description:
      "Évacuez les tensions du quotidien. Relaxant, pierres chaudes ou californien — trouvez votre bulle de sérénité.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800",
    href: "/prestations/massages",
    icon: (
      <svg
        className="w-6 h-6 text-taupe"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
  {
    title: "Soins du Visage",
    description:
      "Révélez l'éclat de votre peau. Des soins sur-mesure adaptés à vos besoins pour un teint lumineux.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800",
    href: "/prestations/visage",
    icon: (
      <svg
        className="w-6 h-6 text-taupe"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Épilations",
    description:
      "Une peau douce en toute saison. Techniques douces et cires de qualité pour un confort optimal.",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800",
    href: "/prestations/epilations",
    icon: (
      <svg
        className="w-6 h-6 text-taupe"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
  },
  {
    title: "Onglerie",
    description:
      "Des mains et des pieds impeccables. Manucure, pédicure et vernis semi-permanent longue tenue.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800",
    href: "/prestations/ongles",
    icon: (
      <svg
        className="w-6 h-6 text-taupe"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
        />
      </svg>
    ),
  },
];

export default function ServicesPreview() {
  return (
    <div>
      <SectionTitle
        subtitle="Mes Prestations"
        title="Des soins pensés pour vous"
        description="Massages, soins du visage, épilations ou onglerie — chaque prestation est réalisée avec passion et savoir-faire pour sublimer votre beauté naturelle."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {services.map((service, index) => (
          <AnimateOnScroll key={service.title} animation="fade" delay={index * 0.1}>
            <Card
              image={service.image}
              title={service.title}
              description={service.description}
              href={service.href}
              icon={service.icon}
            />
          </AnimateOnScroll>
        ))}
      </div>

      <AnimateOnScroll animation="fade" delay={0.4}>
        <div className="text-center">
          <Button href="/prestations" variant="outline">
            Voir tous nos soins
          </Button>
        </div>
      </AnimateOnScroll>
    </div>
  );
}
