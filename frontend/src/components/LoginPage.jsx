import { useState } from "react";
import axios from "axios";

export default function ShadowLogin() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);

  // Handle input
  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm({ ...form, [id]: value });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        form,
        { withCredentials: true }
      );

      alert("🟣 Welcome back, Hunter.");
      console.log(res.data);

    } catch (err) {
      if (err.response?.data) {
        setErrors({
          general: err.response.data.message,
        });
      } else {
        setErrors({ general: "System error ⚠️" });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_center,_#0a0015,_#050507_70%)] p-4">

      <div className="w-full max-w-md backdrop-blur-xl bg-white/5 border border-purple-500/30 rounded-xl p-6 sm:p-8 shadow-[0_0_25px_rgba(122,0,255,0.5)]">

        <h2 className="text-center text-xl sm:text-2xl text-white mb-6 tracking-widest drop-shadow-[0_0_8px_#7a00ff]">
          ⚔️ SYSTEM LOGIN
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Username or Email */}
          <div>
            <input
              id="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Hunter Name / Email"
              className="w-full p-3 rounded bg-white/10 text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <input
              id="password"
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Secret Code"
              className="w-full p-3 rounded bg-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-400"
            />

            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3 cursor-pointer text-gray-300"
            >
              👁️
            </span>
          </div>

          {/* Error Message */}
          {errors.general && (
            <p className="text-red-400 text-sm text-center">
              {errors.general}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded bg-gradient-to-r from-purple-600 to-indigo-800 text-white font-bold tracking-wide hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_#7a00ff]"
          >
            ENTER SYSTEM
          </button>

        </form>
      </div>
    </div>
  );
}