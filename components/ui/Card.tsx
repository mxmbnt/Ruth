import Image from "next/image";
import Link from "next/link";

interface CardProps {
  image: string;
  title: string;
  description?: string;
  href?: string;
  icon?: React.ReactNode;
}

export default function Card({
  image,
  title,
  description,
  href,
  icon,
}: CardProps) {
  const CardContent = () => (
    <>
      <div className="relative h-56 md:h-64 overflow-hidden rounded-t-2xl">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {icon && (
          <div className="absolute bottom-4 left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
            {icon}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-charcoal mb-2">{title}</h3>
        {description && (
          <p className="text-charcoal-light text-sm leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </>
  );

  const baseClasses =
    "group bg-white rounded-2xl shadow-card card-hover overflow-hidden transition-all duration-300";

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        <CardContent />
      </Link>
    );
  }

  return (
    <div className={baseClasses}>
      <CardContent />
    </div>
  );
}
