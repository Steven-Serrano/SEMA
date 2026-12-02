export default function Logo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      {/* Burbuja de chat */}
      <path
        d="M60 10 C32.4 10 10 30.2 10 55 C10 68.5 17.2 80.6 28.8 88.4 L22 108 L42 98.8 C48.2 100.6 54.9 101.5 60 101.5 C87.6 101.5 110 81.3 110 56.5 C110 31.7 87.6 10 60 10Z"
        fill="url(#logoGrad)"
      />

      {/* Corazon blanco */}
      <path
        d="M60 72 C60 72 40 56 40 44 C40 36 46 32 52 32 C56 32 59 34 60 36 C61 34 64 32 68 32 C74 32 80 36 80 44 C80 56 60 72 60 72Z"
        fill="white"
      />

      {/* Linea de latido cardiaco */}
      <path
        d="M38 52 L50 52 L54 44 L58 60 L62 48 L66 56 L70 52 L82 52"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}