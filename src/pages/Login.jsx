import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import Input from "../components/Input";
import axiosConfig from "../util/AxiosConfig";
import { API_BASE_URL } from "../util/ApiEndpoints";
import { LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { AppContext } from "../context/AppContext";
import ValidateEmail from "../util/ValidateEmail";
import ValidatePassword from "../util/ValidatePassword";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { setUser } = useContext(AppContext);

  const navigate = useNavigate();

  const submitLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    if (!ValidateEmail(email)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    } else if (ValidatePassword(password) === false) {
      setError("Invalid password format.");
      setIsLoading(false);
      return;
    }
    setError("");
    try {
      const response = await axiosConfig.post(API_BASE_URL + "/login", {
        email,
        password,
      });
      const { user, token } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        setUser(user);
        toast.success("Login successful!");
        navigate("/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "An error occurred during login."
      );
      return;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-xl p-8 max-h-[90vh] overflow-y-auto">
      <h3 className="pt-3 pb-3 font-bold text-3xl dark:text-gray-800 text-center cursor-default">
        Welcome Back!
      </h3>
      <p className="pb-5 text-sm dark:text-gray-600 text-center cursor-default">
        Every Expense Counted, Every Income Tracked.
      </p>
      <form onSubmit={submitLogin} className="space-y-4">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
          placeholder="name@gmail.com"
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(null);
          }}
          placeholder="************"
        />

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className={`flex justify-center text-center w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold mt-5 py-3 px-4 
          rounded-lg hover:opacity-90 focus:ring-4 focus:ring-purple-300 transition duration-300 transform hover:scale-105 ${
            isLoading ? "cursor-not-allowed opacity-50" : ""
          }`}
        >
          {isLoading ? (
            <>
              <LoaderCircle className="animate-spin w-5 h-5" /> Logging In....
            </>
          ) : (
            "LOGIN"
          )}
          <i className="fas fa-arrow-right ml-2"></i>
        </button>
      </form>

      <div className="flex flex-col mt-4 items-center justify-center text-sm">
        <h3>
          <span className="cursor-default dark:text-gray-700">
            Don't have an account?
          </span>
          <Link to="/signup" className="group text-blue-700">
            <span className="bg-left-bottom ml-1 bg-gradient-to-r from-blue-600 to-blue-800 bg-[length:0%_2px] bg-no-repeat group-hover:bg-[length:100%_2px] transition-all duration-500 ease-out">
              Sign Up
            </span>
          </Link>
        </h3>
      </div>
    </div>
  );
};

export default Login;
