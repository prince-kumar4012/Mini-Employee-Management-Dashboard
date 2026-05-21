// import Sidebar from "../components/Sidebar";
// import Navbar from "../components/Navbar";
// import DashboardCards from "../components/DashboardCards";
// import EmployeeTable from "../components/EmployeeTable";

// function Dashboard() {
//   return (
//     <div className="flex dashboard-bg min-h-screen transition">
//       <Sidebar />

//       <main className="ml-20 md:ml-64 min-h-dvh overflow-x-hidden flex-1 w-[calc(100%-5rem)] md:w-[calc(100%-16rem)]">
//         {/* <main className="ml-20 2xl:ml-64 min-h-dvh overflow-x-hidden flex-1"> */}
//         {/* <main className="ml-20 md:ml-64 flex-1"> */}
//         {/* <main className="ml-20 md:ml-64 min-h-dvh overflow-x-hidden"> */}
//         <Navbar />
//         <DashboardCards />
//         <EmployeeTable />
//       </main>
//     </div>
//   );
// }

// export default Dashboard;

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import EmployeeTable from "../components/EmployeeTable";

function Dashboard() {
  return (
    <div className="dashboard-bg min-h-dvh overflow-x-hidden">
      <Sidebar />

      <main className="ml-20 md:ml-64 w-[calc(100vw-5rem)] md:w-[calc(100vw-16rem)] min-h-dvh overflow-x-hidden pt-22.5">
        <Navbar />
        <DashboardCards />
        <EmployeeTable />
      </main>
    </div>
  );
}

export default Dashboard;
