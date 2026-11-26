import { BoardComponent } from "@/components";
import { useXo } from "@/context";
import { winLine } from "@/game-logic";
import classes from "./results.module.css";

export default function ResultsScreen() {
  const { board, status, players, reset, go } = useXo();
  const line = winLine(board);

  let text = "Ничья";
  if (status === "x-wins") text = `${players.x.emoji} ${players.x.name} победил`;
  if (status === "o-wins") text = `${players.o.emoji} ${players.o.name} победил`;

  const onNew = () => {
    reset();
    go("settings");
  };

  return (
    <main className={classes.main}>
      <div className={classes.card}>
        <h1 className={classes.title}>{text}</h1>
        <BoardComponent off line={line} />
        <button type="button" className={classes.btn} onClick={onNew}>
          Новая игра
        </button>
      </div>
    </main>
  );
}
