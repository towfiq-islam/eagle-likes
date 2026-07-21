import React from "react";

const HeroBackground = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* 1. Base deep gradient: black → dark navy → royal blue */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #050505 0%, #0a1428 35%, #0d1b3e 60%, #091530 100%)",
        }}
      />

      {/* 2. Center-top blue light burst */}
      <div
        className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[1000px] h-[800px]"
        style={{
          background:
            "radial-gradient(ellipse at center 30%, rgba(1, 170, 255, 0.3) 0%, rgba(1, 170, 255, 0.08) 35%, transparent 65%)",
        }}
      />

      {/* 3. Secondary ambient glow */}
      <div
        className="absolute top-1/3 left-1/3 w-2/3 h-1/2"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(1, 170, 255, 0.06) 0%, transparent 60%)",
        }}
      />

      {/* 4. Wireframe globe / network sphere on the right */}
      <div className="hidden md:block absolute right-[-40px] top-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-[0.25]">
        <svg
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer ring glow */}
          <circle
            cx="200"
            cy="200"
            r="185"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.15"
          />

          {/* Main outer circle */}
          <circle
            cx="200"
            cy="200"
            r="170"
            stroke="#01AAFF"
            strokeWidth="0.8"
            opacity="0.5"
          />

          {/* Inner ring */}
          <circle
            cx="200"
            cy="200"
            r="120"
            stroke="#01AAFF"
            strokeWidth="0.4"
            opacity="0.25"
          />

          {/* Latitude lines */}
          <ellipse
            cx="200"
            cy="200"
            rx="170"
            ry="28"
            stroke="#01AAFF"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <ellipse
            cx="200"
            cy="155"
            rx="158"
            ry="20"
            stroke="#01AAFF"
            strokeWidth="0.4"
            opacity="0.35"
          />
          <ellipse
            cx="200"
            cy="245"
            rx="158"
            ry="20"
            stroke="#01AAFF"
            strokeWidth="0.4"
            opacity="0.35"
          />
          <ellipse
            cx="200"
            cy="115"
            rx="120"
            ry="14"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.25"
          />
          <ellipse
            cx="200"
            cy="285"
            rx="120"
            ry="14"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.25"
          />

          {/* Longitude lines (front-facing curves) */}
          <path
            d="M 200 30 Q 110 110 200 200 Q 110 290 200 370"
            stroke="#01AAFF"
            strokeWidth="0.4"
            opacity="0.35"
          />
          <path
            d="M 200 30 Q 60 150 200 200 Q 60 250 200 370"
            stroke="#01AAFF"
            strokeWidth="0.4"
            opacity="0.3"
          />
          <path
            d="M 200 30 Q 290 110 200 200 Q 290 290 200 370"
            stroke="#01AAFF"
            strokeWidth="0.4"
            opacity="0.35"
          />
          <path
            d="M 200 30 Q 340 150 200 200 Q 340 250 200 370"
            stroke="#01AAFF"
            strokeWidth="0.4"
            opacity="0.3"
          />

          {/* Horizontal center axis (dashed) */}
          <line
            x1="30"
            y1="200"
            x2="370"
            y2="200"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.2"
            strokeDasharray="4 6"
          />

          {/* Vertical center axis (dashed) */}
          <line
            x1="200"
            y1="30"
            x2="200"
            y2="370"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.2"
            strokeDasharray="4 6"
          />

          {/* Connection nodes / data dots */}
          <circle cx="200" cy="200" r="3" fill="#01AAFF" opacity="0.8" />
          <circle cx="200" cy="155" r="1.5" fill="#01AAFF" opacity="0.5" />
          <circle cx="200" cy="245" r="1.5" fill="#01AAFF" opacity="0.5" />
          <circle cx="110" cy="200" r="1.5" fill="#01AAFF" opacity="0.5" />
          <circle cx="290" cy="200" r="1.5" fill="#01AAFF" opacity="0.5" />

          {/* Data connection dots - scattered */}
          <circle cx="130" cy="140" r="2" fill="#01AAFF" opacity="0.5" />
          <circle cx="270" cy="260" r="2" fill="#01AAFF" opacity="0.5" />
          <circle cx="270" cy="140" r="2" fill="#01AAFF" opacity="0.5" />
          <circle cx="130" cy="260" r="2" fill="#01AAFF" opacity="0.5" />
          <circle cx="160" cy="100" r="1.5" fill="#01AAFF" opacity="0.4" />
          <circle cx="240" cy="300" r="1.5" fill="#01AAFF" opacity="0.4" />

          {/* Subtle connection lines between nodes */}
          <line
            x1="130"
            y1="140"
            x2="200"
            y2="155"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.2"
          />
          <line
            x1="270"
            y1="260"
            x2="200"
            y2="245"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.2"
          />
          <line
            x1="270"
            y1="140"
            x2="200"
            y2="155"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.2"
          />
          <line
            x1="130"
            y1="260"
            x2="200"
            y2="245"
            stroke="#01AAFF"
            strokeWidth="0.3"
            opacity="0.2"
          />
          <line
            x1="130"
            y1="140"
            x2="200"
            y2="200"
            stroke="#01AAFF"
            strokeWidth="0.2"
            opacity="0.15"
          />
          <line
            x1="270"
            y1="260"
            x2="200"
            y2="200"
            stroke="#01AAFF"
            strokeWidth="0.2"
            opacity="0.15"
          />
        </svg>
      </div>

      {/* 5. Low-poly triangular mesh pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cdefs%3E%3Cpattern id='mesh' width='160' height='160' patternUnits='userSpaceOnUse'%3E%3Cpolygon points='80,0 160,50 100,160' fill='none' stroke='%2301AAFF' stroke-width='0.5' opacity='0.5'/%3E%3Cpolygon points='0,50 80,0 60,160' fill='none' stroke='%2301AAFF' stroke-width='0.5' opacity='0.5'/%3E%3Cpolygon points='80,0 160,160 100,160' fill='none' stroke='%2301AAFF' stroke-width='0.3' opacity='0.3'/%3E%3Cpolygon points='0,50 60,160 80,0' fill='none' stroke='%2301AAFF' stroke-width='0.3' opacity='0.3'/%3E%3Cpolygon points='160,50 160,160 100,160' fill='none' stroke='%2301AAFF' stroke-width='0.3' opacity='0.3'/%3E%3Cpolygon points='0,50 0,160 60,160' fill='none' stroke='%2301AAFF' stroke-width='0.3' opacity='0.3'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23mesh)'/%3E%3C/svg%3E")`,
          backgroundSize: "160px 160px",
        }}
      />

      {/* 6. Bottom vignette fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-2/5"
        style={{
          background:
            "linear-gradient(to top, #050505 0%, rgba(5,5,5,0.6) 40%, transparent 100%)",
        }}
      />

      {/* 7. Top vignette fade */}
      <div
        className="absolute top-0 left-0 right-0 h-1/4"
        style={{
          background:
            "linear-gradient(to bottom, #050505 0%, transparent 100%)",
        }}
      />
    </div>
  );
};

export default HeroBackground;
