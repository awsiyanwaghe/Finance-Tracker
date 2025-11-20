import { createContext, useContext, useReducer, useEffect } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case "AUTH_START":
      return { ...state, loading: true, error: null };

    case "AUTH_SUCCESS":
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };

    case "AUTH_FAIL":
      return { ...state, loading: false, error: action.payload };

    case "LOGOUT":
      return { user: null, token: null, loading: false, error: null };

    case "CLEAR_ERROR":
      return { ...state, error: null };

    default:
      return state;
  }
};

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user profile if token exists
  useEffect(() => {
    if (state.token && !state.user) {
      getUserProfile();
    }
  }, [state.token]);

  const getUserProfile = async () => {
    try {
      dispatch({ type: "AUTH_START" });
      const response = await authAPI.getProfile(state.token);

      const user = response.data;

      // store user in localStorage
      localStorage.setItem("user", JSON.stringify(user));

      dispatch({
        type: "AUTH_SUCCESS",
        payload: { user, token: state.token },
      });
    } catch (error) {
      dispatch({
        type: "AUTH_FAIL",
        payload:
          error.response?.data?.message || "Failed to get user profile",
      });
      logout();
    }
  };

  const signup = async (userData) => {
    try {
      dispatch({ type: "AUTH_START" });
      const response = await authAPI.signup(userData);

      const { user, token } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      dispatch({
        type: "AUTH_SUCCESS",
        payload: { user, token },
      });

      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Signup failed";
      dispatch({ type: "AUTH_FAIL", payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const signin = async (credentials) => {
    try {
      dispatch({ type: "AUTH_START" });
      const response = await authAPI.signin(credentials);

      const { user, token } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      dispatch({
        type: "AUTH_SUCCESS",
        payload: { user, token },
      });

      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Signin failed";
      dispatch({ type: "AUTH_FAIL", payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch({ type: "LOGOUT" });
  };

  const clearError = () => dispatch({ type: "CLEAR_ERROR" });

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        token: state.token,
        loading: state.loading,
        error: state.error,
        signup,
        signin,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
