import React, { useEffect, useState } from "react";
import {
  FaUserCircle,
  FaVials,
  FaClock,
  FaCheck,
  FaExclamationTriangle,
  FaProjectDiagram,
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { Transition } from "@headlessui/react";

/* ================= DATA ================= */

const statCards = [
  { title: "In Process", value: "1,358", sub: "Today: 165", color: "cyan", icon: FaClock },
  { title: "Pending", value: "92", sub: "Today: 79", color: "amber", icon: FaExclamationTriangle },
  { title: "Collected", value: "3000", sub: "Today: 150", color: "emerald", icon: FaVials },
  { title: "Completed", value: "2000", sub: "Today: 120", color: "indigo", icon: FaCheck },
  { title: "Critical", value: "180", sub: "Today: 90", color: "rose", icon: FaExclamationTriangle },
  { title: "Outsource", value: "230", sub: "Today: 150", color: "violet", icon: FaProjectDiagram },
];

const yesterdayBars = [
  { label: "Total Tests", value: 80, gradient: "from-violet-900 to-violet-300" },
  { label: "Samples Collected", value: 60, gradient: "from-red-800 to-amber-300" },
  { label: "Pending Tests", value: 25, gradient: "from-green-800 to-green-300" },
  { label: "Critical Tests", value: 10, gradient: "from-rose-800 to-rose-300" },
  { label: "Outsourcing Tests", value: 15, gradient: "from-indigo-800 to-indigo-300" },
];

const deptData = [
  { name: "Pathology", value: 55 },
  { name: "Radiology", value: 25 },
  { name: "Microbiology", value: 20 },
];

const statusData = [
  { name: "Completed", value: 60 },
  { name: "Pending", value: 25 },
  { name: "Critical", value: 15 },
];

const COLORS1 = ["#0891b2", "#16a34a", "#4f46e5"];
const COLORS2 = ["#16a34a", "#f59e0b", "#dc2626"];

/* ================= DASHBOARD ================= */

const Dashboard = () => {
  const [dateTime, setDateTime] = useState(new Date());
  const [openRow, setOpenRow] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const recentPatients = [
    {
      patientId: "P001",
      name: "John Doe",
      center: "Main Lab",
      tests: [
        { testName: "CBC", status: "Completed" },
        { testName: "LFT", status: "Pending" },
      ],
    },
    {
      patientId: "P002",
      name: "Sita Patel",
      center: "City Clinic",
      tests: [{ testName: "Thyroid", status: "Completed" }],
    },
  ];

  const getOverallStatus = (tests) => {
    if (tests.some((t) => t.status === "Critical")) return "Critical";
    if (tests.some((t) => t.status === "Pending")) return "Pending";
    return "Completed";
  };

  const statusColor = (status) => {
    switch (status) {
      case "Critical":
        return "bg-red-100 text-red-700";
      case "Pending":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-green-100 text-green-700";
    }
  };

  return (
    <div className="p-4 bg-slate-100 min-h-screen space-y-4">

      {/* ===== TOP BAR ===== */}
      <div className="flex justify-between items-center bg-white p-3 rounded-xl shadow">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            {dateTime.toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </h2>
          <p className="text-sm text-slate-500">
            {dateTime.toLocaleTimeString("en-IN")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700">Admin Dashboard</span>
          <FaUserCircle className="text-3xl text-cyan-700" />
        </div>
      </div>

      {/* ===== STAT CARDS ===== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {statCards.map((item, i) => (
          <StatCard key={i} {...item} />
        ))}
      </div>

      {/* ================= FILTERS ================= */}
      <div className="bg-white rounded-xl shadow p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 items-end">

          <div>
            <label className="text-xs text-slate-600">From Date</label>
            <input type="date" className="w-full border rounded-md px-2 py-1 text-sm" />
          </div>

          <div>
            <label className="text-xs text-slate-600">To Date</label>
            <input type="date" className="w-full border rounded-md px-2 py-1 text-sm" />
          </div>

          <select className="border rounded-md px-2 py-1 text-sm">
            <option>Department</option>
            <option>Pathology</option>
            <option>Radiology</option>
            <option>Microbiology</option>
          </select>

          <select className="border rounded-md px-2 py-1 text-sm">
            <option>Test</option>
            <option>CBC</option>
            <option>LFT</option>
            <option>Blood Culture</option>
          </select>

          <select className="border rounded-md px-2 py-1 text-sm">
            <option>Doctor</option>
            <option>Dr. Sharma</option>
            <option>Dr. Mehta</option>
            <option>Dr. Rao</option>
          </select>

          <select className="border rounded-md px-2 py-1 text-sm">
            <option>Collection Center</option>
            <option>Main Lab</option>
            <option>City Clinic</option>
            <option>Central Lab</option>
          </select>

          <div className="flex gap-2">
            <button className="flex-1 bg-cyan-600 text-white rounded-md py-1 text-sm font-semibold">
              Filter
            </button>
            <button className="flex-1 bg-green-600 text-white rounded-md py-1 text-sm font-semibold">
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

        {/* LEFT SIDEBAR */}
        <div className="space-y-4">

          {/* Yesterday Summary */}
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="font-semibold text-slate-700 mb-3">Yesterday Summary</h3>
            <div className="space-y-3">
              {yesterdayBars.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                  <div className="h-4 bg-slate-200 rounded-full">
                    <div
                      className={`h-full bg-gradient-to-r ${item.gradient}`}
                      style={{ width: `${item.value * 2}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <PieChartCard title="Department-wise Tests" data={deptData} colors={COLORS1} />
          <PieChartCard title="Sample Status" data={statusData} colors={COLORS2} />

        </div>

        {/* RIGHT TABLE */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow p-4">
          <h3 className="font-semibold text-slate-700 mb-3">Recent Test Records</h3>

          <table className="w-full text-sm border">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-2 border">Patient ID</th>
                <th className="p-2 border">Patient Name</th>
                <th className="p-2 border">Tests</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Center</th>
              </tr>
            </thead>
            <tbody>
              {recentPatients.map((p, i) => {
                const multi = p.tests.length > 1;
                return (
                  <React.Fragment key={i}>
                    <tr
                      className="hover:bg-slate-50 cursor-pointer"
                      onClick={() => multi && setOpenRow(openRow === i ? null : i)}
                    >
                      <td className="p-2 border">{p.patientId}</td>
                      <td className="p-2 border">{p.name}</td>
                      <td className="p-2 border text-center">
                        {multi ? `${p.tests.length} Tests ▼` : p.tests[0].testName}
                      </td>
                      <td className="p-2 border">
                        <span className={`px-2 py-1 rounded text-xs ${statusColor(getOverallStatus(p.tests))}`}>
                          {getOverallStatus(p.tests)}
                        </span>
                      </td>
                      <td className="p-2 border">{p.center}</td>
                    </tr>

                    <Transition show={openRow === i && multi}>
                      <tr>
                        <td colSpan={5} className="p-3 bg-slate-50">
                          {p.tests.map((t, idx) => (
                            <div key={idx} className="flex justify-between bg-white p-2 rounded shadow mb-2">
                              <span>{t.testName}</span>
                              <span className="font-semibold">{t.status}</span>
                            </div>
                          ))}
                        </td>
                      </tr>
                    </Transition>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ================= COMPONENTS ================= */

const StatCard = ({ title, value, sub, color, icon: Icon }) => {
  const map = {
    cyan: "from-cyan-800 to-cyan-400",
    amber: "from-amber-800 to-amber-400",
    emerald: "from-emerald-800 to-emerald-400",
    indigo: "from-indigo-800 to-indigo-400",
    rose: "from-rose-800 to-rose-400",
    violet: "from-violet-800 to-violet-400",
  };
  return (
    <div className={`bg-gradient-to-br ${map[color]} rounded-xl p-3 text-white shadow flex gap-2`}>
      {Icon && <Icon className="text-3xl" />}
      <div>
        <p className="text-xs opacity-80">{title}</p>
        <p className="text-xl font-bold">{value}</p>
        <p className="text-[10px] opacity-70">{sub}</p>
      </div>
    </div>
  );
};

const PieChartCard = ({ title, data, colors }) => (
  <div className="bg-white rounded-xl shadow p-4">
    <h3 className="font-semibold text-slate-700 mb-2">{title}</h3>
    <div className="h-[220px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={45} outerRadius={85}>
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default Dashboard;
