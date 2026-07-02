import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

function App() {
  const [email, setEmail] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  function validate() {
    let isValid = true;

    if (email.trim() === "") {
      setEmailError("Please Enter the Valid email");
      isValid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
      setEmailError("Please Enter the valid email address");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (password.trim() === "") {
      setPasswordError("Your password must contain 4-10 characters");
      isValid = false;
    } else if (password.length < 4 || password.length > 10) {
      setPasswordError("Your password must contain 4-10 characters.");
      isValid = false;
    } else {
      setPasswordError("");
    }
    return isValid;
  }

  function handleSubmit() {
    setServerError("");
    if (validate()) {
      setLoading(true);

     const url = isSignUp
  ? "https://netflix-login-backend-rhin.onrender.com/signup"
  : "https://netflix-login-backend-rhin.onrender.com/login";

      axios
        .post(url, {
          email: email,
          password: password,
        })
        .then(function (response) {
          setLoading(false);
          console.log("Server response:", response.data);

          if (response.data.success) {
            if (isSignUp) {
              // signup success -> DOnt navigate to dashboard
              setIsSignUp(false);
              setEmail("");
              setPassword("");
              setServerError(response.data.message);
            } else {
              // login success ->    navigate to dashboard
              navigate("/dashboard");
            }
          } else {
            // success: false -> wrong email/password, message send
            setServerError(response.data.message);
          }
        })
        .catch(function (error) {
          setLoading(false);
          console.log("Error:", error);
          setServerError("Something went wrong. Please try again.");
        });
    }
  }

  return (
    <div className="min-h-screen bg-black relative">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/7a8c0067-a424-4e06-84e4-8e6d41c519dd/the_night_agent_702x1024_title_card_v3.webp"
          alt="background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-10 px-6 py-5 md:px-12">
        <h1 className="text-red-600 text-3xl md:text-4xl font-extrabold tracking-wider">
          NETFLIX
        </h1>
      </nav>

      {/* Login Form */}
      <div className="relative z-10 flex justify-center items-center px-4">
        <div className="bg-black/75 rounded-lg p-8 md:p-14 w-full max-w-md">
          <h2 className="text-white text-3xl font-bold mb-7">Sign In</h2>

          {/* Email Input */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubmit();
                }
              }}
              className="w-full p-4 rounded-md bg-zinc-800 text-white placeholder-gray-400
                         focus:outline-none text-sm border border-zinc-600 focus:border-white"
            />
            {emailError && (
              <p className="text-orange-500 text-xs mt-1">{emailError}</p>
            )}
          </div>

          {/* Password Input */}
          <div className="mb-6 ">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSubmit();
                  }
                }}
                className="w-full p-4 rounded-md bg-zinc-800 text-white placeholder-gray-400
                         focus:outline-none text-sm border border-zinc-600 focus:border-white"
              />

              {/* Show hide box */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm
                 hover:text-white cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* checkout box */}
            <div className="flex items-center mb-1 mt-2">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 accent-red-600 cursor-pointer"
              />
              <label
                htmlFor="rememberMe"
                className="ml-2 text-gray-400 text-sm cursor-pointer"
              >
                Remember me
              </label>
            </div>

            {passwordError && (
              <p className="text-orange-500 text-xs mt-1">{passwordError}</p>
            )}
          </div>

          {/* Sign In Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold
             rounded-md text-base transition duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                {isSignUp ? "Signing Up..." : "Signing In..."}
              </>
            ) : isSignUp ? (
              "Sign Up"
            ) : (
              "Sign In"
            )}
          </button>
          {/* Server Error */}
          {serverError && (
            <div className="text-orange-500 text-xs mt-1">{serverError}</div>
          )}

          {/* Sign In <-> Sign Up toggle link */}
          <div className="text-gray-400 text-sm mt-6">
            {isSignUp ? "Already have an account?" : "New to Netflix?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setServerError("");
                setEmail("");
                setPassword("");
                setEmailError("");
                setPasswordError("");
              }}
              className="text-white hover:underline cursor-pointer"
            >
              {isSignUp ? "Sign in now" : "Sign up now"}
            </button>
          </div>
        </div>
      </div>

      {/* footer */}

      <Footer />
    </div>
  );
}

export default App;
