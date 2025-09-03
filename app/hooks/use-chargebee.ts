"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    Chargebee?: any;
  }
}

export function useChargebee() {
  const [isReady, setIsReady] = useState(false);
  const [instance, setInstance] = useState<any>(null);

  useEffect(() => {
    const loadChargebee = async () => {
      // Check if Chargebee is already loaded
      if (window.Chargebee) {
        console.log("Chargebee config:", {
          site: process.env.NEXT_PUBLIC_CHARGEBEE_SITE,
          publishableKey: process.env.NEXT_PUBLIC_CHARGEBEE_KEY
            ? "***" + process.env.NEXT_PUBLIC_CHARGEBEE_KEY.slice(-4)
            : "undefined",
        });
        const cbInstance = window.Chargebee.init({
          site: process.env.NEXT_PUBLIC_CHARGEBEE_SITE,
          publishableKey: process.env.NEXT_PUBLIC_CHARGEBEE_KEY,
        });
        setInstance(cbInstance);
        setIsReady(true);
        return;
      }

      // Dynamically load Chargebee script
      const script = document.createElement("script");
      script.src = "https://js.chargebee.com/v2/chargebee.js";
      script.async = true;
      script.onload = () => {
        if (window.Chargebee) {
          console.log("Chargebee config:", {
            site: process.env.NEXT_PUBLIC_CHARGEBEE_SITE,
            publishableKey: process.env.NEXT_PUBLIC_CHARGEBEE_KEY
              ? "***" + process.env.NEXT_PUBLIC_CHARGEBEE_KEY.slice(-4)
              : "undefined",
          });
          const cbInstance = window.Chargebee.init({
            site: process.env.NEXT_PUBLIC_CHARGEBEE_SITE,
            publishableKey: process.env.NEXT_PUBLIC_CHARGEBEE_KEY,
          });
          setInstance(cbInstance);
          setIsReady(true);
        }
      };
      document.head.appendChild(script);
    };

    loadChargebee();
  }, []);

  return { isReady, instance };
}
