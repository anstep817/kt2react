import { useXo } from "@/context";
import classes from "./legend.module.css";

export default function Legend() {
  const { players, status } = useXo();
  const now = status === "o-move" ? "o" : "x";
  const live = status === "x-move" || status === "o-move";

  const xClass = live && now !== "x" ? `${classes.legend__item} ${classes.dimmed}` : classes.legend__item;
  const oClass = live && now !== "o" ? `${classes.legend__item} ${classes.dimmed}` : classes.legend__item;

  return (
    <section className={classes.legend}>
      <section className={xClass}>
        <span className={classes.mark}>{players.x.emoji}</span>
        <span className={classes.legend__name}>{players.x.name}</span>
      </section>
      <section className={oClass}>
        <span className={classes.mark}>{players.o.emoji}</span>
        <span className={classes.legend__name}>{players.o.name}</span>
      </section>
    </section>
  );
}
