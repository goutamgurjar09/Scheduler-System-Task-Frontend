import { Link } from "react-router-dom";

const NotFound = () => {

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-slate-100
        px-4
      "
    >

      <div
        className="
          bg-white
          rounded-3xl
          shadow-lg
          p-10
          max-w-md
          w-full
          text-center
        "
      >

        {/* 404 */}
        <h1
          className="
            text-7xl
            font-bold
            text-black
          "
        >
          404
        </h1>

        {/* Title */}
        <h2
          className="
            text-2xl
            font-semibold
            mt-4
          "
        >
          Page Not Found
        </h2>

        {/* Description */}
        <p
          className="
            text-gray-500
            mt-3
            leading-relaxed
          "
        >
          The page you are looking for
          does not exist or may have
          been moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="
            inline-block
            mt-6
            bg-black
            text-white
            px-6
            py-3
            rounded-xl
            hover:bg-gray-800
            transition
          "
        >
          Go Back Home
        </Link>

      </div>

    </div>
  );
};

export default NotFound;