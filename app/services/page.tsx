'use client';

import PageHero from '@/components/PageHero';
import Link from 'next/link';

export default function ServicesPage() {
  const handleBookingClick = (type: string) => {
    alert(`כאן יפתח יומן Calendly לקביעת ${type === 'studio' ? 'פגישה בסטודיו' : 'פגישת זום'} ותשלום`);
  };

  const services = [
    {
      id: 'studio',
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'טיפול בסטודיו',
      subtitle: 'פגישה אישית באשקלון',
      description: 'פגישה אישית 1 על 1 בסטודיו הביתי באשקלון. סביבה שקטה ונעימה עם כל הציוד הנדרש לטיפול מקיף ומותאם אישית.',
      features: [
        'התאמה אישית מלאה לצרכים שלך',
        'ציוד מקצועי ומגוון',
        'סביבה שקטה ונעימה',
        'מעקב התקדמות מסודר',
        'תוכנית עבודה לבית',
        'גמישות בתיאום מועדים',
      ],
      ideal: 'מתאים למי שגר/ה באזור אשקלון והדרום, או שמעדיף/ה מפגש פיזי עם טיפול מעשי.',
    },
    {
      id: 'zoom',
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      title: 'טיפול בזום',
      subtitle: 'מכל מקום בעולם',
      description: 'טיפול מרחוק באמצעות זום. אותה איכות, אותה תשומת לב, עם הנוחות של הבית שלך.',
      features: [
        'גמישות מלאה במיקום',
        'ללא צורך בנסיעה',
        'הדרכה ויזואלית מפורטת',
        'הקלטה לתרגול עצמי (לפי בקשה)',
        'מתאים לכל שעה',
        'אפשרות למפגשים קצרים יותר',
      ],
      ideal: 'מתאים למי שלא באזור, לעובדים עם לו"ז צפוף, או שפשוט מעדיף/ה את הנוחות של הבית.',
    },
  ];

  const faqs = [
    {
      question: 'כמה זמן נמשכת פגישה?',
      answer: 'פגישה סטנדרטית נמשכת כ-60 דקות. בפגישה הראשונה נקדיש זמן נוסף להכרות ולהבנת המצב שלך.',
    },
    {
      question: 'כמה פגישות צריך?',
      answer: 'זה משתנה מאדם לאדם. חלק מרגישים שיפור כבר אחרי פגישה אחת, אחרים צריכים תהליך ארוך יותר. בפגישה הראשונה נבנה תוכנית מותאמת.',
    },
    {
      question: 'מה צריך להביא/להכין?',
      answer: 'לסטודיו - בגדים נוחים לתנועה. לזום - מקום שקט עם מספיק מרחב לתנועה, ומצלמה שרואה את כל הגוף.',
    },
    {
      question: 'האם יש מדיניות ביטולים?',
      answer: 'כן, אפשר לבטל עד 24 שעות לפני הפגישה. ביטול מאוחר יותר יחויב בתשלום מלא.',
    },
  ];

  return (
    <>
      <PageHero
        title="השירותים שלי"
        subtitle="שתי דרכים לעבוד יחד - בחר/י את מה שמתאים לך"
      />

      {/* Services */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg border border-sand"
              >
                {/* Icon */}
                <div className="w-20 h-20 bg-olive/10 rounded-2xl flex items-center justify-center text-olive mb-6">
                  {service.icon}
                </div>

                {/* Title */}
                <h2 className="text-3xl font-heading text-earth mb-2">{service.title}</h2>
                <p className="text-olive font-medium mb-4">{service.subtitle}</p>

                {/* Description */}
                <p className="text-earth/70 mb-6 leading-relaxed">{service.description}</p>

                {/* Features */}
                <h3 className="font-semibold text-earth mb-4">מה כולל:</h3>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-earth/80">
                      <svg className="w-5 h-5 text-olive flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Ideal For */}
                <div className="bg-sand/50 rounded-xl p-4 mb-6">
                  <p className="text-sm text-earth/70">
                    <span className="font-medium text-earth">למי מתאים? </span>
                    {service.ideal}
                  </p>
                </div>

                {/* CTA */}
                <button
                  onClick={() => handleBookingClick(service.id)}
                  className="w-full btn-primary text-lg py-4"
                >
                  לקביעת תור
                </button>
              </div>
            ))}
          </div>

          {/* Price Note */}
          <p className="text-center mt-8 text-earth/50">
            * המחיר יימסר בפנייה אישית
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-sand/50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-olive font-medium mb-4">שאלות נפוצות</span>
              <h2 className="text-3xl md:text-4xl font-heading text-earth">
                יש שאלות?
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="font-semibold text-earth mb-2">{faq.question}</h3>
                  <p className="text-earth/70">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-earth/70 mb-4">יש שאלה שלא מופיעה כאן?</p>
              <Link href="/contact" className="btn-secondary">
                שאל/י אותי
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-olive text-cream">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading mb-4">
            מוכן/ה להתחיל?
          </h2>
          <p className="text-cream/80 text-lg mb-8 max-w-xl mx-auto">
            קבע/י פגישה ראשונה ונתחיל לעבוד על הגוף שלך.
          </p>
          <Link href="/booking" className="bg-white text-black border border-black px-8 py-4 font-medium text-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-[0px_8px_0px_#808080] inline-block">
            לקביעת תור
          </Link>
        </div>
      </section>
    </>
  );
}
