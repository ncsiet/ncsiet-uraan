import React from "react";

export default function LoopingStrip({
  words = ["Innovation", "Technology", "Science", "Research", "Development"],
  speed = 60, // seconds for one full loop (lower = faster)
  className = "",
}) {
  // Build the repeated content: WORD  +  WORD  +  WORD ...
  const content = words
    .map((w) => ` ${w} `)
    .map((w, i) => (
      <span key={i} className="inline-flex my-8 items-center whitespace-nowrap text-2xl sm:text-2xl md:text-5xl text-green-950 font-semibold">
        <span>{w.trim()}</span>
        {/* big plus separator */}
        <span aria-hidden className="mx-6 text-5xl sm:text-7xl text-green-600 opacity-70">+</span>
      </span>
    ));

  // We'll render two copies of the track for a smooth loop
  const trackStyle = {
    // CSS variable used in the style block below to control animation duration
    ["--loop-duration"]: `${speed}s`,
  };

  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden={false}>
      {/* Scoped styles for the marquee animation. This keeps the file self-contained. */}
      <style>{`
        .looping-strip-track { display: inline-flex; align-items: center; }

        /* marquee animation: translateX from 0 to -50% (since we duplicate content) */
        @keyframes loopMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* track container that animates */
        .looping-strip-anim {
          display: inline-flex;
          gap: 0;
          will-change: transform;
          animation: loopMarquee var(--loop-duration) linear infinite;
        }

        /* Respect reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .looping-strip-anim { animation: none; }
        }
      `}</style>

      <div className="relative py-3 md:py-4">
        <div className="absolute inset-y-0 left-0 right-0 pointer-events-none" aria-hidden>
          {/* Optional subtle overlay/shadow to match many hero UIs */}
        </div>

        <div className="flex items-center">
          {/* The animated track uses two identical children to create a seamless loop */}
          <div className="looping-strip-anim" style={trackStyle}>
            <div className="looping-strip-track">{content}</div>
            <div className="looping-strip-track">{content}</div>
            <div className="looping-strip-track">{content}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
