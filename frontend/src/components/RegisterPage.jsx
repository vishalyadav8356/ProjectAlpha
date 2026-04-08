import { useState } from "react";
import axios from "axios";

export default function ShadowForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [strength, setStrength] = useState(0);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm({ ...form, [id]: value });

    if (id === "password") {
      checkStrength(value);
    }
  };

  const checkStrength = (val) => {
    let s = 0;
    if (val.length > 5) s++;
    if (/[A-Z]/.test(val)) s++;
    if (/[0-9]/.test(val)) s++;
    if (/[^A-Za-z0-9]/.test(val)) s++;
    setStrength(s);
  };

  const validate = () => {
    let newErrors = {};

    if (form.username.length < 3)
      newErrors.username = "Minimum 3 characters";

    if (!form.email.includes("@"))
      newErrors.email = "Invalid email";

    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Mismatch detected";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", form);

      alert("🟣 Welcome, Shadow Monarch.");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("System Error ⚠️");
    }
  };

  const strengthColors = [
    "bg-red-500",
    "bg-orange-400",
    "bg-yellow-300",
    "bg-purple-600",
    "bg-cyan-400",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_center,_#0a0015,_#050507_70%)] p-4">
      
      <div className="w-full max-w-sm backdrop-blur-xl bg-white/5 border border-purple-500/30 rounded-xl p-6 sm:p-8 shadow-[0_0_25px_rgba(122,0,255,0.5)]">

        <h2 className="text-center text-xl sm:text-2xl text-[#eaeaff] mb-6 tracking-widest drop-shadow-[0_0_8px_#7a00ff] font-semibold">
          ⚔️ SYSTEM ACCESS
        </h2>

        <form onSubmit={handleSubmit} className="space-y-7
        ">

          <div>
            <input
              id="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Hunter Name"
              className="w-full p-3 rounded bg-white/10 text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.username && (
              <p className="text-red-400 text-xs mt-1">{errors.username}</p>
            )}
          </div>

          <div>
            <input
              id="email"
              value={form.email}
              onChange={handleChange}
              placeholder="System ID"
              className="w-full p-3 rounded bg-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-400"
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div className="relative">
            <input
              id="password"
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Secret Code"
              className="w-full p-3 rounded bg-white/10 text-white outline-none focus:ring-2 focus:ring-purple-500"
            />

            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3 cursor-pointer text-gray-300"
            >
              👁️
            </span>

            <div className="h-1 mt-2 rounded bg-white/10 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${strengthColors[strength]}`}
                style={{ width: `${strength * 25}%` }}
              />
            </div>
          </div>

          <div>
            <input
              id="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Code"
              className="w-full p-3 rounded bg-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-400"
            />
            {errors.confirmPassword && (
              <p className="text-red-400 text-xs mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>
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