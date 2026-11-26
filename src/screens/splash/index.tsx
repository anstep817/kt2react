import { useEffect, useState } from "react";
import { DialogComponent } from "@/components";
import { readSaved, useXo } from "@/context";
import logo from "@/assets/logo.png";
import classes from "./splash.module.css";

export default function SplashScreen() {
  const { go, loadGame } = useXo();
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setSaved(readSaved() !== null);
  }, []);

  const onPic = () => {
    if (saved) setOpen(true);
    else go("settings");
  };

  const onKeep = () => {
    loadGame();
    setOpen(false);
    go("game");
  };

  const onDrop = () => {
    localStorage.removeItem("xo__game");
    setSaved(false);
    setOpen(false);
    go("settings");
  };

  return (
    <main className={classes.main}>
      <div className={classes.content}>
        <img src={logo} alt="XO" className={classes.pic} onClick={onPic} />
        <p className={classes.hint}>кликни по картинке</p>
      </div>

      <DialogComponent
        open={open}
        title="Сохранённая партия"
        ok="Продолжить"
        cancel="С начала"
        onOk={onKeep}
        onCancel={onDrop}
      >
        Нашли незаконченную игру. Что делаем?
      </DialogComponent>
    </main>
  );
}
