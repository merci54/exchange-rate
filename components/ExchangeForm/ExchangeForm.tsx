"use client";

import { RiExchangeDollarFill } from "react-icons/ri";

import css from "./ExchangeForm.module.css";
import { useCurrencyStore } from "@/lib/stores/currencyStore";
import { exchangeCurrency } from "@/lib/service/exchangeAPI";

export default function ExchangeForm() {
  const setExchangeInfo = useCurrencyStore((state) => state.setExchangeInfo);

  const handleSubmit = async (formData: FormData) => {
    const value = formData.get("currency") as string;
    const [amount, from, , to] = value.split(" ");
    const data = await exchangeCurrency({ amount, from, to });
    setExchangeInfo(data);
  };
  return (
    <form className={css.form} action={handleSubmit}>
      <button className={css.button} type="submit">
        <RiExchangeDollarFill className={css.icon} />
      </button>

      <input
        type="text"
        pattern="^\d+(\.\d{1,2})?\s[a-zA-Z]{3}\sin\s[a-zA-Z]{3}$"
        placeholder="15 USD in UAH"
        title="Request format 15 USD in UAH"
        className={css.input}
        name="currency"
        required
      />
    </form>
  );
}
