import api from './api';

export const userService = {
  async getOwnProfile() {
    const { data } = await api.get('/users/me');
    return data.data;
  },
  async updateProfile(payload) {
    const { data } = await api.put('/users/me', payload);
    return data.data;
  },
  async changePassword(payload) {
    const { data } = await api.put('/users/me/password', payload);
    return data.data;
  },
  async deleteAccount() {
    const { data } = await api.delete('/users/me');
    return data.data;
  },
  async getPublicProfile(username) {
    const { data } = await api.get(`/users/${username}`);
    return data.data;
  },
};
