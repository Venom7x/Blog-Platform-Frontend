import api from './api';

export const postService = {
  /** Public, published feed — supports search, category filter, pagination & sorting. */
  async getPublishedPosts({ title, categoryId, page = 0, size = 9, sortBy = 'createdAt', direction = 'desc' } = {}) {
    const { data } = await api.get('/posts', {
      params: { title: title || undefined, categoryId: categoryId || undefined, page, size, sortBy, direction },
    });
    return data.data; // PageResponse<PostResponse>
  },

  async getMyPosts({ page = 0, size = 9, sortBy = 'createdAt', direction = 'desc' } = {}) {
    const { data } = await api.get('/posts/me', { params: { page, size, sortBy, direction } });
    return data.data;
  },

  async getById(id) {
    const { data } = await api.get(`/posts/${id}`);
    return data.data;
  },

  async create(payload) {
    const { data } = await api.post('/posts', payload);
    return data.data;
  },

  async update(id, payload) {
    const { data } = await api.put(`/posts/${id}`, payload);
    return data.data;
  },

  async remove(id) {
    const { data } = await api.delete(`/posts/${id}`);
    return data.data;
  },
};
