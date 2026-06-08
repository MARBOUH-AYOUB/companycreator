import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // ✅ handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ validation
  const validate = () => {
    let e = {};

    if (!form.name) e.name = "Name is required";

    if (!form.email) {
      e.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      e.email = "Invalid email format";
    }

    if (!form.password) {
      e.password = "Password is required";
    } else if (form.password.length < 6) {
      e.password = "Minimum 6 characters";
    }

    if (!form.confirmPassword) {
      e.confirmPassword = "Confirm your password";
    } else if (form.password !== form.confirmPassword) {
      e.confirmPassword = "Passwords do not match";
    }

    return e;
  };

  // ✅ submit
  const handleRegister = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setLoading(true);

      const res = await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      // ✅ SAVE TOKEN
localStorage.setItem(
  "token",
  res.data.token
);

// ✅ REDIRECT
navigate("/dashboard");

    } catch (err) {
      console.error(err);

      setErrors({
        api:
          err.response?.data?.message ||
          "Registration failed",
      });
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 relative">

    {/* BACKGROUND SHAPES */}
    <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-20"></div>
    <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-20"></div>

    <div className="w-full max-w-lg px-6 relative">

      <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-xl border">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleRegister} className="space-y-5">

          {/* NAME */}
          <div>
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className={`w-full p-4 border rounded-xl outline-none transition
              ${errors.name
                ? "border-red-500"
                : "border-gray-300 focus:border-blue-500"}`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <input
              name="email"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              className={`w-full p-4 border rounded-xl outline-none transition
              ${errors.email
                ? "border-red-500"
                : "border-gray-300 focus:border-blue-500"}`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className={`w-full p-4 border rounded-xl outline-none transition
              ${errors.password
                ? "border-red-500"
                : "border-gray-300 focus:border-blue-500"}`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              className={`w-full p-4 border rounded-xl outline-none transition
              ${errors.confirmPassword
                ? "border-red-500"
                : "border-gray-300 focus:border-blue-500"}`}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* API ERROR */}
          {errors.api && (
            <p className="text-red-600 text-center text-sm">
              {errors.api}
            </p>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl 
            hover:bg-blue-700 hover:scale-[1.02] transition duration-300"
          >
            {loading ? "Creating account..." : "Register"}
          </button>

        </form>

        {/* LOGIN LINK */}
        <p className="text-sm text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  </div>
);
}

export default Register;