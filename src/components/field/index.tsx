import type { Mark } from "@/types";
import { useXo } from "@/context";
import classes from "./field.module.css";

type Props = {
  value: Mark | null;
  onClick?: () => void;
  hot?: boolean;
};

export default function Field({ value, onClick, hot }: Props) {
  const { players } = useXo();
  const names = [classes.field];
  if (hot) names.push(classes.win);

  let mark = "";
  if (value === "x") mark = players.x.emoji;
  if (value === "o") mark = players.o.emoji;

  return (
    <button
      type="button"
      className={names.join(" ")}
      disabled={value !== null || !onClick}
      onClick={onClick}
    >
      {mark}
    </button>
  );
}
