import api from "./apiClient";

export const createAvailability =
  async (data) => {
    const response = await api.post(
      "/availability",
      data
    );

    return response.data;
  };

export const getMyAvailability =
  async () => {
    const response = await api.get(
      "/availability"
    );

    return response.data;
  };

export const getBookingLink =
  async () => {
    const response = await api.get(
      "/availability/link"
    );

    return response.data;
  };