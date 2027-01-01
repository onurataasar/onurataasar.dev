"use client";

import { useEffect, useRef, useState } from "react";

const text =
  "Gözlerin burada dursun, kelimeler sana gelsin. Inkdash kitapları böyle okutuyor. Hızını sen seçiyorsun, gerisi akıyor.";
// The name closes the run, so the demo rests on it instead of a stray last word.
const words = [...text.split(" "), "Inkdash"];

/** Index of the letter the eye rests on. */
const focusIndex = (word: string) => {
  const length = word.replace(/[.,]/g, "").length;
  return length < 2 ? 0 : length < 6 ? 1 : length < 10 ? 2 : 3;
};

/** A taste of Inkdash's fast mode. Plays once when it scrolls into view, then waits for the button. */
export function InkdashDemo() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const word = words[index];
  const focus = focusIndex(word);
  const done = index === words.length - 1;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.8 },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (done) {
      setPlaying(false);
      return;
    }
    const pause = /[.]$/.test(word) ? 500 : /,$/.test(word) ? 250 : 0;
    const timer = setTimeout(() => setIndex((i) => i + 1), 340 + pause);
    return () => clearTimeout(timer);
  }, [playing, done, word]);

  const toggle = () => {
    if (!playing && done) setIndex(0);
    setPlaying(!playing);
  };

  return (
    <div ref={ref}>
      <p className="sr-only">{text}</p>
      <div className="rsvp" aria-hidden="true">
        <span>{word.slice(0, focus)}</span>
        <span>{word[focus]}</span>
        <span>{word.slice(focus + 1)}</span>
      </div>
      <button type="button" onClick={toggle} className="button button-outline mt-6">
        {playing ? "Duraklat" : done ? "Baştan oynat" : "Oynat"}
      </button>
    </div>
  );
}
