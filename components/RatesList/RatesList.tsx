import css from "./RatesList.module.css";

interface RatesListProps {
  rates: {
    value: string;
    key: string;
  }[];
}

export default function RatesList({ rates }: RatesListProps) {
  return (
    <ul className={css.list}>
      {rates.map(({ key, value }) => (
        <li className={css.item} key={key}>
          <p className={css.text}>
            1 {key} = {value}
          </p>
        </li>
      ))}
    </ul>
  );
}
