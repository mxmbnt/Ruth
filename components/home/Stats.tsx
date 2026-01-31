"use client";

import { useEffect, useState, useRef } from "react";

const stats = [
  {
    value: 10,
    suffix: "+",
    label: "Années d'expérience",
  },
  {
    value: 500,
    suffix: "+",
    label: "Clientes satisfaites",
  },
  {
    value: 100,
    suffix: "%",
    label: "Avis positifs",
  },
  {
    value: 1500,
    suffix: "+",
    label: "Soins réalisés",
  },
];

function CountUp({ end, suffix, duration = 2000 }: { end: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [hasStarted, end, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* Left side - Title */}
      <div>
        <span className="font-script text-3xl md:text-4xl text-gold block mb-3">
          Notre Institut
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal leading-tight mb-6">
          <span className="font-script text-gold">Rituel Beauté</span> votre
          <br />institut de beauté
        </h2>
        <p className="text-charcoal-light leading-relaxed text-lg">
          Depuis plus de 10 ans, nous nous dédions à sublimer votre beauté naturelle 
          et à vous offrir des moments de détente exceptionnels. Chez nous, chaque 
          cliente est unique et mérite une attention particulière.
        </p>
      </div>

      {/* Right side - Stats Grid */}
      <div className="grid grid-cols-2 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center lg:text-left">
            <span className="text-4xl md:text-5xl lg:text-6xl font-semibold text-taupe-dark block mb-2">
              <CountUp end={stat.value} suffix={stat.suffix} />
            </span>
            <span className="text-charcoal-light text-sm md:text-base">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
