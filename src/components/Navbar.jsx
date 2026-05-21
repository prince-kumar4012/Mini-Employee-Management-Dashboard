import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaSearch,
  FaChevronDown,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaTimes,
  FaEnvelope,
} from "react-icons/fa";
import { useEmployee } from "../context/EmployeeContext";

function Navbar() {
  const { search, setSearch } = useEmployee();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const admin = {
    name: "Prince Kumar",
    role: "MERN Stack Developer",
    email: "pk8645595@gmail.com",
    avatar: "P",
  };

  const notifications = [
    "New employee added successfully",
    "Meeting scheduled at 4 PM",
    "3 employee records need review",
  ];

  const handleLogout = () => {
    setShowProfile(false);
    navigate("/");
  };

  return (
    <header className="fixed top-0 left-20 md:left-64 right-0 z-40 navbar-bg border-b shadow-sm transition">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-main">
              Employee Management Dashboard
            </h1>

            <p className="hidden sm:block text-sm text-muted">
              Welcome back, {admin.name} 👋
            </p>
          </div>

          <div className="hidden lg:block flex-1 max-w-md">
            <SearchBox search={search} setSearch={setSearch} />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="lg:hidden h-10 w-10 rounded-xl border flex items-center justify-center btn-secondary"
            >
              {showMobileSearch ? <FaTimes /> : <FaSearch />}
            </button>

            <NotificationBox
              notifications={notifications}
              showNotifications={showNotifications}
              setShowNotifications={setShowNotifications}
            />

            <ProfileBox
              admin={admin}
              showProfile={showProfile}
              setShowProfile={setShowProfile}
              handleLogout={handleLogout}
            />
          </div>
        </div>

        {showMobileSearch && (
          <div className="mt-4 lg:hidden">
            <SearchBox search={search} setSearch={setSearch} />
          </div>
        )}
      </div>
    </header>
  );
}

function SearchBox({ search, setSearch }) {
  return (
    <div className="relative w-full">
      <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />

      <input
        type="text"
        placeholder="Search by name, email or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-2xl py-3 pl-11 pr-4 outline-none border border-gray-500"
      />
    </div>
  );
}

function NotificationBox({
  notifications,
  showNotifications,
  setShowNotifications,
}) {
  return (
    <div className="relative">
      <button
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-xl border flex items-center justify-center btn-secondary"
      >
        <FaBell />

        <span className="absolute -top-1 -right-1 bg-red-500 text-white h-5 w-5 rounded-full text-xs flex items-center justify-center">
          {notifications.length}
        </span>
      </button>

      {showNotifications && (
        <div className="absolute right-0 top-14 card-bg shadow-xl rounded-2xl w-72 max-w-[90vw] p-4 z-50">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-main">Notifications</h3>

            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
              {notifications.length} New
            </span>
          </div>

          {notifications.map((note, index) => (
            <div key={index} className="p-3 rounded-xl border-b">
              <p className="text-sm text-main">{note}</p>
              <p className="text-xs text-muted mt-1">Just now</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProfileBox({ admin, showProfile, setShowProfile, handleLogout }) {
  return (
    <div className="relative">
      <button
        onClick={() => setShowProfile(!showProfile)}
        className="flex items-center gap-2 sm:gap-3 border rounded-2xl px-2 sm:px-3 py-2 btn-secondary"
      >
        <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          {admin.avatar}
        </div>

        <div className="hidden md:block text-left">
          <h4 className="font-semibold leading-4 text-main">{admin.name}</h4>
          <p className="text-xs text-muted">{admin.role}</p>
        </div>

        <FaChevronDown className="hidden sm:block text-muted text-sm" />
      </button>

      {showProfile && (
        <div className="absolute right-0 top-14 card-bg shadow-xl rounded-2xl w-64 max-w-[90vw] z-50 overflow-hidden">
          <div className="p-5 border-b">
            <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-3">
              {admin.avatar}
            </div>

            <h3 className="font-bold text-main">{admin.name}</h3>
            <p className="text-sm text-muted">{admin.role}</p>

            <div className="flex items-center gap-2 mt-2 text-sm text-muted">
              <FaEnvelope />
              <span>{admin.email}</span>
            </div>
          </div>

          <div className="p-3 flex items-center gap-3 cursor-pointer text-main">
            <FaUser /> My Profile
          </div>

          <div className="p-3 flex items-center gap-3 cursor-pointer text-main">
            <FaCog /> Account Settings
          </div>

          <button
            onClick={handleLogout}
            className="w-full p-3 flex items-center gap-3 text-red-500"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default Navbar;
