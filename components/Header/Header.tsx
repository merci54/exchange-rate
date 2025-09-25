"use client";

import Link from "next/link";
import { MdCurrencyExchange } from "react-icons/md";
import { usePathname } from "next/navigation";

import css from "./Header.module.css";
import SelectRates from "../SelectRates/SelectRates";
import { useCurrencyStore } from "@/lib/stores/currencyStore";

export default function Header() {
  const pathname = usePathname();
  const { baseCurrency } = useCurrencyStore();

  return (
    <header className={css.header}>
      <div className={css.wrapper}>
        <MdCurrencyExchange className={css.logo} />
        <nav>
          <ul className={css.nav}>
            <li>
              <Link
                href="/"
                className={pathname === "/" ? css.active : css.link}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/rates"
                className={pathname === "/rates" ? css.active : css.link}
              >
                Rates
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {baseCurrency && <SelectRates baseCurrency={baseCurrency} />}
    </header>
  );
}
