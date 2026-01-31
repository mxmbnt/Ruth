const contactDetails = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    title: "Adresse",
    content: "21 rue du Vercors",
    subcontent: "42230 Roche la Molière",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Email",
    content: "rituel.beaute42@gmail.com",
    link: "mailto:rituel.beaute42@gmail.com",
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      {contactDetails.map((detail, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 text-gold">
            {detail.icon}
          </div>
          <div>
            <h3 className="font-semibold text-charcoal mb-1">{detail.title}</h3>
            {detail.link ? (
              <a
                href={detail.link}
                className="text-charcoal-light hover:text-gold transition-colors"
              >
                {detail.content}
              </a>
            ) : (
              <>
                <p className="text-charcoal-light">{detail.content}</p>
                {detail.subcontent && (
                  <p className="text-charcoal-light">{detail.subcontent}</p>
                )}
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
