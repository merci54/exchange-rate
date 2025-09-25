"use client";

import { RiExchangeDollarFill } from "react-icons/ri";
import { useState } from "react";

import css from "./ExchangeForm.module.css";
import { useCurrencyStore } from "@/lib/stores/currencyStore";
import { exchangeCurrency } from "@/lib/service/exchangeAPI";
import { ApiError } from "next/dist/server/api-utils";
import toast from "react-hot-toast";

export default function ExchangeForm() {
  const setExchangeInfo = useCurrencyStore((state) => state.setExchangeInfo);
  // const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    const value = formData.get("currency") as string;

    // Валидация input
    if (!value || value.trim() === "") {
      toast.error("Please enter a conversion request");
      return;
    }

    const [amount, from, , to] = value.split(" ");

    // Валидация формата
    if (!amount || !from || !to) {
      toast.error("Please use format: 15 USD in UAH");
      return;
    }

    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    setIsLoading(true);
    try {
      const data = await exchangeCurrency({
        amount,
        from: from.toUpperCase(),
        to: to.toUpperCase(),
      });
      setExchangeInfo(data);
    } catch (err) {
      const error = err as ApiError;
      console.error("Exchange error:", error);

      // Обработка разных типов ошибок
      if (
        error.message?.includes("429") ||
        error.message?.includes("Rate limit")
      ) {
        toast.error("Too many requests. Please wait a minute.");
      } else if (
        error.message?.includes("402") ||
        error.message?.includes("quota")
      ) {
        toast.error("Service temporarily unavailable. Please try again later.");
      } else if (
        error.message?.includes("invalid") ||
        error.message?.includes("supported")
      ) {
        toast.error("Invalid currencies. Please check your input.");
      } else {
        toast.error(
          "Conversion failed. Please check your input and try again."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  // const clearError = () => {
  //   setError(null);
  // };

  return (
    <div className={css.container}>
      <form className={css.form} action={handleSubmit}>
        <button
          className={`${css.button} ${isLoading ? css.loading : ""}`}
          type="submit"
          disabled={isLoading}
        >
          <RiExchangeDollarFill className={css.icon} />
          {isLoading && <span className={css.spinner}></span>}
        </button>

        <input
          type="text"
          pattern="^\d+(\.\d{1,2})?\s[a-zA-Z]{3}\sin\s[a-zA-Z]{3}$"
          placeholder="15 USD in UAH"
          title="Request format: 15 USD in UAH"
          className={css.input}
          name="currency"
          required
          disabled={isLoading}
        />
      </form>
    </div>
  );
}
