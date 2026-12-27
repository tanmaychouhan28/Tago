import { useState, useEffect, useRef } from "react";
import { useInView } from "../../hooks/useInView";

export const Counter = ({ target, prefix = "", suffix = "", decimals = 0, duration = 1600 }) => {
  const [ref, inView] = useInView(0.2);
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (inView && !hasAnimated.current) {
      hasAnimated.current = true;
      let start = 0;
      const end = typeof target === "number" ? target : parseFloat(target);
      const startTime = performance.now();

      const update = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutExpo
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = start + (end - start) * ease;
        setCount(current);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(update);
    }
  }, [inView, target, duration]);

  const formatted =
    decimals > 0
      ? count.toFixed(decimals)
      : Math.floor(count).toLocaleString("en-IN");

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export default Counter;
