"use client";

import { useState } from "react";
import styles from "./Inquiry.module.css";
import { EMAIL, EMAIL_MAILTO, PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

const DEVICES = [
  "Kompiuteris",
  "Nešiojamas kompiuteris",
  "Telefonas",
  "Planšetė",
  "Televizorius",
  "Spausdintuvas",
  "Robotas siurblys",
  "Kita",
];

export default function Inquiry() {
  const [device, setDevice] = useState("");
  const [problem, setProblem] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState(null);
  const [photoName, setPhotoName] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onPhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      setPhoto(null);
      setPhotoName("");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("Įkelkite nuotrauką (JPG, PNG ar WebP).");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setError("Nuotrauka turi būti iki 3 MB.");
      return;
    }
    setError("");
    setPhoto(file);
    setPhotoName(file.name);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("loading");

    try {
      const body = new FormData();
      body.append("name", name.trim());
      body.append("phone", phone.trim());
      body.append("device", device);
      body.append("problem", problem.trim());
      if (photo) body.append("photo", photo);

      const res = await fetch("/api/inquiry", {
        method: "POST",
        body,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Nepavyko išsiųsti.");
      }
      setStatus("success");
      setProblem("");
      setPhone("");
      setName("");
      setDevice("");
      setPhoto(null);
      setPhotoName("");
    } catch (err) {
      setStatus("idle");
      setError(err.message || "Nepavyko išsiųsti. Paskambinkite mums.");
    }
  };

  return (
    <section className={styles.section} id="uzklausa" aria-labelledby="inquiry-heading">
      <div className={styles.wrap}>
        <header className={styles.head}>
          <h2 id="inquiry-heading">Remonto užklausa</h2>
          <p>
            Užpildykite formą — atsakysime darbo valandomis. Skubiais atvejais
            skambinkite <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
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

          {status === "success" ? (
            <div className={styles.success} role="status">
              <h3>Ačiū — užklausą gavome</h3>
              <p>
                Susisieksime nurodytu telefonu darbo valandomis. Jei skubu —
                skambinkite <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
              </p>
              <button
                type="button"
                className={styles.reset}
                onClick={() => setStatus("idle")}
              >
                Siųsti dar vieną užklausą
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span>Vardas</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jūsų vardas"
                  />
                </label>
                <label className={styles.field}>
                  <span>
                    Telefonas <abbr title="privaloma">*</abbr>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+370 6xx xxxxx"
                  />
                </label>
              </div>

              <label className={styles.field}>
                <span>
                  Įrenginys <abbr title="privaloma">*</abbr>
                </span>
                <select
                  name="device"
                  value={device}
                  onChange={(e) => setDevice(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Pasirinkite įrenginį
                  </option>
                  {DEVICES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span>
                  Gedimo aprašymas <abbr title="privaloma">*</abbr>
                </span>
                <textarea
                  name="problem"
                  required
                  rows={5}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder="Kas nutiko? Kada prasidėjo? Ar buvo kritimų, vandens, klaidos pranešimų?"
                  minLength={10}
                />
              </label>

              <label className={styles.field}>
                <span>Nuotrauka (nebūtina)</span>
                <input
                  className={styles.file}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={onPhotoChange}
                />
                <span className={styles.fileHint}>
                  {photoName
                    ? `Pasirinkta: ${photoName}`
                    : "JPG, PNG arba WebP, iki 3 MB"}
                </span>
              </label>

              {error ? <p className={styles.error}>{error}</p> : null}

              <div className={styles.actions}>
                <button
                  type="submit"
                  className={styles.submit}
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Siunčiama…" : "Siųsti užklausą"}
                </button>
                <p className={styles.privacyNote}>
                  Duomenis naudosime tik susisiekti dėl remonto.{" "}
                  <a
                    href="/privatumas"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Privatumo politika
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
