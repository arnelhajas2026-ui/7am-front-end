import { defineStore } from 'pinia';
import api from '../services/api.js';

// Basahin ang "exp" ng JWT (segundo). Kung sira o walang exp, ituring na hindi expired.
function tokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.exp ? payload.exp * 1000 <= Date.now() : false;
  } catch { return false; }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    superToken: localStorage.getItem('superToken') || null,
  }),
  getters: {
    isLoggedIn: (s) => !!s.token,
    isOwner: (s) => s.user?.role === 'OWNER',
    isSuperadmin: (s) => s.user?.role === 'SUPERADMIN' || !!s.superToken,
    impersonating: (s) => !!s.superToken,
  },
  actions: {
    // Tawagin bago bawat navigation: kapag expired na ang token, mag-logout agad.
    ensureValidSession() {
      if (this.token && tokenExpired(this.token)) this.logout();
      return !!this.token;
    },
    async login(username, password) {
      const { data } = await api.post('/auth/login', { username, password });
      this.token = data.token;
      this.user = data.user;
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    },
    // SUPERADMIN: mag-login bilang ibang user (nakaka-balik)
    async impersonate(userId) {
      const { data } = await api.post(`/users/${userId}/impersonate`);
      localStorage.setItem('superToken', this.token);
      localStorage.setItem('superUser', JSON.stringify(this.user));
      this.superToken = this.token;
      this.token = data.token;
      this.user = data.user;
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    },
    exitImpersonation() {
      const t = localStorage.getItem('superToken');
      const u = JSON.parse(localStorage.getItem('superUser') || 'null');
      if (!t) return;
      this.token = t; this.user = u; this.superToken = null;
      localStorage.setItem('token', t);
      localStorage.setItem('user', JSON.stringify(u));
      localStorage.removeItem('superToken');
      localStorage.removeItem('superUser');
    },
    logout() {
      this.token = null; this.user = null; this.superToken = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('superToken');
      localStorage.removeItem('superUser');
    },
  },
});
