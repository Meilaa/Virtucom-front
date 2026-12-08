import styles from "./Inquiry.module.css";
import { EMAIL, EMAIL_MAILTO, PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

export default function Inquiry() {
  return (
    <section className={styles.section} id="uzklausa" aria-labelledby="inquiry-heading">
      <div className={styles.wrap}>
        <header className={styles.head}>
          <h2 id="inquiry-heading">Remonto užklausa</h2>
          <p>
            Kol kas užklausas priimame telefonu arba el. paštu. Skambinkite arba
            parašykite — atsakysime darbo valandomis.
          </p>
        </header>

        <div className={styles.panel}>
          <aside className={styles.aside}>
            <h3>Kontaktai</h3>
            <dl className={styles.meta}>
              <div>
                <dt>Telefonas</dt>
                <dd>
                  <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                </dd>
              </div>
              <div>
                <dt>El. paštas</dt>
                <dd>
                  <a href={EMAIL_MAILTO}>{EMAIL}</a>
                </dd>
              </div>
              <div>
                <dt>Adresas</dt>
                <dd>S. Daukanto g. 31, Vilkaviškis</dd>
              </div>
              <div>
                <dt>Darbo laikas</dt>
                <dd>
                  I–V 9.00–18.00
                  <br />
                  VI 9.00–13.00
                  <br />
                  VII nedirbame
                </dd>
              </div>
            </dl>
          </aside>

          <div className={styles.body}>
            <h3>Kaip palikti užklausą</h3>
            <p>
              Parašykite, koks įrenginys sugedo ir kas nutiko. Jei galite —
              pridėkite nuotrauką el. laiške. Skubiais atvejais skambinkite.
            </p>
            <div className={styles.actions}>
              <a className={styles.submit} href={PHONE_TEL}>
                Skambinti {PHONE_DISPLAY}
              </a>
              <a
                className={styles.secondary}
                href={`${EMAIL_MAILTO}?subject=${encodeURIComponent("Remonto užklausa")}`}
              >
                Rašyti el. laišką
              </a>
            </div>
            <p className={styles.privacyNote}>
              Susisiekdami sutinkate, kad duomenis naudosime tik remonto
              klausimui.{" "}
              <a href="/privatumas" target="_blank" rel="noopener noreferrer">
                Privatumo politika
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
