import {
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import {
  createAvailability,
  getMyAvailability,
  getBookingLink,
} from "../api/availability.api";
import getErrorMessage from "../utils/getErrorMessage";
import {
  showSuccess,
  showError,
} from "../utils/toast";

export const useCreateAvailability =
  () => {
    return useMutation({
      mutationFn:   createAvailability,
      onSuccess: (data) => {
        showSuccess(
          data?.message ||
          "Availability created successfully"
        );
      },
      onError: (error) => {
        showError(
          getErrorMessage(error)
        );
      },
    });
  };


export const useGetAvailability =
  () => {

    return useQuery({
      queryKey: [
        "availability",
      ],
      queryFn: getMyAvailability,
      retry: false,
      onSuccess: (data) => {
        showSuccess(
          data?.message ||
          "Availability fetched successfully"
        );
      },
      onError: (error) => {
        showError(
          getErrorMessage(error)
        );
      },
    });
  };

