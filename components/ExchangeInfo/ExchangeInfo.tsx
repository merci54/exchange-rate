import { ExchangeInfoProps } from "@/types/currency";
import css from "./ExchangeInfo.module.css";

export default function ExchangeInfo({
  amount,
  from,
  to,
  rate,
  result,
}: ExchangeInfoProps) {
  return (
    <div className={css.wrapper}>
      <div className={css.box}>
        <p className={css.details}>
          <span className={css.accent}>{amount} </span>
          <span className={css.accent}>{from} </span>
          in <span className={css.accent}>{to}</span>
        </p>

        <p className={css.details}>
          at the rate of
          <span className={css.accent}> {rate.toFixed(2)}</span>
        </p>

        <p className={css.title}>
          {result.toFixed(2)} {to}
        </p>
      </div>
    </div>
  );
}
