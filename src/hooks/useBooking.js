import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import getErrorMessage from "../utils/getErrorMessage";
import {
  getPublicData,
  getSlotsForDate,
  createBooking,
} from "../api/booking.api";
import {
  showSuccess,
  showError,
} from "../utils/toast";

export const usePublicData = (
  slug
) => {

  return useQuery({
    queryKey: [
      "public-booking",
      slug,
    ],

    queryFn: () => getPublicData(slug),
    enabled: !!slug,
    retry: false,
    onError: (error) => {
      showError(
        getErrorMessage(error)
      );
    },
  });
};



export const useSlots = (
  slug,
  date
) => {

  return useQuery({
    queryKey: [
      "booking-slots",
      slug,
      date,
    ],

    queryFn: () =>
      getSlotsForDate(
        slug,
        date
      ),
    enabled:
      !!slug && !!date,
    retry: false,
    onError: (error) => {
      showError(
        getErrorMessage(error)
      );
    },
  });
};



export const useCreateBooking =
  (slug, date) => {

    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: (data) =>  createBooking(slug, data),

      onSuccess: (data) => {

        showSuccess(
          data?.message || "Booking created successfully"
        );

        queryClient.invalidateQueries({
          queryKey: [
            "booking-slots",
            slug,
            date,
          ],
        });
      },
      onError: (error) => {
        showError(
          getErrorMessage(error)
        );
      },
    });
  };