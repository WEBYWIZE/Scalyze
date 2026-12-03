interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = "h-7", light = false }: LogoProps) {
  const inkClass = light ? "text-white" : "text-[#0D152E] dark:text-white";
  const accentClass = light ? "text-[#1D6BFF]" : "text-[#0B57FF] dark:text-[#1D6BFF]";

  return (
    <span className={`inline-flex items-center select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 218 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        role="img"
        aria-label="Scalyze"
      >
        {/* S */}
        <path
          d="M17.4 9.5C16.1 7.9 13.9 7.1 11.4 7.1C8.1 7.1 5.9 8.5 5.9 10.7C5.9 12.7 7.6 13.8 11.0 14.5L13.7 15.1C18.5 16.1 21.0 18.3 21.0 21.9C21.0 26.3 17.3 29.3 11.6 29.3C7.1 29.3 3.6 27.7 1.7 24.9L4.3 22.9C5.8 25.0 8.4 26.3 11.7 26.3C15.3 26.3 17.6 24.7 17.6 22.2C17.6 20.1 16.0 18.9 12.3 18.1L9.7 17.5C5.1 16.5 2.6 14.4 2.6 11.0C2.6 6.8 6.3 4.1 11.5 4.1C15.3 4.1 18.3 5.4 20.0 7.6L17.4 9.5Z"
          className={inkClass}
          fill="currentColor"
        />

        {/* C */}
        <path
          d="M44.6 29.3C37.3 29.3 32.1 24.0 32.1 16.7C32.1 9.4 37.3 4.1 44.6 4.1C48.9 4.1 52.3 5.8 54.5 8.8L51.9 10.8C50.2 8.5 47.7 7.2 44.6 7.2C39.2 7.2 35.5 11.2 35.5 16.7C35.5 22.2 39.2 26.2 44.6 26.2C47.8 26.2 50.4 24.8 52.1 22.4L54.7 24.4C52.5 27.5 49.0 29.3 44.6 29.3Z"
          className={inkClass}
          fill="currentColor"
        />

        {/* A — Outer Geometric Chevron + Inner Electric Blue Upward Triangle */}
        <path
          d="M78.0 3.6L90.5 29.0H86.8L78.0 11.0L69.2 29.0H65.5L78.0 3.6Z"
          className={inkClass}
          fill="currentColor"
        />
        <path
          d="M78.0 20.4L82.2 29.0H73.8L78.0 20.4Z"
          className={accentClass}
          fill="currentColor"
        />

        {/* L */}
        <path
          d="M102.3 4.2H105.8V25.6H120.5V29.0H102.3V4.2Z"
          className={inkClass}
          fill="currentColor"
        />

        {/* Y — Ink Left Arm + Stem, Electric Blue Right Diagonal Arm */}
        <path
          d="M150.5 4.2H154.5L144.25 17.34L142.5 15.0L150.5 4.2Z"
          className={accentClass}
          fill="currentColor"
        />
        <path
          d="M130.5 4.2H134.5L144.25 17.34V29.0H140.75V17.34L130.5 4.2Z"
          className={inkClass}
          fill="currentColor"
        />

        {/* Z */}
        <path
          d="M164.5 26.2L179.4 7.6H165.1V4.2H184.2V7.0L169.3 25.6H184.5V29.0H164.5V26.2Z"
          className={inkClass}
          fill="currentColor"
        />

        {/* E — Signature Stencil E with Detached Top Bar */}
        <path
          d="M196.3 4.2H199.8V14.9H211.8V18.3H199.8V25.6H215.5V29.0H196.3V4.2Z"
          className={inkClass}
          fill="currentColor"
        />
        <path
          d="M203.6 4.2H215.5V7.6H203.6V4.2Z"
          className={inkClass}
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
