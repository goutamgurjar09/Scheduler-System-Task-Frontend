const Input = ({
  label,
  type = "text",
  name,
  register,
  error,
  placeholder,
}) => {

  return (
    <div>

      <label
        className="
          block
          mb-2
          text-sm
          font-medium
        "
      >
        {label}
      </label>

      <input
        key={name}

        type={type}

        placeholder={placeholder}

        defaultValue=""

        {...register(name)}

        className={`
          w-full
          border
          rounded-xl
          px-4
          py-3
          outline-none

          ${
            error
              ? "border-red-500"
              : "border-gray-300"
          }
        `}
      />

      {error && (

        <p
          className="
            text-red-500
            text-sm
            mt-1
          "
        >
          {error.message}
        </p>

      )}

    </div>
  );
};

export default Input;