import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";

const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.documentElement.style.colorScheme = "dark";
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.style.colorScheme = "light";
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/users");

      const users = res.data.users.map((user, index) => ({
        ...user,
        status: index % 3 === 0 ? "Inactive" : "Active",
      }));

      setEmployees(users);
    } catch (err) {
      setError("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = (employee) => {
    const newEmployee = {
      id: Date.now(),
      firstName: employee.firstName,
      email: employee.email,
      phone: employee.phone,
      status: "Active",
    };

    setEmployees((prev) => [newEmployee, ...prev]);
  };

  const editEmployee = (id, updatedEmployee) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...updatedEmployee } : emp)),
    );
  };

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        search,
        setSearch,
        filter,
        setFilter,
        loading,
        error,
        addEmployee,
        editEmployee,
        deleteEmployee,
        darkMode,
        toggleTheme,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployee = () => useContext(EmployeeContext);
