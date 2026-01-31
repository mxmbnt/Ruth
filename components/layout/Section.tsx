interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: "cream" | "white" | "dark" | "gold";
}

const backgroundClasses = {
  cream: "bg-cream",
  white: "bg-white",
  dark: "bg-charcoal-dark text-white",
  gold: "bg-gold text-charcoal-dark",
};

export default function Section({
  children,
  className = "",
  id,
  background = "cream",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section-padding ${backgroundClasses[background]} ${className}`}
    >
      <div className="container-custom">{children}</div>
    </section>
  );
}
