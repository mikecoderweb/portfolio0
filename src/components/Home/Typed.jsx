import React, { useEffect, useState } from 'react';

const words = ['Penetration Testing', 'SOC', 'Full-Stack Development', 'Mentoring'];

// Types each word, pauses, erases it, then moves to the next one.
const Typed = () => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [erasing, setErasing] = useState(false);
  const word = words[index];

  useEffect(() => {
    if (still) return;
    const full = !erasing && length === word.length;
    const timer = setTimeout(() => {
      if (full) setErasing(true);
      else if (erasing && length === 0) {
        setErasing(false);
        setIndex((index + 1) % words.length);
      } else setLength(length + (erasing ? -1 : 1));
    }, full ? 1500 : erasing ? 35 : 70);
    return () => clearTimeout(timer);
  }, [still, index, length, erasing, word]);

  if (still) return <p className="typed">&gt; {words.join(' · ')}</p>;

  return (
    <p className="typed" aria-hidden="true">
      &gt; {word.slice(0, length)}<span className="cursor" />
    </p>
  );
};

export default Typed;
