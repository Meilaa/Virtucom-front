"use client";

import { useEffect, useState } from "react";
import styles from "./CookieNotice.module.css";

const STORAGE_KEY = "virtucom-cookie-consent";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={styles.banner} role="dialog" aria-live="polite" aria-label="Slapukų pranešimas">
      <p>
        Šioje svetainėje naudojame būtinus slapukus veikimui ir, jei sutiksite,
        galime naudoti analitiką svetainei tobulinti. Daugiau:{" "}
        <a href="/privatumas" target="_blank" rel="noopener noreferrer">
          privatumo politika
        </a>
        .
      </p>
      <button type="button" className={styles.button} onClick={accept}>
        Sutinku
      </button>
    </div>
  );
}
