import api from './api';

export const commentService = {
  async getForPost(postId, { page = 0, size = 20 } = {}) {
    const { data } = await api.get(`/posts/${postId}/comments`, { params: { page, size } });
    return data.data;
  },
  async add(postId, content) {
    const { data } = await api.post(`/posts/${postId}/comments`, { content });
    return data.data;
  },
  async update(commentId, content) {
    const { data } = await api.put(`/comments/${commentId}`, { content });
    return data.data;
  },
  async remove(commentId) {
    const { data } = await api.delete(`/comments/${commentId}`);
    return data.data;
  },
};
