import api from './api';

export const likeService = {
  /** Toggles like/unlike; backend enforces one like per user per post. */
  async toggle(postId) {
    const { data } = await api.post(`/posts/${postId}/like`);
    return data.data;
  },
};
