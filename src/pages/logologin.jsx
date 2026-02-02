import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, IdCard, Lock, Users } from "lucide-react";
import logo from "../assets/logo.png";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [formData, setFormData] = useState({
    accountId: "",
    userId: "",
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  /* ================= HANDLERS ================= */

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!role) newErrors.role = "Please select a role";

    if (
      ["Lab Admin", "Collection Center Admin", "Franchise Admin"].includes(role)
    ) {
      if (!formData.username.trim())
        newErrors.username = "Username / Email is required";
    }

    if (role === "Employee") {
      if (!formData.accountId.trim())
        newErrors.accountId = "Account ID is required";
      if (!formData.username.trim())
        newErrors.username = "Username / Email is required";
    }

    if (role === "User") {
      if (!formData.userId.trim())
        newErrors.userId = "User ID is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Login Data:", { role, ...formData });

    if (onLogin) onLogin();

    if (role === "Lab Admin") {
      navigate("/home");
    }
  };

  /* ================= UI ================= */

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-cyan-800 to-slate-800">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl w-[90%] max-w-md p-8">

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <img src={logo} alt="Logo" className="w-20 h-20 mb-2" />
          <h2 className="text-2xl font-bold text-white">
            SilverLeaf Diagnostic Center
          </h2>
          <p className="text-sm text-cyan-100">Login Portal</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* ROLE */}
          <div>
            <label className="block text-sm text-cyan-100 mb-1">
              Select Role
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full pl-10 px-4 py-2 rounded-md bg-white/90 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="">-- Select Role --</option>
                <option>Lab Admin</option>
                <option>Collection Center Admin</option>
                <option>Franchise Admin</option>
                <option>Employee</option>
                <option>User</option>
              </select>
            </div>
            {errors.role && (
              <p className="text-red-400 text-sm mt-1">{errors.role}</p>
            )}
          </div>

          {/* ACCOUNT ID (Employee) */}
          {role === "Employee" && (
            <div>
              <label className="block text-sm text-cyan-100 mb-1">
                Account ID
              </label>
              <div className="relative">
                <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" />
                <input
                  name="accountId"
                  onChange={handleChange}
                  className="w-full pl-10 px-4 py-2 rounded-md bg-white/90"
                />
              </div>
              {errors.accountId && (
                <p className="text-red-400 text-sm mt-1">{errors.accountId}</p>
              )}
            </div>
          )}

          {/* USER ID (User) */}
          {role === "User" && (
            <div>
              <label className="block text-sm text-cyan-100 mb-1">
                User ID
              </label>
              <div className="relative">
                <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" />
                <input
                  name="userId"
                  onChange={handleChange}
                  className="w-full pl-10 px-4 py-2 rounded-md bg-white/90"
                />
              </div>
              {errors.userId && (
                <p className="text-red-400 text-sm mt-1">{errors.userId}</p>
              )}
            </div>
          )}

          {/* USERNAME / EMAIL */}
          {role && role !== "User" && (
            <div>
              <label className="block text-sm text-cyan-100 mb-1">
                Username / Email
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" />
                <input
                  name="username"
                  onChange={handleChange}
                  className="w-full pl-10 px-4 py-2 rounded-md bg-white/90"
                />
              </div>
              {errors.username && (
                <p className="text-red-400 text-sm mt-1">{errors.username}</p>
              )}
            </div>
          )}

          {/* PASSWORD */}
          {role && (
            <div>
              <label className="block text-sm text-cyan-100 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600" />
                <input
                  type="password"
                  name="password"
                  onChange={handleChange}
                  className="w-full pl-10 px-4 py-2 rounded-md bg-white/90"
                />
              </div>
              {errors.password && (
                <p className="text-red-400 text-sm mt-1">{errors.password}</p>
              )}
            </div>
          )}

          {/* LOGIN BUTTON */}
          {role && (
            <button
              type="submit"
              className="block mx-auto px-8 py-2 rounded-md text-white bg-cyan-600 hover:bg-cyan-700 transition"
            >
              Login
            </button>
          )}
        </form>

        <p className="text-center text-xs text-cyan-100 mt-6">
          © 2026 SilverLeaf Diagnostic Center
        </p>
      </div>
    </div>
  );
};

export default Login;
