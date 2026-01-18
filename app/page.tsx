import Hero from '@/components/Hero';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Hero />

      {/* Services Summary */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block text-white/70 font-medium mb-4">השירותים</span>
            <h2 className="text-3xl md:text-4xl font-heading text-white mb-4">
              בחר/י את הדרך שמתאימה לך
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Studio Card */}
            <div className="border border-white/20 rounded-2xl p-6 transition-colors hover:border-white/40">
              <div className="w-12 h-12 border border-white/20 rounded-xl flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">טיפול בסטודיו</h3>
              <p className="text-white/70 mb-4">פגישה אישית 1 על 1 בסטודיו באשקלון</p>
              <Link href="/services" className="text-white font-medium hover:underline">
                פרטים נוספים ←
              </Link>
            </div>

            {/* Zoom Card */}
            <div className="border border-white/20 rounded-2xl p-6 transition-colors hover:border-white/40">
              <div className="w-12 h-12 border border-white/20 rounded-xl flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">טיפול בזום</h3>
              <p className="text-white/70 mb-4">טיפול מרחוק מכל מקום בעולם</p>
              <Link href="/services" className="text-white font-medium hover:underline">
                פרטים נוספים ←
              </Link>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link href="/services" className="btn-secondary">
              לכל השירותים
            </Link>
          </div>
        </div>
      </section>

      {/* About Summary */}
      <section className="section-padding bg-black border-t border-white/10">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-white/70 font-medium mb-4">אודות</span>
            <h2 className="text-3xl md:text-4xl font-heading text-white mb-6">
              מהנדס בניין שהפך למומחה תנועה
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              כמו שבונים בית עם יסודות חזקים, כך בונים גוף. הרקע שלי בהנדסה
              נותן לי הבנה ייחודית של מערכות מורכבות - כולל הגוף האנושי.
            </p>
            <Link href="/about" className="btn-primary">
              הסיפור המלא
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-white text-black">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading mb-4">
            מוכן/ה להתחיל?
          </h2>
          <p className="text-black/70 text-lg mb-8 max-w-xl mx-auto">
            הצעד הראשון הוא תמיד הקשה ביותר. בוא/י נעשה אותו ביחד.
          </p>
          <Link href="/booking" className="bg-white text-black border border-black px-8 py-4 font-medium text-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-[0px_8px_0px_#808080] inline-block">
            קביעת פגישה ראשונה
          </Link>
        </div>
      </section>
    </>
  );
}
