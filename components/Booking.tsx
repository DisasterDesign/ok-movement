'use client';

export default function Booking() {
  const handleBookingClick = (type: string) => {
    alert(`כאן יפתח יומן Calendly לקביעת ${type === 'studio' ? 'פגישה בסטודיו' : 'פגישת זום'} ותשלום`);
  };

  return (
    <section id="booking" className="section-padding bg-black">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-white/70 font-medium mb-4">קביעת תור</span>
          <h2 className="text-3xl md:text-4xl font-heading text-white mb-4">
            מוכן/ה להתחיל?
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            בחר/י סוג פגישה וזמן שמתאים לך. הכל פשוט ומהיר.
          </p>
        </div>

        {/* Demo Calendar Container */}
        <div className="max-w-3xl mx-auto border border-white/20 rounded-3xl overflow-hidden">
          {/* Calendar Header */}
          <div className="bg-white text-black p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">יומן קביעת תורים</h3>
            <p className="text-black/70 text-sm">בחר/י סוג פגישה</p>
          </div>

          {/* Calendar Body - Demo */}
          <div className="p-8">
            {/* Event Types */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => handleBookingClick('studio')}
                className="p-6 border border-white/20 rounded-2xl hover:border-white/40 transition-colors text-right group"
              >
                <div className="flex items-center justify-between mb-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="text-white/0 group-hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </span>
                </div>
                <h4 className="font-semibold text-white mb-1">טיפול בסטודיו</h4>
                <p className="text-sm text-white/50">60 דקות | אשקלון</p>
              </button>

              <button
                onClick={() => handleBookingClick('zoom')}
                className="p-6 border border-white/20 rounded-2xl hover:border-white/40 transition-colors text-right group"
              >
                <div className="flex items-center justify-between mb-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span className="text-white/0 group-hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </span>
                </div>
                <h4 className="font-semibold text-white mb-1">טיפול בזום</h4>
                <p className="text-sm text-white/50">60 דקות | אונליין</p>
              </button>
            </div>

            {/* Demo Calendar Grid */}
            <div className="border border-white/20 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-4">
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <h4 className="font-semibold text-white">ינואר 2026</h4>
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              </div>

              {/* Days of Week */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'].map((day) => (
                  <div key={day} className="text-center text-sm text-white/50 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days - Demo */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                  <button
                    key={day}
                    className={`py-3 text-center rounded-lg transition-colors ${
                      day === 18
                        ? 'bg-white text-black'
                        : day > 18
                        ? 'hover:bg-white/10 text-white'
                        : 'text-white/30 cursor-not-allowed'
                    }`}
                    disabled={day < 18}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {/* Demo Note */}
            <div className="mt-6 p-4 border border-white/10 rounded-xl text-center">
              <p className="text-white/50 text-sm">
                * היומן יחובר לאחר אישור העיצוב - Calendly עם אפשרות תשלום
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
