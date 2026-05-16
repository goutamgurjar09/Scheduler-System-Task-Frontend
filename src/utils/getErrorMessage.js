const getErrorMessage = (error) => {

  if (
    error?.response?.data?.errors &&
    Array.isArray(
      error.response.data.errors
    )
  ) {

    return error.response.data.errors
      .map((err) => err.msg)
      .join(", ");
  }


  if (
    error?.response?.data?.message
  ) {
    return error.response.data.message;
  }


  return "Something went wrong";
};

export default getErrorMessage;