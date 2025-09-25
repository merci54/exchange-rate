import { ClimbingBoxLoader } from "react-spinners";

import css from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={css.backdrop}>
      <ClimbingBoxLoader color="#36bed6" />
    </div>
  );
}
