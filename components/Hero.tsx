'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePosition({ x, y });
    };

    const hero = heroRef.current;
    hero?.addEventListener('mousemove', handleMouseMove);
    return () => hero?.removeEventListener('mousemove', handleMouseMove);
  }, [isTouchDevice]);

  const getTransform = (xMultiplier: number, yMultiplier: number) => {
    if (isTouchDevice) return {};
    return {
      transform: `translate3d(${mousePosition.x * xMultiplier}px, ${mousePosition.y * yMultiplier}px, 0)`,
    };
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-black"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Video Background with Parallax */}
      <div
        className="absolute inset-0 flex items-center justify-center will-change-transform transition-transform duration-100 ease-out"
        style={getTransform(-30, -20)}
      >
        <video
          autoPlay
          muted
          playsInline
          className="w-[90%] h-[90%] object-cover rounded-lg"
        >
          <source src="/hero-compressed.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content - Split Layout */}
      <div className="relative z-10 container-custom min-h-screen flex items-center px-4 md:px-8">
        <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-center gap-8 py-20">

          {/* Right Side - CTA (appears first in RTL) */}
          <div
            className="flex flex-col gap-4 items-center md:items-end order-2 md:order-1 md:-translate-x-[80px]"
          >
            <Link href="/booking" className="bg-black text-white border border-white text-lg px-8 py-4 transition-all hover:-translate-y-2 hover:shadow-[0px_8px_0px_#808080]">
              קביעת טיפול
            </Link>
            <Link href="/booking" className="bg-black text-white border border-white text-lg px-8 py-4 transition-all hover:-translate-y-2 hover:shadow-[0px_8px_0px_#808080]">
              קביעת תור און ליין
            </Link>
          </div>

          {/* Left Side - Text (appears second in RTL) */}
          <div
            className="max-w-md text-center md:text-right order-1 md:order-2 md:-translate-x-[60px]"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 border border-white/20 text-white px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-sm font-light">סטודיו באשקלון + טיפול בזום</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-white leading-tight mb-4">
              לחיות בגוף
              <br />
              <span className="text-white/70">שעובד בשבילך</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-white/70 leading-relaxed font-light">
              טיפול תנועתי מותאם אישית
              <br />
              מבית מהנדס בניין ומומחה לתנועה
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
