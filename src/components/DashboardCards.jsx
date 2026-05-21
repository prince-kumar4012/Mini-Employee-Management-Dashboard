import { FaUsers, FaUserCheck, FaUserTimes, FaBuilding } from "react-icons/fa";

import { useEmployee } from "../context/EmployeeContext";

function DashboardCards() {
  const { employees } = useEmployee();

  const total = employees.length;

  const active = employees.filter((emp) => emp.status === "Active").length;

  const inactive = employees.filter((emp) => emp.status === "Inactive").length;

  const cards = [
    {
      title: "Total Employees",
      count: total,
      icon: <FaUsers />,
      color: "bg-blue-100 text-blue-600",
    },

    {
      title: "Active Employees",
      count: active,
      icon: <FaUserCheck />,
      color: "bg-green-100 text-green-600",
    },

    {
      title: "Inactive Employees",
      count: inactive,
      icon: <FaUserTimes />,
      color: "bg-red-100 text-red-600",
    },

    {
      title: "Departments",
      count: 8,
      icon: <FaBuilding />,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <section
      id="dashboard"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 p-4 md:p-8"
    >
      {cards.map((card, index) => (
        <div
          key={index}
          className="card-bg rounded-2xl shadow-soft p-6 transition "
        >
          {/* ICON */}
          <div
            className={`${card.color} w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-4`}
          >
            {card.icon}
          </div>

          {/* TITLE */}
          <p className="text-muted text-sm">{card.title}</p>

          {/* COUNT */}
          <h2 className="text-main text-2xl font-bold mt-2">{card.count}</h2>
        </div>
      ))}
    </section>
  );
}

export default DashboardCards;
