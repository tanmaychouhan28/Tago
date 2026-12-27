import { useInView } from "../../hooks/useInView";

export const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => {
  const [ref, inView] = useInView();
  const transforms = {
    up: "translateY(24px)",
    down: "translateY(-24px)",
    left: "translateX(24px)",
    right: "translateX(-24px)",
    none: "none",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : transforms[direction],
        willChange: inView ? "auto" : "opacity, transform",
        transition: `opacity 0.75s var(--ease-luxury) ${delay}s, transform 0.75s var(--ease-luxury) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

export default FadeIn;
