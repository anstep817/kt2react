import { useEffect, useState } from "react";
import { BoardComponent, DialogComponent, LegendComponent, TimerComponent } from "@/components";
import { useXo } from "@/context";
import classes from "./game.module.css";

export default function GameScreen() {
  const { board, status, move, reset, go } = useXo();
  const [open, setOpen] = useState(false);

  const live = status === "x-move" || status === "o-move";
  const turn = board.filter((cell) => cell !== null).length;

  useEffect(() => {
    if (live) return;
    const id = window.setTimeout(() => go("results"), 500);
    return () => window.clearTimeout(id);
  }, [live, go]);

  const onZero = () => {
    const free: number[] = [];
    board.forEach((cell, index) => {
      if (cell === null) free.push(index);
    });
    if (free.length === 0) return;
    const pick = free[Math.floor(Math.random() * free.length)];
    move(pick);
  };

  const onYes = () => {
    reset();
    setOpen(false);
    go("settings");
  };

  return (
    <main className={classes.main}>
      <h1 className={classes.title}>Игра XO</h1>
      <LegendComponent />
      <div className={classes.center}>
        <BoardComponent />
        <TimerComponent turn={turn} wait={!live || open} onZero={onZero} />
      </div>
      <button type="button" className={classes.resetBtn} onClick={() => setOpen(true)}>
        Начать заново
      </button>

      <DialogComponent
        open={open}
        title="Сбросить игру?"
        ok="Сбросить"
        cancel="Остаться"
        onOk={onYes}
        onCancel={() => setOpen(false)}
      >
        Партия удалится, вернёмся к именам.
      </DialogComponent>
    </main>
  );
}
