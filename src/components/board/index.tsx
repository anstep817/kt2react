import { FieldComponent } from "@/components";
import { useXo } from "@/context";
import classes from "./board.module.css";

type Props = {
  off?: boolean;
  line?: number[];
};

export default function Board({ off, line = [] }: Props) {
  const { board, status, move } = useXo();
  const live = !off && (status === "x-move" || status === "o-move");

  return (
    <main className={classes.board}>
      {board.map((cell, index) => {
        const click = live && !cell ? () => move(index) : undefined;
        return (
          <FieldComponent
            key={"cell-" + index}
            value={cell}
            hot={line.indexOf(index) !== -1}
            onClick={click}
          />
        );
      })}
    </main>
  );
}
