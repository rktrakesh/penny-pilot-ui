import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Input from "../components/Input";
import ValidateEmail from "../util/ValidateEmail";
import ValidatePassword from "../util/ValidatePassword";
import { API_BASE_URL } from "../util/ApiEndpoints";
import { LoaderCircle } from "lucide-react";
import axiosConfig from "../util/AxiosConfig";
import toast from "react-hot-toast";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    password: false,
  });

  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    if (fullName.trim() === "") {
      setError("Full name is required.");
      setIsLoading(false);
      return;
    } else if (!ValidateEmail(email)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    } else if (ValidatePassword(password) === false) {
      setError(
        "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      );
      setIsLoading(false);
      return;
    }
    setError("");

    // Signup logic here
    try {
      const response = await axiosConfig.post(API_BASE_URL + "/register", {
        fullName,
        email,
        password,
      });
      if (response.status === 201) {
        toast.success(
          "Account created successfully! Please check your email to activate your account."
        );
        navigate("/login");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "An error occurred during signup."
      );
      return;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-xl p-8 max-h-[90vh] overflow-y-auto">
      <h3 className="pt-3 pb-3 font-bold text-3xl dark:text-gray-800 text-center cursor-default">
        Create An Account
      </h3>
      <p className="pb-5 text-sm dark:text-gray-600 text-center cursor-default">
        Every Expense Counted, Every Income Tracked.
      </p>
      <form onSubmit={handleSignUp} className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            setError(null);
          }}
          onBlur={() => setTouched({ ...touched, fullName: true })}
          placeholder="Enter your full name"
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
          onBlur={() => setTouched({ ...touched, fullName: true })}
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
          onBlur={() => setTouched({ ...touched, fullName: true })}
          placeholder="***********"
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
              <LoaderCircle className="animate-spin w-5 h-5" /> Signing Up.....
            </>
          ) : (
            "Sign Up"
          )}
          <i className="fas fa-arrow-right ml-2"></i>
        </button>
      </form>

      <div className="flex flex-col mt-4 items-center justify-center text-sm">
        <h3>
          <span className="cursor-default dark:text-gray-700">
            Already have an account?
          </span>
          <Link to="/login" className="group text-blue-700">
            <span className="bg-left-bottom ml-1 bg-gradient-to-r from-blue-600 to-blue-800 bg-[length:0%_2px] bg-no-repeat group-hover:bg-[length:100%_2px] transition-all duration-500 ease-out">
              Log In
            </span>
          </Link>
        </h3>
      </div>
    </div>
  );
};

export default Signup;
