interface PricingItemProps {
  name: string;
  description?: string;
  price: string;
  duration?: string;
}

export default function PricingItem({
  name,
  description,
  price,
  duration,
}: PricingItemProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between py-4 border-b border-taupe-light/30 last:border-b-0 gap-2">
      <div className="flex-1">
        <h4 className="font-semibold text-charcoal text-lg">{name}</h4>
        {description && (
          <p className="text-charcoal-light text-sm italic mt-1">
            {description}
          </p>
        )}
        {duration && (
          <span className="text-taupe text-sm mt-1 inline-block">
            {duration}
          </span>
        )}
      </div>
      <div className="sm:text-right">
        <span className="text-xl font-semibold text-gold">{price}</span>
      </div>
    </div>
  );
}
