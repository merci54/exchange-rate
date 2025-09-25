import { ReactNode } from "react";
import css from "./Heading.module.css";

interface Props {
  title: ReactNode;
  top?: boolean;
  bottom?: boolean;
  error?: boolean;
  info?: boolean;
}

export default function Heading({ title, top, bottom, error, info }: Props) {
  let className = css.title;

  if (top) className += ` ${css.top}`;
  if (bottom) className += ` ${css.bottom}`;
  if (error) className += ` ${css.error}`;
  if (info) className += ` ${css.info}`;

  return <h2 className={className}>{title}</h2>;
}
