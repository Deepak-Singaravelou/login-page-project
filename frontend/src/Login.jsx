import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaEnvelope, FaLock } from "react-icons/fa";

function Login() {

  // STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // WEEK 11 STATES
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();


  // LOGIN FUNCTION
  const handleLogin = async () => {

    setError("");

    // REQUIRED VALIDATION
    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    // EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Enter valid email");
      return;
    }

    // PASSWORD VALIDATION
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {

      setLoading(true);

      const res = await fetch(
        "http://localhost:3000/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await res.json();

      // API ERROR HANDLING
      if (!res.ok) {
        setError(data.message);
        setLoading(false);
        return;
      }

      // STORE AUTH DATA
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", data.user.name);
      localStorage.setItem("role", data.user.role);

      navigate("/dashboard");

    } catch (err) {

      setError("Server error. Try again later.");

    } finally {

      setLoading(false);

    }
  };


  return (

    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse 80% 80% at 50% -10%,#312e81 0%,#0f0f11 60%)"
      }}
    >

      <div
        className="w-full max-w-sm rounded-2xl border border-white/10 backdrop-blur-2xl overflow-hidden"
        style={{
          background: "rgba(15,15,20,0.92)"
        }}
      >

        <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

        <div className="p-6">

          <h2 className="text-lg font-semibold text-white text-center mb-6">
            Login
          </h2>

          {/* SOCIAL BUTTONS */}
          <div className="flex gap-3 mb-5">

            <button
              className="flex items-center justify-center gap-2 w-1/2 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white/70 hover:bg-white/10 transition"
            >
              <FcGoogle size={18} />
              Google
            </button>

            <button
              className="flex items-center justify-center gap-2 w-1/2 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white/70 hover:bg-white/10 transition"
            >
              <FaApple size={16} />
              Apple
            </button>

          </div>

          {/* DIVIDER */}
          <div className="flex items-center mb-4 text-white/30">
            <hr className="flex-grow border-white/10" />
            <span className="px-2 text-xs">
              or
            </span>
            <hr className="flex-grow border-white/10" />
          </div>


          {/* ERROR MESSAGE */}
          {error && (
            <p className="text-red-400 text-sm mb-4 text-center">
              {error}
            </p>
          )}


          {/* EMAIL */}
          <div
            className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 mb-4 focus-within:ring-2 focus-within:ring-indigo-500/20"
          >

            <FaEnvelope className="text-white/30 mr-2" />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white placeholder-white/25"
            />

          </div>


          {/* PASSWORD */}
          <div
            className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 mb-5 focus-within:ring-2 focus-within:ring-indigo-500/20"
          >

            <FaLock className="text-white/30 mr-2" />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white placeholder-white/25"
            />

          </div>


          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white transition-all shadow-lg shadow-indigo-900/40 disabled:opacity-50"
          >

            {loading ? "Loading..." : "Login"}

          </button>


          {/* SIGNUP LINK */}
          <p
            className="text-sm text-white/40 mt-4 text-center cursor-pointer hover:text-white"
            onClick={() => navigate("/signup")}
          >
            Don’t have an account? Sign Up
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;