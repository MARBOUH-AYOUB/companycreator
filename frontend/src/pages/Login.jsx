import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  
useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    navigate("/dashboard");
  }
}, []);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // validation
  const validate = () => {
    let e = {};

    if (!form.email) {
      e.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      e.email = "Invalid email format";
    }

    if (!form.password) {
      e.password = "Password is required";
    }

    return e;
  };

 
  const handleLogin = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setLoading(true);

      const res = await API.post("/auth/login", form);

      // 🔐 save token
      localStorage.setItem("token", res.data.token);

      // 👉 redirect
      navigate("/dashboard");

    } catch (err) {
      console.error(err);

      setErrors({
        api:
          err.response?.data?.message ||
          "Invalid email or password",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">

  <div className="w-full max-w-lg px-6">

    <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-xl border">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-center mb-6">
        Login
      </h2>

      <form onSubmit={handleLogin} className="space-y-5">

        {/* Email */}
        <div>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            className={`w-full p-4 border rounded-xl outline-none transition 
            ${errors.email
              ? "border-red-500"
              : "border-gray-300 focus:border-blue-500"}`}
          />
        </div>

        {/* Password */}
        <div>
          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            className={`w-full p-4 border rounded-xl outline-none transition 
            ${errors.password
              ? "border-red-500"
              : "border-gray-300 focus:border-blue-500"}`}
          />
        </div>

        {/* ERROR */}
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
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

      {/* LINK */}
      <p className="text-sm text-center mt-6">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-blue-600 font-medium hover:underline"
        >
          Register
        </Link>
      </p>

    </div>

  </div>
</div>
  );
}

export default Login;