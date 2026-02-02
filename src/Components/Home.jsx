import React, { useState } from "react";
import "./Home.css";
import logo from "../assets/logo.png";
import Dashboard from "../pages/Dashboard";

const menus = [
  { title: "Patient", items: ["Patient Registration", "Search for Test", "Out Sourcing test"] },
  { title: "Master", items: ["Test Master", "Doctor Master", "Category Master"] },
  { title: "Configuration", items: ["Software Settings", "Lab Signature", "User Management"] },
];

const normalLinks = ["Result", "Report", "Help"];

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* ===== Small Top Header ===== */}
      <div className="w-full bg-gradient-to-r from-gray-900 via-gray-700 to-gray-800 shadow-md text-white text-sm sm:text-base">
        <div className="max-w-7xl mx-auto px-4 py-1 flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Left: Animated Message */}
          <div className="flex justify-center sm:justify-start overflow-hidden text-center sm:text-left">
            <span className="inline-block font-semibold tracking-widest space-x-2">
              <span className="inline-block animate-slideFade delay-0">
                🩺 Care Beyond Time
              </span>
              <span className="inline-block animate-slideFade delay-200">
                • 🔬 Science You Trust
              </span>
              <span className="inline-block animate-slideFade delay-400">
                • 🕒 24/7 Support
              </span>
            </span>
          </div>

          {/* Right: Contact Info */}
          <div className="flex flex-col sm:flex-row justify-center sm:justify-end gap-1 sm:gap-7 text-center sm:text-right">
            <span>📧 silverleafdignos@gmail.com</span>
            <span>📞 8989898989</span>
          </div>
        </div>
      </div>

      {/* ===== Main Header ===== */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-800 via-cyan-700 to-cyan-600 shadow-xl">
        <div className="max-w-7xl mx-auto w-full px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Logo + Title (logo slightly left) */}
          <div className="flex items-center gap-5 md:ml-[-110px]"> {/* shifted logo slightly left */}
            <img
              src={logo}
              alt="SilverLeaf Logo"
              className="w-24 h-16 md:w-32 md:h-16 object-contain drop-shadow-lg"
            />
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-teal-100 drop-shadow-2xl">
              SilverLeaf Diagnostic Center
            </h1>
          </div>

          {/* Hamburger for Mobile */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <nav
            className={`flex-col md:flex-row md:flex items-center gap-5 md:gap-10 ${
              mobileMenuOpen ? "flex" : "hidden md:flex"
            } text-white`}
          >
            {menus.map((menu) => (
              <div key={menu.title} className="relative group">
                <span className="cursor-pointer font-semibold text-lg md:text-xl relative">
                  {menu.title}
                </span>
                {/* Dropdown */}
                <div className="absolute left-0 mt-2 w-48 rounded-lg bg-gradient-to-r from-slate-800 via-cyan-700 to-cyan-600 text-white text-base shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 origin-top z-10">
                  <ul className="py-2">
                    {menu.items.map((item) => (
                      <li
                        key={item}
                        className="px-6 py-2 hover:bg-cyan-100 hover:text-cyan-700 cursor-pointer transition"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {normalLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-lg md:text-xl font-semibold hover:underline"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* ===== Dashboard Content ===== */}
      <main className="bg-gray-100 min-h-screen">
        <Dashboard />
      </main>

      {/* ===== Animations ===== */}
      <style>
        {`
        @keyframes slideFade {
          0% { opacity: 0; transform: translateX(-30px); }
          20% { opacity: 1; transform: translateX(0); }
          80% { opacity: 1; transform: translateX(0); }
          100% { opacity: 0; transform: translateX(30px); }
        }
        .animate-slideFade {
          animation: slideFade 6s ease-in-out infinite;
        }
        .delay-0 { animation-delay: 0s; }
        .delay-200 { animation-delay: 0.8s; }
        .delay-400 { animation-delay: 1.6s; }
      `}
      </style>
    </>
  );
};

export default Home;
