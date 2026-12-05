import { useEffect } from 'react';

const targets = '.section h2, .project, .timeline li, .skills .card, .about > *, .contact > *';

// Elements fade in the first time they scroll into view.
export default function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.animationDelay = `${i * 90}ms`;
        e.target.classList.add('in');
        observer.unobserve(e.target);
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(targets).forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
}
