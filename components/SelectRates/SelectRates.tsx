"use client";

import Select, { SingleValue } from "react-select";
import symbols from "./symbols.json";
import "./ReactSelect.css";
import styles from "./SelectRates.module.css";
import { useCurrencyStore } from "@/lib/stores/currencyStore";

interface SelectRatesProps {
  baseCurrency: string;
}

interface OptionType {
  value: string;
  label: string;
}

export default function SelectRates({ baseCurrency }: SelectRatesProps) {
  const { setBaseCurrency } = useCurrencyStore();
  const handleChange = (selectedOption: SingleValue<OptionType>) => {
    if (selectedOption) {
      setBaseCurrency(selectedOption.value);
    }
  };

  return (
    <div className={styles.box}>
      <p className={styles.text}>Your base currency:&nbsp;</p>
      <Select
        onChange={handleChange}
        className={styles.select}
        classNamePrefix="react-select"
        isSearchable
        value={{
          label: baseCurrency,
          value: baseCurrency,
        }}
        options={symbols}
      />
    </div>
  );
}
