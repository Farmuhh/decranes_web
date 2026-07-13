import { useEffect, useState, useRef } from 'react';

function CounterItem({ endNumber, suffix }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    // Mendeteksi scroll menggunakan IntersectionObserver bawaan browser (Anti-Crash)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    // Logika menghitung angka berjalan dari 0 ke endNumber
    let start = 0;
    const duration = 2000; // Durasi putar angka (2 detik)
    const increment = endNumber / (duration / 16); // 16ms per frame (60fps)

    const timer = setInterval(() => {
      start += increment;
      if (start >= endNumber) {
        setCount(endNumber);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, endNumber]);

  return (
    <span ref={elementRef}>
      {count}{suffix}
    </span>
  );
}

export default CounterItem;