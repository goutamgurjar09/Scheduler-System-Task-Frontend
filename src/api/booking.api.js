import api from "./apiClient";

export const getPublicData =
  async (slug) => {
    const response = await api.get(
      `/book/${slug}`
    );

    return response.data;
  };

export const getSlotsForDate =
  async (slug, date) => {
    const response = await api.get(
      `/book/${slug}/slots/${date}`
    );

    return response.data;
  };

export const createBooking =
  async (slug, data) => {
    const response = await api.post(
      `/book/${slug}`,
      data
    );

    return response.data;
  };