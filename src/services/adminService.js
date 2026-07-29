import api from './api';

export const adminService = {
  async getDashboardStats() {
    const { data } = await api.get('/admin/dashboard');
    return data.data;
  },
  async getUsers({ page = 0, size = 20 } = {}) {
    const { data } = await api.get('/admin/users', { params: { page, size } });
    return data.data;
  },
  async setUserEnabled(userId, enabled) {
    const { data } = await api.patch(`/admin/users/${userId}/status`, null, { params: { enabled } });
    return data.data;
  },
  async updateUserRoles(userId, roles) {
    const { data } = await api.put(`/admin/users/${userId}/roles`, { roles });
    return data.data;
  },
  async deleteUser(userId) {
    const { data } = await api.delete(`/admin/users/${userId}`);
    return data.data;
  },
  async deleteAnyPost(postId) {
    const { data } = await api.delete(`/admin/posts/${postId}`);
    return data.data;
  },
  async deleteAnyComment(commentId) {
    const { data } = await api.delete(`/admin/comments/${commentId}`);
    return data.data;
  },
};
