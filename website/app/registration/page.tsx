import type { Metadata } from "next";
import TrainingGallery from "./training-gallery";
import styles from "./registration.module.css";

export const metadata: Metadata = {
  title: "Get Your Personalized Coaching Plan | FitFlow",
};

function SelectField({ label, placeholder, options }: {
  label: string;
  placeholder: string;
  options: string[];
}) {
  return (
    <label>
      {label}
      <select defaultValue="">
        <option value="" disabled>{placeholder}</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function RegistrationPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="/">FitFlow</a>
        <a className={styles.back} href="/">Back to home</a>
      </header>
      <div className={styles.layout}>
        <section className={styles.card} aria-labelledby="registration-title">
          <p className={styles.kicker}>Get started</p>
          <h1 id="registration-title">Get Your <span>Personalized</span> Coaching Plan.</h1>
          <h2 className={styles.formHeading}>Tell us <span>about you.</span></h2>
          <div className={styles.originalForm} role="group" aria-label="Coaching form preview">
            <label>Full name<input autoComplete="off" placeholder="Full Name *" required /></label>
            <label>Email address<input type="email" autoComplete="off" placeholder="Email Address *" required /></label>
            <SelectField label="What’s your primary goal?" placeholder="Choose your goal" options={["Good Shape", "Build Strength", "Lose Weight"]} />
            <SelectField label="How many sessions per week are you aiming for?" placeholder="Choose sessions per week" options={["1–2 sessions a week", "3–4 sessions a week", "5+ sessions a week"]} />
            <fieldset>
              <legend>Your Training Preferences</legend>
              <div className={styles.preferences}>
                {["Gym", "Home", "Outdoor", "Hybrid"].map(option => (
                  <label key={option}><input type="checkbox" />{option}</label>
                ))}
              </div>
            </fieldset>
            <SelectField label="How did you find us?" placeholder="Choose Answer" options={["Google Search", "A friend or colleague", "Coach referral", "Other"]} />
            <label className={styles.emailConsent}><input type="checkbox" />I consent to receiving emails from FitFlow.</label>
            <button className={styles.submit} type="button" disabled aria-describedby="preview-note">Start Your Journey ↗</button>
            <p className={styles.note} id="preview-note">Form preview. Entries are not submitted or saved.</p>
          </div>
        </section>
      <TrainingGallery />
      </div>
    </main>
  );
}
