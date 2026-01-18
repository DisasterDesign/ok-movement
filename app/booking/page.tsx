'use client';

import PageHero from '@/components/PageHero';
import Link from 'next/link';

export default function BookingPage() {
  const handleBookingClick = (type: string) => {
    alert(`כאן יפתח יומן Calendly לקביעת ${type === 'studio' ? 'פגישה בסטודיו' : 'פגישת זום'} ותשלום`);
  };

  return (
    <>
      <PageHero
        title="קביעת תור"
        subtitle="בחר/י את סוג הפגישה וזמן שמתאים לך"
      />

      {/* Booking Section */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Demo Calendar Container */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* Calendar Header */}
              <div className="bg-olive text-cream p-8 text-center">
                <h2 className="text-2xl font-heading mb-2">יומן קביעת תורים</h2>
                <p className="text-cream/80">בחר/י סוג פגישה ומועד</p>
              </div>

              {/* Calendar Body */}
              <div className="p-8">
                {/* Step 1: Choose Type */}
                <div className="mb-8">
                  <h3 className="font-semibold text-earth mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-olive text-cream rounded-full flex items-center justify-center text-sm">1</span>
                    בחר/י סוג פגישה
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => handleBookingClick('studio')}
                      className="p-6 border-2 border-sand rounded-2xl hover:border-olive transition-all text-right group hover:shadow-md"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <svg className="w-8 h-8 text-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <svg className="w-5 h-5 text-olive opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </div>
                      <h4 className="font-semibold text-earth text-lg mb-1">טיפול בסטודיו</h4>
                      <p className="text-sm text-earth/60">60 דקות | אשקלון</p>
                    </button>

                    <button
                      onClick={() => handleBookingClick('zoom')}
                      className="p-6 border-2 border-sand rounded-2xl hover:border-olive transition-all text-right group hover:shadow-md"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <svg className="w-8 h-8 text-olive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <svg className="w-5 h-5 text-olive opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </div>
                      <h4 className="font-semibold text-earth text-lg mb-1">טיפול בזום</h4>
                      <p className="text-sm text-earth/60">60 דקות | אונליין</p>
                    </button>
                  </div>
                </div>

                {/* Step 2: Calendar Demo */}
                <div className="mb-8">
                  <h3 className="font-semibold text-earth mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-sand text-earth rounded-full flex items-center justify-center text-sm">2</span>
                    בחר/י תאריך ושעה
                  </h3>

                  <div className="border border-sand rounded-2xl p-6">
                    {/* Month Header */}
                    <div className="flex items-center justify-between mb-6">
                      <button className="p-2 hover:bg-sand rounded-lg transition-colors">
                        <svg className="w-5 h-5 text-earth" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                      <h4 className="font-semibold text-earth text-lg">ינואר 2026</h4>
                      <button className="p-2 hover:bg-sand rounded-lg transition-colors">
                        <svg className="w-5 h-5 text-earth" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                    </div>

                    {/* Days of Week */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'].map((day) => (
                        <div key={day} className="text-center text-sm text-earth/50 py-2 font-medium">
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1">
                      {/* Empty cells for alignment */}
                      {[...Array(3)].map((_, i) => (
                        <div key={`empty-${i}`} className="py-3" />
                      ))}
                      {/* Days */}
                      {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                        <button
                          key={day}
                          className={`py-3 text-center rounded-xl transition-all ${
                            day === 18
                              ? 'bg-olive text-cream font-medium'
                              : day > 18
                              ? 'hover:bg-olive/10 text-earth'
                              : 'text-earth/30 cursor-not-allowed'
                          }`}
                          disabled={day < 18}
                        >
                          {day}
                        </button>
                      ))}
                    </div>

                    {/* Time Slots Demo */}
                    <div className="mt-6 pt-6 border-t border-sand">
                      <p className="text-sm text-earth/60 mb-3">שעות פנויות ב-18 בינואר:</p>
                      <div className="flex flex-wrap gap-2">
                        {['09:00', '10:30', '12:00', '14:00', '16:00', '18:00'].map((time) => (
                          <button
                            key={time}
                            className="px-4 py-2 border border-sand rounded-lg hover:border-olive hover:bg-olive/5 transition-colors text-sm"
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Demo Note */}
                <div className="p-4 bg-clay/10 rounded-xl text-center">
                  <p className="text-earth/70 text-sm">
                    * זהו מצב הדגמה. היומן האמיתי יחובר לאחר אישור העיצוב (Calendly עם אפשרות תשלום)
                  </p>
                </div>
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="w-12 h-12 bg-olive/10 rounded-xl flex items-center justify-center text-olive mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-earth mb-2">משך הפגישה</h3>
                <p className="text-sm text-earth/70">60 דקות</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="w-12 h-12 bg-olive/10 rounded-xl flex items-center justify-center text-olive mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-earth mb-2">תשלום</h3>
                <p className="text-sm text-earth/70">מאובטח בעת ההרשמה</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="w-12 h-12 bg-olive/10 rounded-xl flex items-center justify-center text-olive mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-earth mb-2">ביטול</h3>
                <p className="text-sm text-earth/70">עד 24 שעות מראש</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Alternative */}
      <section className="section-padding bg-sand/50">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-heading text-earth mb-4">
            מעדיף/ה לתאם ישירות?
          </h2>
          <p className="text-earth/70 mb-6">
            אפשר גם ליצור קשר בוואטסאפ או בטלפון
          </p>
          <Link href="/contact" className="btn-secondary">
            צור קשר
          </Link>
        </div>
      </section>
    </>
  );
}
