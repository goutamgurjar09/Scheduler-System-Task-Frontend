import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  loginUser,
  registerUser,
  logoutUser,
} from "../api/auth.api";
import {
  showSuccess,
  showError,
} from "../utils/toast";
import getErrorMessage from "../utils/getErrorMessage";


export const useLogin = () => {

  const navigate = useNavigate();
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      localStorage.setItem(
        "token",
        data.data.token
      );
      localStorage.setItem(
        "user",
        JSON.stringify(
          data.data.user
        )
      );
      showSuccess(
        data.message || "Login successful"
      );
      if (data.data.token) {
        navigate("/dashboard");
      }
    },
    onError: (error) => {
      showError(
        getErrorMessage(error)
      );
    },
  });
};


export const useRegister = () => {

  const navigate = useNavigate();

  return useMutation({

    mutationFn: registerUser,

    onSuccess: (data) => {
      localStorage.setItem(
        "token",
        data.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          data.data.user
        )
      );

      showSuccess(
        data.message || "Registration successful" 
      );

      navigate("/login");
    },
    onError: (error) => {
      showError(
        getErrorMessage(error)
      );
    },
  });
};


export const useLogout = () => {

  const navigate = useNavigate();
  const logout = async () => {

    try {

      const response =
        await logoutUser();
      localStorage.removeItem(
        "token"
      );
      localStorage.removeItem(
        "user"
      );
      showSuccess(
        response.message || "Logout successful"
      );
      navigate("/login");

    } catch (error) {
      showError(
        getErrorMessage(error)
      );
    }
  };

  return { logout };
};