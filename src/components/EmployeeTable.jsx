import { useState } from "react";
import { FaEdit, FaTrash, FaFilter, FaPlus, FaTimes } from "react-icons/fa";
import { useEmployee } from "../context/EmployeeContext";

function EmployeeTable() {
  const {
    employees,
    search,
    filter,
    setFilter,
    loading,
    error,
    addEmployee,
    editEmployee,
    deleteEmployee,
  } = useEmployee();

  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
  });

  const perPage = 6;

  const filtered = employees.filter((emp) => {
    const name = emp.firstName?.toLowerCase() || "";
    const email = emp.email?.toLowerCase() || "";
    const phone = emp.phone?.toString() || "";
    const text = search?.toLowerCase() || "";

    const searchMatch =
      name.includes(text) || email.includes(text) || phone.includes(text);

    const filterMatch = filter === "All" || emp.status === filter;

    return searchMatch && filterMatch;
  });

  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const lastIndex = currentPage * perPage;
  const firstIndex = lastIndex - perPage;
  const currentEmployees = filtered.slice(firstIndex, lastIndex);

  const openAddForm = () => {
    setEditId(null);
    setFormData({
      firstName: "",
      email: "",
      phone: "",
    });
    setShowForm(true);
  };

  const openEditForm = (emp) => {
    setEditId(emp.id);
    setFormData({
      firstName: emp.firstName || "",
      email: emp.email || "",
      phone: emp.phone || "",
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.email || !formData.phone) {
      alert("All fields are required");
      return;
    }

    if (editId) {
      editEmployee(editId, formData);
    } else {
      addEmployee(formData);
    }

    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="table-bg rounded-2xl shadow p-10 m-4 md:m-8">
        <h2 className="text-xl font-semibold text-main">
          Loading employees...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div
        id="employees"
        className="table-bg rounded-2xl shadow p-10 m-4 md:m-8"
      >
        <h2 className="text-red-500 font-semibold">{error}</h2>
      </div>
    );
  }

  return (
    <div
      id="employees"
      className="table-bg rounded-2xl shadow p-6 m-4 md:m-8 transition"
    >
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-main">
            Employees
          </h2>

          <p className="text-muted mt-1 text-sm md:text-base">
            Manage employee records
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <div className="relative w-full sm:w-[190px]">
            <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-muted text-sm" />

            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-3 rounded-xl outline-none border bg-transparent text-main"
            >
              <option value="All">All Employees</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <button
            id="add-employee"
            onClick={openAddForm}
            className="w-full sm:w-[170px] bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition font-medium whitespace-nowrap"
          >
            <FaPlus />
            Add Employee
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border">
        <table className="w-full min-w-[850px]">
          <thead>
            <tr className="text-left">
              <th className="p-4">#</th>
              <th className="p-4">Employee</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentEmployees.length > 0 ? (
              currentEmployees.map((emp, index) => (
                <tr key={emp.id} className="border-t hover-row">
                  <td className="p-4">{firstIndex + index + 1}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                        {emp.firstName?.[0]?.toUpperCase() || "U"}
                      </div>

                      <div>
                        <h4 className="font-semibold text-main">
                          {emp.firstName}
                        </h4>
                        <p className="text-muted text-sm">Employee</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">{emp.email}</td>
                  <td className="p-4">{emp.phone}</td>

                  <td className="p-4">
                    <span
                      className={`px-4 py-1 rounded-full text-sm font-semibold ${
                        emp.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditForm(emp)}
                        className="border p-3 rounded-xl hover:bg-blue-50 transition"
                      >
                        <FaEdit className="text-blue-500" />
                      </button>

                      <button
                        onClick={() => deleteEmployee(emp.id)}
                        className="border p-3 rounded-xl hover:bg-red-50 transition"
                      >
                        <FaTrash className="text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-8 text-muted">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mt-8">
        <p className="text-muted">
          Showing {currentEmployees.length} of {filtered.length} results
        </p>

        <div className="flex gap-2 flex-wrap">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-4 py-2 rounded-lg transition ${
                currentPage === index + 1
                  ? "bg-blue-600 text-white"
                  : "border btn-secondary"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 px-4">
          <div className="modal-bg w-full max-w-md rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-2xl font-bold text-main">
                {editId ? "Edit Employee" : "Add Employee"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="p-2 rounded-lg btn-secondary"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Employee Name"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                className="w-full p-3 rounded-xl mb-4 outline-none"
              />

              <input
                type="email"
                placeholder="Employee Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full p-3 rounded-xl mb-4 outline-none"
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full p-3 rounded-xl mb-4 outline-none"
              />

              <button className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl font-semibold transition">
                {editId ? "Update Employee" : "Add Employee"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeTable;

