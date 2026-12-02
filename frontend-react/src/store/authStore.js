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

      login: async (credentials, tipo) => {
        let response;
        if (tipo === 'psicologo') {
          response = await authService.loginPsicologo(credentials);
        } else if (tipo === 'admin') {
          response = await authService.loginAdmin(credentials);
        } else {
          response = await authService.login(credentials);
        }

        const data = response.data;
        const userObj = {
          id: data.id || data.usuario?.id || data._id,
          nombre: data.nombre,
          email: data.email,
          rol: data.rol || data.tipo || tipo,
        };

        set({
          token: data.token,
          user: userObj,
          isAuthenticated: true,
          role: userObj.rol,
        });
        localStorage.setItem('token', data.token);
        return data;
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false, role: null });
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      },

      setUser: (user) => set({ user, role: user.rol }),
    }),
    {
      name: 'sema-auth-storage',
      partialize: (state) => ({ token: state.token, user: state.user, role: state.role }),
    }
  )
);