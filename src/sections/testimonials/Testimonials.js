import styles from "./Testimonials.module.css";

const REVIEWS = [
  {
    name: "Jonas M.",
    place: "Vilkaviškis",
    text: "Nešiojamas kompiuteris po kritimo neįsijungė. Diagnostiką padarė greitai, remontas užtruko porą dienų — dabar vėl veikia kaip naujas.",
  },
  {
    name: "Rasa K.",
    place: "Vilkaviškis",
    text: "Keitė telefono ekraną. Kaina sutapo su tuo, ką pasakė iš anksto, o darbui suteikė garantiją. Rekomenduoju.",
  },
  {
    name: "Tomas A.",
    place: "Kybartai",
    text: "Spausdintuvas biure strigo kasdien. Sutvarkė ir paaiškino, kaip prižiūrėti. Dirba čia jau daug metų — matosi patirtis.",
  },
  {
    name: "Eglė V.",
    place: "Vilkaviškis",
    text: "Priėmė GPS navigacijos žemėlapių atnaujinimą tą pačią dieną. Aptarnavimas mandagus, be skubėjimo.",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="atsiliepimai" aria-labelledby="reviews-heading">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <p className={styles.eyebrow}>Nuo 1995 m.</p>
          <h2 id="reviews-heading">Klientų atsiliepimai</h2>
          <p className={styles.lead}>
            Dirbame Vilkaviškyje jau tris dešimtmečius. Štai ką sako žmonės, kurie
            mums patikėjo savo techniką.
          </p>
          <a
            className={styles.googleLink}
            href="https://www.google.com/maps/search/?api=1&query=UAB+GKSvirtucom+Vilkavi%C5%A1kis"
            target="_blank"
            rel="noopener noreferrer"
          >
            Žiūrėti Google atsiliepimus
          </a>
        </div>
        <ul className={styles.grid}>
          {REVIEWS.map((review) => (
            <li key={review.name} className={styles.card}>
              <p className={styles.quote}>„{review.text}“</p>
              <p className={styles.meta}>
                <strong>{review.name}</strong>
                <span>{review.place}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className={styles.note}>
          Turite savo patirtį? Palikite atsiliepimą Google arba parašykite mums —
          mielai jį paskelbsime.
        </p>
      </div>
    </section>
  );
}
