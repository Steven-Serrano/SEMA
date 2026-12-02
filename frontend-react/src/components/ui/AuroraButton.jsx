export default function AuroraButton({ children, onClick, variant = 'primary', className = '' }) {
  const base = "px-6 py-3 rounded-2xl font-semibold transition-all duration-300 active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-gradient-to-r from-calm-primary to-calm-accent text-white shadow-aurora hover:shadow-glow",
    secondary: "bg-calm-surface dark:bg-calm-surfaceDark border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/30"
  };
  return <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>{children}</button>;
}