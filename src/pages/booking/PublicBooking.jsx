import {
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import {
  useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  CalendarDays,
  Clock3,
} from "lucide-react";

import Container from "../../components/common/Container";

import Button from "../../components/common/Button";

import Loader from "../../components/common/Loader";

import {
  usePublicData,
  useSlots,
  useCreateBooking,
} from "../../hooks/useBooking";

import {
  bookingSchema,
} from "../../validations/booking.validation";

import {
  showError,
} from "../../utils/toast";

const PublicBooking = () => {

  const { slug } = useParams();

  const [selectedDate, setSelectedDate] =
    useState("");

  const [selectedSlot, setSelectedSlot] =
    useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({

    resolver: zodResolver(
      bookingSchema
    ),

    mode: "onChange",

    defaultValues: {
      name: "",
      email: "",
    },
  });


  const {
    data,
    isLoading,
    isError,
  } = usePublicData(slug);


  const {
    data: slotsData,
    isLoading: slotsLoading,
  } = useSlots(
    slug,
    selectedDate
  );


  const {
    mutate,
    isPending,
  } = useCreateBooking(
    slug,
    selectedDate
  );


  const onSubmit = (formData) => {

    if (!selectedSlot) {

      return showError(
        "Please select a slot"
      );
    }

    mutate({
      date: selectedDate,

      startTime:
        selectedSlot.startTime,

      endTime:
        selectedSlot.endTime,

      ...formData,
    });

    reset({
      name: "",
      email: "",
    });
  };


  if (isLoading) {
    return <Loader />;
  }


  if (isError || !data?.data?.user) {

    return (
      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
        "
      >

        <div className="text-center">

          <h1
            className="
              text-5xl
              font-bold
            "
          >
            404
          </h1>

          <p
            className="
              text-gray-500
              mt-3
            "
          >
            Invalid booking link
          </p>

        </div>

      </div>
    );
  }


  const availability =
  data?.data?.dates || [];

  const slots =
    slotsData?.slots || [];


  return (
    <div
      className="
        min-h-screen
        bg-slate-100
        py-10
      "
    >

      <Container>

        <div
          className="
            max-w-5xl
            mx-auto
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

            <h1
              className="
                text-3xl
                font-bold
              "
            >
              {
                data?.data?.user?.name
              }
            </h1>

            <p
              className="
                text-gray-500
                mt-2
              "
            >
              Select a date and time
              to book a meeting.
            </p>


            <div className="mt-8">

              <h2
                className="
                  text-xl
                  font-semibold
                  mb-4
                "
              >
                Available Slots With Date
              </h2>

              <div
                className="
                  flex
                  flex-wrap
                  gap-3
                "
              >

                {availability.map(
                  (date) => (

                    <button
                      key={date}

                      onClick={() => {

                        setSelectedDate(
                          date
                        );

                        setSelectedSlot(
                          null
                        );
                      }}

                      className={`
                        px-4
                        py-3
                        rounded-xl
                        border
                        transition

                        ${selectedDate ===
                          date
                          ? "bg-black text-white"
                          : "bg-white"
                        }
                      `}
                    >

                      <div
                        className="
                          flex
                          items-center
                          gap-2
                        "
                      >

                        <CalendarDays
                          size={18}
                        />

                        {date}

                      </div>

                    </button>

                  )
                )}

              </div>

            </div>


            {selectedDate && (

              <div className="mt-10">

                <h2
                  className="
                    text-xl
                    font-semibold
                    mb-4
                  "
                >
                  Available Slots
                </h2>

                {slotsLoading ? (

                  <Loader />

                ) : slots.length ===
                  0 ? (

                  <p
                    className="
                      text-gray-500
                    "
                  >
                    No slots available
                  </p>

                ) : (

                  <div
                    className="
                      flex
                      flex-wrap
                      gap-3
                    "
                  >

                    {slots.map(
                      (slot, index) => (

                        <button
                          key={index}

                          onClick={() => {

                            setSelectedSlot(slot);

                            reset({
                              name: "",
                              email: "",
                            });
                          }}

                          className={`
                            px-4
                            py-3
                            rounded-xl
                            border
                            transition

                            ${selectedSlot
                              ?.startTime ===
                              slot.startTime
                              ? "bg-black text-white"
                              : "bg-white"
                            }
                          `}
                        >

                          <div
                            className="
                              flex
                              items-center
                              gap-2
                            "
                          >

                            <Clock3
                              size={18}
                            />

                            {
                              slot.startTime
                            }

                            {" - "}

                            {
                              slot.endTime
                            }

                          </div>

                        </button>

                      )
                    )}

                  </div>

                )}

              </div>

            )}

          </div>


          <div
            className="
              bg-white
              rounded-3xl
              shadow-md
              p-6
              h-fit
            "
          >

            <h2
              className="
                text-2xl
                font-semibold
                mb-6
              "
            >
              Booking Details
            </h2>


            {!selectedSlot ? (

              <p
                className="
                  text-gray-500
                "
              >
                Select a slot to continue.
              </p>

            ) : (

              <form
                onSubmit={handleSubmit(
                  onSubmit
                )}
                className="space-y-5"
              >

                <div
                  className="
                    border
                    rounded-2xl
                    p-4
                  "
                >

                  <p
                    className="
                      font-medium
                    "
                  >
                    Date:
                    {" "}
                    {selectedDate}
                  </p>

                  <p
                    className="
                      text-gray-600
                      mt-1
                    "
                  >
                    Time:
                    {" "}
                    {
                      selectedSlot.startTime
                    }
                    {" - "}
                    {
                      selectedSlot.endTime
                    }
                  </p>

                </div>


                <div>

                  <label
                    className="
                      block
                      text-sm
                      font-medium
                      mb-2
                    "
                  >
                    Name
                  </label>

                  <input
                    type="text"

                    placeholder="Enter your name"

                    {...register("name")}

                    className={`
                      w-full
                      border
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      transition

                      ${
                        errors.name
                          ? "border-red-500"
                          : "border-gray-300"
                      }
                    `}
                  />

                  {errors.name && (

                    <p
                      className="
                        text-red-500
                        text-sm
                        mt-1
                      "
                    >
                      {errors.name.message}
                    </p>

                  )}

                </div>


                <div>

                  <label
                    className="
                      block
                      text-sm
                      font-medium
                      mb-2
                    "
                  >
                    Email
                  </label>

                  <input
                    type="email"

                    placeholder="Enter your email"

                    {...register("email")}

                    className={`
                      w-full
                      border
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      transition

                      ${
                        errors.email
                          ? "border-red-500"
                          : "border-gray-300"
                      }
                    `}
                  />

                  {errors.email && (

                    <p
                      className="
                        text-red-500
                        text-sm
                        mt-1
                      "
                    >
                      {errors.email.message}
                    </p>

                  )}

                </div>


                <Button
                  type="submit"
                  disabled={isPending}
                >
                  {isPending
                    ? "Booking..."
                    : "Book Slot"}
                </Button>

              </form>

            )}

          </div>

        </div>

      </Container>

    </div>
  );
};

export default PublicBooking;