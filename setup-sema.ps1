$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot   # Asegura que estemos en sema-html

Write-Host "🌱 Creando frontend-react (React + Tailwind + Calm Bento/Aurora)..." -ForegroundColor Cyan

# ---------- Helper: escribir archivo sin BOM ----------
function Write-File($relPath, $content) {
  $abs = Join-Path $PWD.Path $relPath
  $dir = Split-Path $abs
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  [System.IO.File]::WriteAllText($abs, $content)
}

$ROOT = "frontend-react"

# ---------- package.json (sin create-vite, fijamos versiones estables) ----------
Write-File "$ROOT\package.json" @'
{
  "name": "sema-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.7.7",
    "clsx": "^2.1.1",
    "framer-motion": "^11.11.9",
    "lucide-react": "^0.453.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.2",
    "tailwind-merge": "^2.5.4",
    "zustand": "^4.5.5"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.3",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "vite": "^5.4.10"
  }
}
'@

# ---------- vite.config.js ----------
Write-File "$ROOT\vite.config.js" @'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true }
})
'@

# ---------- postcss.config.js ----------
Write-File "$ROOT\postcss.config.js" @'
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
'@

# ---------- tailwind.config.js (Calm Bento + Aurora UI) ----------
Write-File "$ROOT\tailwind.config.js" @'
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        calm: {
          bg: "#F8FAFC",
          dark: "#0F172A",
          surface: "#FFFFFF",
          surfaceDark: "#1E293B",
          primary: "#818CF8",
          secondary: "#34D399",
          accent: "#C084FC",
        },
      },
      borderRadius: { bento: "1.5rem", "bento-sm": "1rem" },
      boxShadow: {
        aurora: "0 8px 32px rgba(129, 140, 248, 0.15)",
        glow: "0 0 20px rgba(192, 132, 252, 0.3)",
      },
      animation: {
        aurora: "aurora 8s ease-in-out infinite alternate",
        breathe: "breathe 4s ease-in-out infinite",
      },
      keyframes: {
        aurora: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "100% 50%" } },
        breathe: { "0%,100%": { transform: "scale(1)", opacity: "0.8" }, "50%": { transform: "scale(1.05)", opacity: "1" } },
      },
    },
  },
  plugins: [],
}
'@

# ---------- index.html ----------
Write-File "$ROOT\index.html" @'
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SEMA · Bienestar Mental</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
'@

# ---------- .env (ajusta el puerto si tu backend no corre en 3000) ----------
Write-File "$ROOT\.env" @'
VITE_API_URL=http://localhost:3000/api
'@

# ---------- .gitignore ----------
Write-File "$ROOT\.gitignore" @'
node_modules
dist
.env
'@

# ---------- src/main.jsx ----------
Write-File "$ROOT\src\main.jsx" @'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
'@

# ---------- src/index.css (utilidades Aurora + Bento) ----------
Write-File "$ROOT\src\index.css" @'
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-calm-bg text-slate-800 dark:bg-calm-dark dark:text-slate-100 transition-colors duration-300;
  }
}

@layer components {
  .aurora-bg {
    background: linear-gradient(-45deg, #818CF8, #C084FC, #34D399, #818CF8);
    background-size: 400% 400%;
    animation: aurora 15s ease infinite;
  }
  .bento-card {
    @apply bg-calm-surface dark:bg-calm-surfaceDark rounded-bento shadow-aurora
           border border-slate-200 dark:border-slate-700 backdrop-blur-xl
           transition-all duration-300 hover:shadow-glow hover:-translate-y-1;
  }
}
'@

# ---------- src/services/api.js (conexión al backend) ----------
Write-File "$ROOT\src\services\api.js" @'
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (c) => api.post('/auth/login', c),
  register: (d) => api.post('/auth/register', d),
  getProfile: () => api.get('/usuarios/perfil'),
};

export const habitosService = {
  getResumenMensual: () => api.get('/habitos/resumen-mensual'),
  registrarSueno: (d) => api.post('/habitos/Sueno', d),
  getDiario: () => api.get('/habitos/diario'),
  crearEntradaDiario: (d) => api.post('/habitos/diario', d),
};

export const citasService = {
  getPsicologos: () => api.get('/psicologos'),
  crearCita: (d) => api.post('/citas', d),
  getCitasUsuario: () => api.get('/citas/mis-citas'),
};

export default api;
'@

# ---------- src/store/authStore.js ----------
Write-File "$ROOT\src\store\authStore.js" @'
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '../services/api';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      role: null,
      login: async (credentials) => {
        const { data } = await authService.login(credentials);
        const role = data.user?.rol || data.user?.role || data.user?.tipo;
        set({ token: data.token, user: data.user, isAuthenticated: true, role });
        localStorage.setItem('token', data.token);
        return data;
      },
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false, role: null });
        localStorage.removeItem('token');
      },
    }),
    { name: 'sema-auth-storage', partialize: (s) => ({ token: s.token, user: s.user, role: s.role }) }
  )
);
'@

# ---------- src/components/ui/BentoCard.jsx ----------
Write-File "$ROOT\src\components\ui\BentoCard.jsx" @'
import { motion } from 'framer-motion';

export default function BentoCard({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`bento-card p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
'@

# ---------- src/components/ui/AuroraButton.jsx ----------
Write-File "$ROOT\src\components\ui\AuroraButton.jsx" @'
export default function AuroraButton({ children, onClick, variant = 'primary', className = '' }) {
  const base = "px-6 py-3 rounded-2xl font-semibold transition-all duration-300 active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-gradient-to-r from-calm-primary to-calm-accent text-white shadow-aurora hover:shadow-glow",
    secondary: "bg-calm-surface dark:bg-calm-surfaceDark border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/30",
  };
  return <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>{children}</button>;
}
'@

# ---------- src/App.jsx (demo visual para validar Tailwind/Aurora) ----------
Write-File "$ROOT\src\App.jsx" @'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Sun, Moon, Heart, Brain, Calendar, Users } from 'lucide-react';
import { useState } from 'react';
import BentoCard from './components/ui/BentoCard';
import AuroraButton from './components/ui/AuroraButton';

function Home() {
  const [dark, setDark] = useState(false);
  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen aurora-bg p-8">
        <div className="max-w-5xl mx-auto">
          <header className="flex items-center justify-between mb-10">
            <h1 className="text-3xl font-bold text-white drop-shadow">SEMA</h1>
            <AuroraButton variant="secondary" onClick={() => setDark(!dark)}>
              {dark ? <Sun size={18} /> : <Moon size={18} />} Tema
            </AuroraButton>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BentoCard delay={0}><Brain className="text-calm-primary" /><h3 className="mt-3 font-semibold">Meditación</h3></BentoCard>
            <BentoCard delay={0.1}><Heart className="text-calm-accent" /><h3 className="mt-3 font-semibold">Diario</h3></BentoCard>
            <BentoCard delay={0.2}><Calendar className="text-calm-secondary" /><h3 className="mt-3 font-semibold">Citas</h3></BentoCard>
            <BentoCard delay={0.3}><Users className="text-calm-primary" /><h3 className="mt-3 font-semibold">Comunidad</h3></BentoCard>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
'@

Write-Host "📦 Instalando dependencias (puede tardar 1-2 min)..." -ForegroundColor Yellow
Set-Location $ROOT
npm install

Write-Host ""
Write-Host "✅ ¡LISTO! Frontend creado en: $PWD" -ForegroundColor Green
Write-Host "🚀 Para arrancar el servidor de desarrollo ejecuta:" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host "   (y abre http://localhost:5173)" -ForegroundColor Gray