import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'אודות',
  description: 'הסיפור של עודד כחלון - מהנדס בניין שהפך למומחה תנועה. גישה ייחודית לטיפול תנועתי.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="הסיפור שלי"
        subtitle="מהנדס בניין שמצא את דרכו לעולם התנועה"
      />

      {/* Main Content */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Image Placeholder */}
            <div className="order-2 lg:order-1">
              <div className="sticky top-24">
                <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
                  {/* Decorative Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-olive/20 to-clay/20 rounded-3xl transform rotate-3" />

                  {/* Image Placeholder */}
                  <div className="relative bg-sand rounded-3xl overflow-hidden shadow-xl h-full flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto bg-olive/10 rounded-full flex items-center justify-center mb-4">
                        <svg className="w-16 h-16 text-olive/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <p className="text-earth/50 text-sm">תמונה אישית תתווסף בהמשך</p>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
                  <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                    <div className="text-2xl font-heading text-olive">+</div>
                    <div className="text-xs text-earth/60">שנות ניסיון</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                    <div className="text-2xl font-heading text-olive">+</div>
                    <div className="text-xs text-earth/60">לקוחות</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                    <div className="text-2xl font-heading text-olive">2</div>
                    <div className="text-xs text-earth/60">דרכי טיפול</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-2xl font-heading text-earth mb-6">
                  מהנדסת בניין לבניית גוף
                </h2>

                <div className="space-y-6 text-earth/80 leading-relaxed">
                  <p>
                    התחלתי את דרכי כמהנדס בניין - מקצוע שלימד אותי להבין מערכות מורכבות,
                    לזהות נקודות תורפה, ולבנות פתרונות יציבים ועמידים לאורך זמן.
                  </p>

                  <p>
                    כל יום הסתכלתי על מבנים, ניתחתי כוחות, הבנתי איך עומסים מתפזרים
                    במערכת שלמה. ואז יום אחד הבנתי - הגוף האנושי עובד בדיוק באותו אופן.
                  </p>

                  <blockquote className="border-r-4 border-olive pr-4 my-8 text-xl font-medium text-earth">
                    &ldquo;כמו שבונים בית עם יסודות חזקים, כך בונים גוף&rdquo;
                  </blockquote>

                  <p>
                    ההבנה הזו הובילה אותי לעולם התנועה - שם גיליתי שאותם עקרונות שלמדתי
                    בהנדסה עובדים גם על הגוף האנושי: יציבות, איזון, חלוקת עומסים נכונה,
                    ושימוש יעיל בכל חלקי המערכת.
                  </p>

                  <h3 className="text-xl font-heading text-earth mt-8 mb-4">
                    הגישה שלי
                  </h3>

                  <p>
                    אני לא מטפל רק בסימפטום - אני מחפש את השורש. כמו מהנדס שמנתח מבנה,
                    אני מנתח את דפוסי התנועה שלך, מזהה איפה יש חוסר איזון, ובונה תוכנית
                    שמתקנת את הבעיה מהיסוד.
                  </p>

                  <p>
                    הייחודיות שלי היא בשילוב בין הראייה ההנדסית-מערכתית לבין הידע המעמיק
                    על תנועת הגוף. זה מאפשר לי לראות דברים שאחרים מפספסים, ולתת פתרונות
                    שעובדים לטווח ארוך.
                  </p>

                  <h3 className="text-xl font-heading text-earth mt-8 mb-4">
                    מה תקבל/י בעבודה איתי
                  </h3>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-olive mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>הבנה מעמיקה של הגוף שלך ודפוסי התנועה</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-olive mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>תוכנית מותאמת אישית לצרכים שלך</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-olive mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>כלים ותרגילים שתוכל/י להמשיך לבד</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-olive mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>ליווי ותמיכה לאורך כל הדרך</span>
                    </li>
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-12 p-6 bg-olive/10 rounded-2xl">
                  <h3 className="text-xl font-heading text-earth mb-3">
                    רוצה לשמוע עוד?
                  </h3>
                  <p className="text-earth/70 mb-4">
                    אשמח להכיר ולשמוע על מה שאת/ה עובר/ת.
                  </p>
                  <Link href="/contact" className="btn-primary inline-block">
                    בוא/י נדבר
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
