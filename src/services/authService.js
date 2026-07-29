import api, { tokenStorage } from './api';

export const authService = {
  async register(payload) {
    const { data } = await api.post('/auth/register', payload);
    tokenStorage.setTokens(data.data.accessToken, data.data.refreshToken);
    return data.data;
  },

  async login(payload) {
    const { data } = await api.post('/auth/login', payload);
    tokenStorage.setTokens(data.data.accessToken, data.data.refreshToken);
    return data.data;
  },

  logout() {
    tokenStorage.clear();
  },

  isAuthenticated() {
    return Boolean(tokenStorage.getAccessToken());
  },
};
