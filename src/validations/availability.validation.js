import { z } from "zod";

export const availabilitySchema =
  z
    .object({

      date: z
        .string()
        .min(1, "Date is required"),

      startTime: z
        .string()
        .min(1, "Start time is required"),

      endTime: z
        .string()
        .min(1, "End time is required"),
    })

    .refine(
      (data) =>
        data.startTime <
        data.endTime,

      {
        message:
          "End time must be greater than start time",

        path: ["endTime"],
      }
    );