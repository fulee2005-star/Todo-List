import Header from "@/components/Header";
import AddTask from "@/components/AddTask";
import StatsAndFilters from "@/components/StatsAndFilters";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";
import DateTimeFilters from "@/components/DateTimeFilters";
import Footer from "@/components/Footer";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen w-full bg-white relative">
      {/* Magenta Orb Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "white",
          backgroundImage: `
     linear-gradient(to right, rgba(71,85,105,0.15) 1px, transparent 1px),
     linear-gradient(to bottom, rgba(71,85,105,0.15) 1px, transparent 1px),
     radial-gradient(circle at 50% 60%, rgba(236,72,153,0.15) 0%, rgba(168,85,247,0.05) 40%, transparent 70%)
   `,
          backgroundSize: "40px 40px, 40px 40px, 100% 100%",
        }}
      />
      {/* Your Content/Components */}
      <div className="container pt-8 mx-auto relative z-10">
        <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
          {/* Header Component */}
          <Header />

          {/* AddTask Component */}
          <AddTask />

          {/* StatsAndFilters Component */}
          <StatsAndFilters />

          {/* TaskList Component */}
          <TaskList />

          {/* TaskListPagination Component */}
          <div className="flex flex-col item-center justify-between gap-6 sm:flex-row">
            <TaskListPagination />
            <DateTimeFilters />
          </div>

          {/*Footer Spacer */}
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
