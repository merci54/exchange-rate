"use client";

import Container from "@/components/Container/Container";
import Section from "@/components/Section/Section";
import Heading from "@/components/Heading/Heading";
import css from "./RatesPage.module.css";
import { latestRates } from "@/lib/service/exchangeAPI";
import { useCurrencyStore } from "@/lib/stores/currencyStore";
import RatesList from "@/components/RatesList/RatesList";
import { useEffect, useState } from "react";

export default function RatesPage() {
  const { baseCurrency, rates, setRates } = useCurrencyStore();
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const getLatestRates = async () => {
      try {
        setIsError(false);
        const defRates = await latestRates(baseCurrency);
        setRates(defRates);
      } catch {
        setIsError(true);
      }
    };
    getLatestRates();
  }, [baseCurrency, setRates]);

  const filteredRates = rates
    ?.filter(([key]) => key !== baseCurrency)
    .map(([key, value]) => ({ key, value: (1 / value).toFixed(2) }));

  return (
    <main className={css.main}>
      <Section>
        <Container>
          <Heading
            info
            bottom
            title={`$ $ $ Current exchange rate for 1 ${baseCurrency} $ $ $`}
          />

          {filteredRates && filteredRates.length > 0 && (
            <RatesList rates={filteredRates} />
          )}

          {isError && (
            <Heading
              error
              title="Something went wrong...😐 We cannot show current rates!"
            />
          )}
        </Container>
      </Section>
    </main>
  );
}
