interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = "h-9", light = false }: LogoProps) {
  return (
    <span
      className={`relative inline-block overflow-hidden aspect-[1482/440] shrink-0 select-none ${className}`}
    >
      <img
        src="/assets/aistudio/Scalyze_AI_Performance_Marketing_Logo__1__333f4daa.png"
        alt="Scalyze — AI Performance Marketing"
        referrerPolicy="no-referrer"
        className={`absolute max-w-none w-[146.6%] h-[164.5%] left-[-23.3%] top-[-26.8%] pointer-events-none transition-all duration-300 ${
          light
            ? "invert hue-rotate-180 saturate-150 brightness-105 mix-blend-screen"
            : "mix-blend-multiply dark:invert dark:hue-rotate-180 dark:saturate-150 dark:brightness-105 dark:mix-blend-screen"
        }`}
      />
    </span>
  );
}
