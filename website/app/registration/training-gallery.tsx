"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./registration.module.css";

const slides = [
  ["X5G4Flezr8TgjFaI5xhPVmlXA.jpg", "Athlete resting between sets in a gym"],
  ["urF7n2pTdsXaAIvrk9xulmQqaI.jpg", "Athlete training with a barbell"],
  ["3z4JNWCjW6gGiL38bEfDtAsJy4.jpg", "Workout session"],
];

export default function TrainingGallery() {
  const [active, setActive] = useState(1);
  const [image, alt] = slides[active];

  function move(direction: number) {
    setActive(current => (current + direction + slides.length) % slides.length);
  }

  return (
    <figure className={styles.gallery} aria-label="Training photo gallery">
      <Image src={`https://framerusercontent.com/images/${image}`} alt={alt} fill unoptimized />
      <button type="button" className={styles.previous} aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
      <button type="button" className={styles.next} aria-label="Next photo" onClick={() => move(1)}>›</button>
      <div className={styles.indicators}>
        {slides.map(([src], index) => (
          <button key={src} type="button" aria-label={`Show photo ${index + 1}`} aria-pressed={active === index} onClick={() => setActive(index)} />
        ))}
      </div>
    </figure>
  );
}
