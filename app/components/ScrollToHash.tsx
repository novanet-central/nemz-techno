"use client";

import { useEffect } from "react";

/**
 * Az elemzések utólag érkeznek meg, és lejjebb tolják az űrlapot. Amikor
 * betöltődtek, újra a hivatkozott részhez (pl. #kapcsolat) görgetünk.
 */
export function ScrollToHash() {
  useEffect(() => {
    const target = window.location.hash.slice(1);

    if (target) {
      document.getElementById(target)?.scrollIntoView();
    }
  }, []);

  return null;
}
