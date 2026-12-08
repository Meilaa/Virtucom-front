import Header from "@/sections/header/Header";
import Footer from "@/sections/footer/Footer";
import { EMAIL, EMAIL_MAILTO, PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";
import styles from "./privatumas.module.css";

export const metadata = {
  title: "Privatumo politika",
  description:
    "UAB GKSvirtucom privatumo politika — kaip tvarkome asmens duomenis svetainėje virtucom.lt.",
  alternates: {
    canonical: "/privatumas",
  },
};

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <Header />
      <main id="main" className={styles.main}>
        <article className={styles.article}>
          <p className={styles.eyebrow}>Teisinė informacija</p>
          <h1>Privatumo politika</h1>
          <p className={styles.updated}>Atnaujinta: 2026-12-08</p>

          <section>
            <h2>1. Duomenų valdytojas</h2>
            <p>
              Asmens duomenis tvarko UAB GKSvirtucom, įm. kodas 185285648, adresas
              S. Daukanto g. 31, Vilkaviškis. Kontaktai:{" "}
              <a href={EMAIL_MAILTO}>{EMAIL}</a>,{" "}
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
            </p>
          </section>

          <section>
            <h2>2. Kokius duomenis renkame</h2>
            <ul>
              <li>
                Užklausos formoje: vardas (jei nurodytas), telefonas, įrenginys,
                gedimo aprašymas, pasirinktinai nuotrauka. Šie duomenys
                siunčiami el. paštu remonto užklausai apdoroti.
              </li>
              <li>
                Susisiekimo metu: el. paštas ar telefono numeris, kurį mums
                pateikiate.
              </li>
              <li>
                Techniniai duomenys: IP adresas, naršyklės tipas — tiek, kiek
                reikia svetainės saugumui ir veikimui.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. Tikslai ir teisinis pagrindas</h2>
            <p>
              Duomenis naudojame atsakyti į jūsų užklausas, suteikti remonto ar
              konsultavimo paslaugas (sutartis / ikisutartiniai veiksmai) ir
              vykdyti teisines prievoles. Rinkodaros nesiunčiame be atskiro
              sutikimo.
            </p>
          </section>

          <section>
            <h2>4. Saugojimas</h2>
            <p>
              Užklausų duomenis saugome tiek, kiek reikia paslaugai suteikti ir
              galimoms pretenzijoms išspręsti (paprastai iki 12 mėn., jei nėra
              kitos teisinės prievolės).
            </p>
          </section>

          <section>
            <h2>5. Slapukai</h2>
            <p>
              Svetainė naudoja būtinus slapukus (pvz., jūsų sutikimo
              prisiminimui). Analitinius ar rinkodaros slapukus naudosime tik su
              jūsų sutikimu, jei jie bus įjungti ateityje.
            </p>
          </section>

          <section>
            <h2>6. Jūsų teisės</h2>
            <p>
              Turite teisę susipažinti su savo duomenimis, reikalauti juos
              ištaisyti ar ištrinti, apriboti tvarkymą ir pateikti skundą
              Valstybinei duomenų apsaugos inspekcijai (vdai.lrv.lt). Dėl
              prašymų rašykite{" "}
              <a href={EMAIL_MAILTO}>{EMAIL}</a>.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
