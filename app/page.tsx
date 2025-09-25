"use client";

import Section from "@/components/Section/Section";
import Container from "@/components/Container/Container";
import Heading from "@/components/Heading/Heading";

import css from "./page.module.css";
import ExchangeForm from "@/components/ExchangeForm/ExchangeForm";
import { useCurrencyStore } from "@/lib/stores/currencyStore";
import Loader from "@/components/Loader/Loader";
import ExchangeInfo from "@/components/ExchangeInfo/ExchangeInfo";

export default function Home() {
  const { isError, isLoading, exchangeInfo } = useCurrencyStore();

  return (
    <main className={css.main}>
      <Section>
        <Container>
          <ExchangeForm />
          {!isError && !exchangeInfo && (
            <Heading info title="What currencies do you want to exchange?🙂" />
          )}

          {exchangeInfo && <ExchangeInfo {...exchangeInfo} />}

          {isLoading && <Loader />}

          {isError && (
            <Heading
              error
              title="Something went wrong...😐 Check the data validity and try again!"
            />
          )}
        </Container>
      </Section>
    </main>
  );
}
