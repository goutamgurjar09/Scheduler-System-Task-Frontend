import { useState } from "react";
import dayjs from "dayjs";
import {
  Copy,
  CalendarDays,
  Clock3,
} from "lucide-react";
import {
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Navbar from "../../components/layout/Navbar";
import Container from "../../components/common/Container";
import Button from "../../components/common/Button";
import {
  useCreateAvailability,
} from "../../hooks/useAvailability";
import {
  availabilitySchema,
} from "../../validations/availability.validation";
import {
  showSuccess,
  showError,
} from "../../utils/toast";

const Dashboard = () => {

  const [savedSlots, setSavedSlots] =
    useState([]);

  const [bookingLink, setBookingLink] =
    useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({

    resolver: zodResolver(
      availabilitySchema
    ),

    mode: "onChange",

    defaultValues: {
      date: "",
      startTime: "",
      endTime: "",
    },
  });

  const { mutate, isPending } =
    useCreateAvailability();

  const onSubmit = (formData) => {

    mutate(formData, {

      onSuccess: (data) => {

        setSavedSlots((prev) => [
          ...prev,
          data.data,
        ]);

        reset({
          date: "",
          startTime: "",
          endTime: "",
        });
      },
    });
  };



  const handleGenerateLink =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem(
              "user"
            )
          );

        if (!user?.bookingSlug) {
          return;
        }

        const frontendLink =
          `${window.location.origin}/book/${user.bookingSlug}`;

        setBookingLink(
          frontendLink
        );

        showSuccess(
          "Booking link generated successfully"
        );

      } catch (error) {

        showError(
          "Failed to generate booking link"
        );
      }
    };



  const copyLink = async () => {

    try {

      await navigator.clipboard.writeText(
        bookingLink
      );

      showSuccess(
        "Link copied successfully"
      );

    } catch (error) {

      showError(
        "Failed to copy link"
      );
    }
  };



  return (
    <>
      <Navbar />

      <Container>

        <div className="py-10">

          <div className="mb-8">

            <h1
              className="
                text-3xl
                sm:text-4xl
                font-bold
              "
            >
              Dashboard
            </h1>

            <p
              className="
                text-gray-500
                mt-2
              "
            >
              Manage your availability
              and generate booking links.
            </p>

          </div>


          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-8
            "
          >

            <div
              className="
                bg-white
                rounded-3xl
                shadow-md
                p-6
              "
            >

              <h2
                className="
                  text-2xl
                  font-semibold
                  mb-6
                "
              >
                Add Availability
              </h2>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
              >

                <div>

                  <label
                    className="
                      text-sm
                      font-medium
                      mb-2
                      block
                    "
                  >
                    Select Date
                  </label>

                  <input
                    type="date"

                    min={dayjs().format(
                      "YYYY-MM-DD"
                    )}

                    {...register("date")}

                    className={`
                      w-full
                      border
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:ring-2

                      ${
                        errors.date
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-black"
                      }
                    `}
                  />

                  {errors.date && (

                    <p
                      className="
                        text-red-500
                        text-sm
                        mt-1
                      "
                    >
                      {errors.date.message}
                    </p>

                  )}

                </div>


                <div>

                  <label
                    className="
                      text-sm
                      font-medium
                      mb-2
                      block
                    "
                  >
                    Start Time
                  </label>

                  <input
                    type="time"

                    {...register("startTime")}

                    className={`
                      w-full
                      border
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:ring-2

                      ${
                        errors.startTime
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-black"
                      }
                    `}
                  />

                  {errors.startTime && (

                    <p
                      className="
                        text-red-500
                        text-sm
                        mt-1
                      "
                    >
                      {errors.startTime.message}
                    </p>

                  )}

                </div>


                <div>

                  <label
                    className="
                      text-sm
                      font-medium
                      mb-2
                      block
                    "
                  >
                    End Time
                  </label>

                  <input
                    type="time"

                    {...register("endTime")}

                    className={`
                      w-full
                      border
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:ring-2

                      ${
                        errors.endTime
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-black"
                      }
                    `}
                  />

                  {errors.endTime && (

                    <p
                      className="
                        text-red-500
                        text-sm
                        mt-1
                      "
                    >
                      {errors.endTime.message}
                    </p>

                  )}

                </div>


                <Button
                  type="submit"
                  disabled={isPending}
                >
                  {isPending
                    ? "Saving..."
                    : "Save Availability"}
                </Button>

              </form>

            </div>


            <div className="space-y-6">

              <div
                className="
                  bg-white
                  rounded-3xl
                  shadow-md
                  p-6
                "
              >

                <div
                  className="
                    flex
                    items-center
                    justify-between
                    gap-4
                  "
                >

                  <div>

                    <h2
                      className="
                        text-2xl
                        font-semibold
                      "
                    >
                      Booking Link
                    </h2>

                    <p
                      className="
                        text-sm
                        text-gray-500
                        mt-1
                      "
                    >
                      Share this link with others.
                    </p>

                  </div>

                  <Button
                    onClick={
                      handleGenerateLink
                    }
                    className="
                      w-auto
                      px-5
                    "
                  >
                    Generate Link
                  </Button>

                </div>

                {bookingLink && (

                  <div
                    className="
                      mt-5
                      border
                      rounded-xl
                      p-4
                      flex
                      items-center
                      justify-between
                      gap-4
                    "
                  >

                    <p
                      className="
                        text-sm
                        truncate
                      "
                    >
                      {bookingLink}
                    </p>

                    <button
                      onClick={copyLink}
                    >
                      <Copy size={20} />
                    </button>

                  </div>

                )}

              </div>


              <div
                className="
                  bg-white
                  rounded-3xl
                  shadow-md
                  p-6
                "
              >

                <h2
                  className="
                    text-2xl
                    font-semibold
                    mb-5
                  "
                >
                  Saved Availability
                </h2>

                {savedSlots.length === 0 ? (

                  <p
                    className="
                      text-gray-500
                    "
                  >
                    No availability added yet.
                  </p>

                ) : (

                  <div className="space-y-4">

                    {savedSlots.map(
                      (slot) => (

                        <div
                          key={slot._id}
                          className="
                            border
                            rounded-2xl
                            p-4
                            flex
                            justify-between
                            gap-4
                            flex-col
                            sm:flex-row
                          "
                        >

                          <div
                            className="
                              flex
                              items-center
                              gap-2
                            "
                          >
                            <CalendarDays size={18} />
                            {slot.date}
                          </div>

                          <div
                            className="
                              flex
                              items-center
                              gap-2
                            "
                          >
                            <Clock3 size={18} />

                            {slot.startTime}
                            {" - "}
                            {slot.endTime}

                          </div>

                        </div>

                      )
                    )}

                  </div>

                )}

              </div>

            </div>

          </div>

        </div>

      </Container>
    </>
  );
};

export default Dashboard;