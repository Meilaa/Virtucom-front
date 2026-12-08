import Image from "next/image";
import styles from "./Events.module.css";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

const ITEMS = [
  {
    title: "Renginių įgarsinimas",
    text: "Koncertai, šventės, konferencijos — profesionalus garsas ir techninė priežiūra vietoje.",
  },
  {
    title: "Garso ir vaizdo sistemos",
    text: "Projektavimas, montavimas ir aptarnavimas namams, biurams bei viešosioms erdvėms.",
  },
  {
    title: "Meninis apšvietimas",
    text: "Scenos ir erdvių apšvietimo sprendimai renginiams bei stacionarioms erdvėms.",
  },
  {
    title: "Muzikos instrumentai",
    text: "Pardavimas, konsultacijos ir remontas — nuo gitarų iki priedų.",
  },
];

export default function Events() {
  return (
    <section className={styles.section} id="renginiai" aria-labelledby="events-heading">
      <div className={styles.banner}>
        <Image
          src="/services_sound.jpg"
          alt="Renginių įgarsinimo ir scenos įranga GKSvirtucom"
          width={1200}
          height={700}
          className={styles.bannerImage}
        />
        <div className={styles.bannerVeil} aria-hidden="true" />
        <div className={styles.bannerText}>
          <p className={styles.eyebrow}>Atskira kryptis</p>
          <h2 id="events-heading">Garsas, šviesa ir muzikos įranga</h2>
          <p>
            Be remonto dirbame su renginių technika: įgarsinimas, apšvietimas,
            AV sistemos ir muzikos instrumentai.
          </p>
        </div>
      </div>

      <div className={styles.wrap}>
        <ul className={styles.grid}>
          {ITEMS.map((item) => (
            <li key={item.title} className={styles.item}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <p className={styles.cta}>
          Planuojate renginį ar ieškote įrangos? Skambinkite{" "}
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> — pasiūlysime sprendimą.
        </p>
      </div>
    </section>
  );
}
