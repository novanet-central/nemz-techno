"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A YouTube- és a Facebook-borító városa. A lila toronyra kattintva a kép
 * megfordul: a YouTube kérdésére („Melyik a túloldal?”) itt is ott a válasz.
 */
export function SkylineBanner() {
  const [isTurned, setIsTurned] = useState(false);

  return (
    <section className="skyline" data-turned={isTurned}>
      <div className="skyline-turn">
        <div className="skyline-city">
          <Image
            src="/kowloon-latkep.webp"
            alt="Kowloon látképe szürkében, egyetlen lila toronnyal"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 640px) 245vw, (max-width: 1000px) 200vw, 100vw"
          />
          <button
            type="button"
            className="skyline-tower"
            aria-label="A kép megfordítása"
            aria-pressed={isTurned}
            onClick={() => setIsTurned((turned) => !turned)}
          />
        </div>
      </div>
      <h1 className="skyline-line skyline-line-front">
        Geopolitika
        <br />
        magyar szemmel
      </h1>
      <p className="skyline-line skyline-line-back" aria-hidden={!isTurned}>
        Nézőpont kérdése
      </p>
    </section>
  );
}
