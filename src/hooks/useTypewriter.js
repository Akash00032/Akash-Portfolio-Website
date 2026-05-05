import { useEffect, useState } from "react";

export default function useTypewriter(words, speed = 90, pause = 1900) {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplay(currentWord.slice(0, charIndex + 1));
        if (charIndex + 1 === currentWord.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIndex((current) => current + 1);
        }
      } else {
        setDisplay(currentWord.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setWordIndex((current) => (current + 1) % words.length);
          setCharIndex(0);
        } else {
          setCharIndex((current) => current - 1);
        }
      }
    }, deleting ? speed / 2 : speed);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, pause, speed, wordIndex, words]);

  return display;
}
