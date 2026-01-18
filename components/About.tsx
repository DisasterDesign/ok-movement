export default function About() {
  return (
    <section id="about" className="section-padding bg-black">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Placeholder */}
          <div className="order-2 lg:order-1">
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              {/* Image Placeholder */}
              <div className="relative border border-white/20 rounded-3xl overflow-hidden h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto border border-white/20 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="text-white/50 text-sm">תמונה אישית תתווסף בהמשך</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-white/70 font-medium mb-4">הסיפור שלי</span>
            <h2 className="text-3xl md:text-4xl font-heading text-white mb-6">
              מהנדסת בניין
              <br />
              <span className="text-white/70">לבניית גוף</span>
            </h2>

            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                התחלתי את דרכי כמהנדס בניין - מקצוע שלימד אותי להבין מערכות מורכבות,
                לזהות נקודות תורפה, ולבנות פתרונות יציבים ועמידים לאורך זמן.
              </p>

              <p>
                <strong className="text-white">כמו שבונים בית עם יסודות חזקים, כך בונים גוף.</strong>
                {' '}
                ההבנה הזו הובילה אותי לעולם התנועה - שם גיליתי שאותם עקרונות עובדים גם על הגוף האנושי.
              </p>

              <p>
                היום אני משלב את שתי התשוקות שלי: ההבנה ההנדסית של מערכות מורכבות
                עם הידע המעמיק על תנועה ושיקום. התוצאה? גישה ייחודית שעוזרת לאנשים
                לחזור לתנועה נכונה ולחיות ללא כאב.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <div className="text-3xl font-heading text-white">+</div>
                <div className="text-sm text-white/50">שנות ניסיון</div>
              </div>
              <div>
                <div className="text-3xl font-heading text-white">+</div>
                <div className="text-sm text-white/50">לקוחות מרוצים</div>
              </div>
              <div>
                <div className="text-3xl font-heading text-white">2</div>
                <div className="text-sm text-white/50">דרכי טיפול</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
