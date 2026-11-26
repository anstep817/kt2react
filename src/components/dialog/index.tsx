import type { ReactNode } from "react";
import classes from "./dialog.module.css";

type Props = {
  open: boolean;
  title: string;
  children: ReactNode;
  ok: string;
  cancel: string;
  onOk: () => void;
  onCancel: () => void;
};

export default function Dialog({ open, title, children, ok, cancel, onOk, onCancel }: Props) {
  if (!open) return null;

  return (
    <div className={classes.overlay} onClick={onCancel}>
      <div className={classes.dialog} onClick={(event) => event.stopPropagation()}>
        <h3 className={classes.title}>{title}</h3>
        <div className={classes.body}>{children}</div>
        <div className={classes.actions}>
          <button type="button" className={classes.btn} onClick={onCancel}>
            {cancel}
          </button>
          <button type="button" className={classes.btn} onClick={onOk}>
            {ok}
          </button>
        </div>
      </div>
    </div>
  );
}
