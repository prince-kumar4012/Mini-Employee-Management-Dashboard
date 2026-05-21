import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaHome,
  FaUsers,
  FaUserPlus,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaMoon,
  FaSun,
} from "react-icons/fa";

import { useEmployee } from "../context/EmployeeContext";

function Sidebar() {
  const navigate = useNavigate();

  const { darkMode, toggleTheme } = useEmployee();

  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const menuItems = [
    { title: "Dashboard", icon: <FaHome />, sectionId: "dashboard" },
    { title: "Employees", icon: <FaUsers />, sectionId: "employees" },
    { title: "Add Employee", icon: <FaUserPlus />, sectionId: "add-employee" },
    { title: "Settings", icon: <FaCog />, sectionId: "settings" },
  ];

  const handleMenuClick = (item) => {
    setActiveMenu(item.title);

    const section = document.getElementById(item.sectionId);

    if (section) {
      const yOffset = -90;

      const y =
        section.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <aside className="fixed left-0 top-0 h-dvh w-20 md:w-64 p-4 md:p-5 flex flex-col justify-between z-50 sidebar-bg transition-all duration-300 overflow-hidden">
      <div>
        <div className="mb-10">
          <h1 className="hidden md:block text-3xl font-bold text-blue-500">
            GenkaiX
          </h1>

          <div className="md:hidden text-2xl font-bold text-blue-500 text-center">
            G
          </div>
        </div>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.title}
              onClick={() => handleMenuClick(item)}
              className={`w-full flex items-center justify-center md:justify-start gap-4 px-3 md:px-4 py-4 rounded-xl mb-3 transition-all duration-300
              ${
                activeMenu === item.title
                  ? "bg-blue-600 text-white shadow-lg"
                  : darkMode
                    ? "hover:bg-slate-700 text-white"
                    : "hover:bg-gray-200 text-black"
              }`}
            >
              <span className="text-xl">{item.icon}</span>

              <span className="hidden md:block">{item.title}</span>
            </button>
          ))}
        </nav>
      </div>

      <div>
        <button
          onClick={toggleTheme}
          className={`w-full flex items-center justify-center md:justify-start gap-4 px-3 md:px-4 py-4 rounded-xl mb-3 transition
          ${
            darkMode
              ? "bg-slate-800 hover:bg-slate-700 text-white"
              : "bg-gray-100 hover:bg-gray-200 text-black"
          }`}
        >
          <span className="text-xl">{darkMode ? <FaSun /> : <FaMoon />}</span>

          <span className="hidden md:block">
            {darkMode ? "Light Mode" : "Dark Mode"}
          </span>
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center md:justify-start gap-4 px-3 md:px-4 py-4 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition"
        >
          <span className="text-xl">
            <FaSignOutAlt />
          </span>

          <span className="hidden md:block">Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
