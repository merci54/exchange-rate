"use client";

import { getUserInfo } from "@/lib/service/opencagedataAPI";
import { useCurrencyStore } from "@/lib/stores/currencyStore";
import { useEffect } from "react";

export default function GeolocationChecker() {
  const { baseCurrency, setBaseCurrency, hasHydrated } = useCurrencyStore();
  useEffect(() => {
    if (!hasHydrated || baseCurrency) return;

    const options = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    const success = async ({ coords }: GeolocationPosition) => {
      const data = await getUserInfo(coords);
      setBaseCurrency(data.results[0].annotations.currency.iso_code);
      return data.results[0].annotations.currency.iso_code;
    };

    const error = () => {
      setBaseCurrency("USD");
    };

    navigator.geolocation.getCurrentPosition(success, error, options);
  }, [hasHydrated, baseCurrency, setBaseCurrency]);

  return null;
}
