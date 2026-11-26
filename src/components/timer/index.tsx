import { useEffect, useRef, useState } from "react";
import classes from "./timer.module.css";

type Props = {
  turn: number;
  wait: boolean;
  onZero: () => void;
};

export default function Timer({ turn, wait, onZero }: Props) {
  const [left, setLeft] = useState(10);
  const zeroRef = useRef(onZero);
  const waitRef = useRef(wait);
  zeroRef.current = onZero;
  waitRef.current = wait;

  useEffect(() => {
    setLeft(10);
    let n = 10;
    const id = window.setInterval(() => {
      if (waitRef.current) return;
      n -= 1;
      setLeft(n);
      if (n <= 0) {
        window.clearInterval(id);
        zeroRef.current();
      }
    }, 1000);

    return () => window.clearInterval(id);
  }, [turn]);

  const danger = left <= 3;
  return <span className={danger ? `${classes.timer} ${classes.danger}` : classes.timer}>{left}с</span>;
}
