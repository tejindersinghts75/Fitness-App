import type { Metadata } from "next";
import TrainingGallery from "./training-gallery";
import styles from "./registration.module.css";

export const metadata: Metadata = {
  title: "Start Your Fitness Journey | FitFlow",
};

const goals = [
  "Weight loss / Fat loss",
  "Muscle building",
  "Strength improvement",
  "General fitness & wellness",
];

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
        <details className={styles.menu}>
          <summary className={styles.back}>Menu</summary>
          <nav aria-label="Website">
            <a href="/">Home</a>
            <a href="/fitora-home.html#about">About Us</a>
            <a href="/fitora-home.html#programs">Training Programs</a>
            <a href="/fitora-home.html#blog">Latest Article</a>
          </nav>
        </details>
      </header>
      <div className={styles.layout}>
        <section className={styles.card} aria-labelledby="registration-title">
          <p className={styles.kicker}>Get started</p>
          <h1 id="registration-title">Get Your <span>Personalized</span> Coaching Plan.</h1>
          <p id="preview-note" className={styles.note}>Form preview. Entries are not submitted or saved.</p>

          <h2 className={styles.formHeading}>Tell us <span>about you.</span></h2>
          <div className={styles.form} role="group" aria-label="Fitness assessment preview">
            <label className={styles.contact}>Full name<input autoComplete="off" placeholder="Enter your name" /></label>
            <label className={styles.contact}>Phone number<input type="tel" autoComplete="off" placeholder="+91" /></label>
            <label className={styles.contact}>Email address<input type="email" autoComplete="off" placeholder="Your email address" /></label>

            <label>Age<input type="number" min={1} step={1} placeholder="Age" /></label>
            <SelectField label="Gender" placeholder="Select gender" options={["Woman", "Man", "Non-binary", "Prefer not to say"]} />
            <label>Height (cm)<input type="number" min={1} step="any" placeholder="Height" /></label>
            <label>Weight (kg)<input type="number" min={1} step="any" placeholder="Weight" /></label>

            <fieldset className={styles.full}>
              <legend>Primary fitness goal</legend>
              <div className={styles.goals}>
                {goals.map(goal => (
                  <label key={goal}>
                    <input type="radio" name="fitness-goal" value={goal} />
                    {goal}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={styles.pair}>
              <SelectField label="Current fitness level" placeholder="Select fitness level" options={["Beginner", "Intermediate", "Advanced"]} />
              <SelectField label="Food preference" placeholder="Select food preference" options={["Vegetarian", "Non-vegetarian", "Eggetarian", "Vegan", "Other"]} />
            </div>

            <label className={styles.full}>
              Anything else you would like us to know? (Optional)
              <textarea rows={2} placeholder="Tell us about your requirements…" />
            </label>

            <label className={styles.consent}>
              <input type="checkbox" />
              <span>I agree to the Privacy Policy and consent to being contacted regarding my fitness requirements.</span>
            </label>
            <button className={styles.submit} type="button" disabled aria-describedby="preview-note">Get My Personalized Plan <span aria-hidden="true">↗</span></button>
          </div>
        </section>
        <TrainingGallery />
      </div>
      <section className={styles.article}>
        <p className={styles.kicker}>Latest article</p>
        <h2>Crush Your Core.</h2>
        <p>Explore a no-equipment core routine focused on strength and stability.</p>
        <a href="/fitora-home.html#blog">Explore the blog ↗</a>
      </section>
      <footer className={styles.footer}>
        <div>
          <h2><span>Join our newsletter</span> for tips, advice and offers!</h2>
          <p>Newsletter signup is coming soon.</p>
        </div>
        <nav aria-label="Sitemap">
          <p className={styles.kicker}>Sitemap</p>
          <a href="/">Home Page ↗</a>
          <a href="/fitora-home.html#about">About Us ↗</a>
          <a href="/fitora-home.html#programs">Training Programs ↗</a>
          <a href="/registration">Get Started ↗</a>
          <a href="/fitora-home.html#blog">Our Blog ↗</a>
        </nav>
      </footer>
    </main>
  );
}
