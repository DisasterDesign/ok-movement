'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mousePixelPosition, setMousePixelPosition] = useState({ x: 0, y: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    let rafId: number;
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;

      // Use requestAnimationFrame for smoother updates
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePosition({ x, y });
        setMousePixelPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      });
    };

    const hero = heroRef.current;
    hero?.addEventListener('mousemove', handleMouseMove);
    return () => {
      hero?.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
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
      {/* Video Background - Full Screen with Parallax */}
      <div
        className="absolute inset-[-5%] w-[110%] h-[110%] will-change-transform transition-transform duration-100 ease-out"
        style={getTransform(-20, -15)}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/hero_v2-compressed.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Animated Grid Lines Overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Base horizontal lines */}
        <div
          className="absolute inset-0 animate-grid-horizontal"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 19px,
              rgba(0, 100, 255, 0.25) 19px,
              rgba(0, 100, 255, 0.25) 20px
            )`,
          }}
        />
        {/* Base vertical lines */}
        <div
          className="absolute inset-0 animate-grid-vertical"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 19px,
              rgba(0, 100, 255, 0.25) 19px,
              rgba(0, 100, 255, 0.25) 20px
            )`,
          }}
        />
        {/* Glowing grid lines near cursor */}
        {!isTouchDevice && (
          <div
            className="absolute inset-0"
            style={{
              willChange: 'mask-image',
              backgroundImage: `
                repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(100, 180, 255, 0.9) 19px, rgba(100, 180, 255, 0.9) 20px),
                repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(100, 180, 255, 0.9) 19px, rgba(100, 180, 255, 0.9) 20px)
              `,
              maskImage: `radial-gradient(circle 120px at ${mousePixelPosition.x}px ${mousePixelPosition.y}px, black 0%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(circle 120px at ${mousePixelPosition.x}px ${mousePixelPosition.y}px, black 0%, transparent 100%)`,
            }}
          />
        )}
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Vignette Effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 50% at center, transparent 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.95) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-custom min-h-screen flex flex-col justify-center items-center px-4 md:px-8">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-white/30 text-white px-4 py-2 mb-8">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span className="text-sm font-light">סטודיו באשקלון + טיפול בזום</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading text-white text-center leading-tight mb-6">
          לחיות בגוף
          <br />
          <span className="text-white/70">שעובד בשבילך</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-white/70 text-center leading-relaxed font-light mb-12 max-w-lg">
          טיפול תנועתי מותאם אישית
          <br />
          מבית מהנדס בניין ומומחה לתנועה
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/booking" className="bg-black text-white border border-white text-lg px-8 py-4 transition-all hover:-translate-y-2 hover:shadow-[0px_8px_0px_#808080] text-center">
            קביעת טיפול
          </Link>
          <Link href="/booking" className="bg-white text-black border border-white text-lg px-8 py-4 transition-all hover:-translate-y-2 hover:shadow-[0px_8px_0px_#808080] text-center">
            קביעת תור און ליין
          </Link>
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
