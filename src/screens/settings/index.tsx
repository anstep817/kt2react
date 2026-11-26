import { useState, type FormEvent } from "react";
import { useXo } from "@/context";
import classes from "./settings.module.css";

const faces = ["🔥", "❄️", "⭐", "🍀", "🐱", "🐶", "🚀", "🌙"];

export default function SettingsScreen() {
  const { players, savePlayers, go, reset } = useXo();
  const [emojiX, setEmojiX] = useState(players.x.emoji);
  const [emojiO, setEmojiO] = useState(players.o.emoji);

  const onStart = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nameX = String(form.get("nameX") ?? "").trim() || "Первый";
    const nameO = String(form.get("nameO") ?? "").trim() || "Второй";

    savePlayers({
      x: { name: nameX, emoji: emojiX },
      o: { name: nameO, emoji: emojiO },
    });
    reset();
    go("game");
  };

  return (
    <main className={classes.main}>
      <form className={classes.form} onSubmit={onStart}>
        <h2 className={classes.heading}>Кто играет</h2>

        <section className={classes.block}>
          <div className={classes.blockHeader}>
            <span className={classes.badgeX}>X</span>
            <span>первый</span>
          </div>
          <input
            autoFocus
            type="text"
            name="nameX"
            placeholder="Имя"
            defaultValue={players.x.name}
            maxLength={16}
            className={classes.textInput}
          />
          <div className={classes.emojis}>
            {faces.map((face) => (
              <button
                key={"x-" + face}
                type="button"
                className={face === emojiX ? `${classes.emoji} ${classes.emojiOn}` : classes.emoji}
                onClick={() => setEmojiX(face)}
              >
                {face}
              </button>
            ))}
          </div>
        </section>

        <section className={classes.block}>
          <div className={classes.blockHeader}>
            <span className={classes.badgeO}>O</span>
            <span>второй</span>
          </div>
          <input
            type="text"
            name="nameO"
            placeholder="Имя"
            defaultValue={players.o.name}
            maxLength={16}
            className={classes.textInput}
          />
          <div className={classes.emojis}>
            {faces.map((face) => (
              <button
                key={"o-" + face}
                type="button"
                className={face === emojiO ? `${classes.emoji} ${classes.emojiOn}` : classes.emoji}
                onClick={() => setEmojiO(face)}
              >
                {face}
              </button>
            ))}
          </div>
        </section>

        <button type="submit" className={classes.submit}>
          Начать
        </button>
      </form>
    </main>
  );
}
