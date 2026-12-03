"use client";

import { useState } from "react";
import styles from "./Inquiry.module.css";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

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
  const [device, setDevice] = useState(DEVICES[0]);
  const [problem, setProblem] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [photoData, setPhotoData] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onPhotoChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      setPhotoName("");
      setPhotoData("");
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
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => setPhotoData(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("loading");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          device,
          problem: problem.trim(),
          photoName,
          photoData: photoData ? photoData.slice(0, 120) + "…" : "",
          hasPhoto: Boolean(photoData),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Nepavyko išsiųsti.");
      }
      setStatus("success");
      setProblem("");
      setPhone("");
      setName("");
      setPhotoName("");
      setPhotoData("");
    } catch (err) {
      setStatus("idle");
      setError(err.message || "Nepavyko išsiųsti. Paskambinkite mums.");
    }
  };

  return (
    <section className={styles.section} id="uzklausa">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Remonto užklausa</p>
          <h2>Palikite užklausą bet kuriuo metu</h2>
          <p className={styles.lead}>
            Sugedo įrenginys vakare ar savaitgalį? Aprašykite gedimą — susisieksime
            darbo metu. Skubiais atvejais skambinkite{" "}
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
          </p>
        </div>

        {status === "success" ? (
          <div className={styles.success} role="status">
            <h3>Ačiū — užklausą gavome</h3>
            <p>
              Susisieksime nurodytu telefonu darbo valandomis. Jei skubu — skambinkite{" "}
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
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
                <span>Telefonas *</span>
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
              <span>Įrenginys *</span>
              <select
                name="device"
                value={device}
                onChange={(e) => setDevice(e.target.value)}
                required
              >
                {DEVICES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.field}>
              <span>Gedimo aprašymas *</span>
              <textarea
                name="problem"
                required
                rows={4}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Kas nutiko? Kada prasidėjo? Ar buvo kritimų, vandens, klaidos pranešimų?"
                minLength={10}
              />
            </label>

            <label className={styles.field}>
              <span>Nuotrauka (nebūtina)</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onPhotoChange}
              />
              {photoName ? (
                <span className={styles.fileHint}>Pasirinkta: {photoName}</span>
              ) : (
                <span className={styles.fileHint}>JPG / PNG / WebP, iki 3 MB</span>
              )}
            </label>

            {error ? <p className={styles.error}>{error}</p> : null}

            <button
              type="submit"
              className={styles.submit}
              disabled={status === "loading"}
            >
              {status === "loading" ? "Siunčiama…" : "Siųsti užklausą"}
            </button>
            <p className={styles.privacyNote}>
              Duomenis naudosime tik susisiekti dėl remonto.{" "}
              <a href="/privatumas">Privatumo politika</a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
