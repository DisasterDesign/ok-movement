'use client';

export default function Services() {
  const handleBookingClick = (type: string) => {
    alert(`כאן יפתח יומן Calendly לקביעת ${type === 'studio' ? 'פגישה בסטודיו' : 'פגישת זום'} ותשלום`);
  };

  const services = [
    {
      id: 'studio',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'טיפול בסטודיו',
      subtitle: 'פגישה אישית באשקלון',
      description: 'פגישה אישית 1 על 1 בסטודיו הביתי באשקלון. סביבה שקטה ונעימה עם כל הציוד הנדרש לטיפול מקיף.',
      features: [
        'התאמה אישית מלאה',
        'ציוד מקצועי',
        'מעקב התקדמות',
        'תוכנית עבודה לבית',
      ],
      cta: 'לקביעת תור בסטודיו',
    },
    {
      id: 'zoom',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      title: 'טיפול בזום',
      subtitle: 'מכל מקום בעולם',
      description: 'טיפול מרחוק באמצעות זום. אידיאלי למי שלא באזור או מעדיף את הנוחות של הבית.',
      features: [
        'גמישות מלאה',
        'ללא נסיעה',
        'הדרכה ויזואלית',
        'הקלטה לתרגול עצמי',
      ],
      cta: 'לקביעת תור בזום',
    },
  ];

  return (
    <section id="services" className="section-padding bg-black">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-white/70 font-medium mb-4">השירותים שלי</span>
          <h2 className="text-3xl md:text-4xl font-heading text-white mb-4">
            בחר/י את הדרך שמתאימה לך
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            שני אופציות לטיפול - בחר/י את מה שנוח לך. באותה הגישה ואותה האיכות.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className="border border-white/20 rounded-3xl p-8 transition-colors hover:border-white/40"
            >
              {/* Icon */}
              <div className="w-16 h-16 border border-white/20 rounded-2xl flex items-center justify-center text-white mb-6">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-heading text-white mb-2">{service.title}</h3>
              <p className="text-white/70 font-medium mb-4">{service.subtitle}</p>

              {/* Description */}
              <p className="text-white/70 mb-6 leading-relaxed">{service.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-white/70">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => handleBookingClick(service.id)}
                className="w-full btn-primary"
              >
                {service.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center mt-8 text-white/50 text-sm">
          * המחיר יימסר בפנייה אישית
        </p>
      </div>
    </section>
  );
}
