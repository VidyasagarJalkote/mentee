import React from "react";
import DashboardCard from "../components/DashboardCard";
import ProgressChart from "../components/ProgressChart";
import RecentActivity from "../components/RecentActivity";
import { FaBook, FaCalendarAlt, FaEnvelope, FaChartLine } from "react-icons/fa";

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-dark-500">Welcome back, Alex</h2>
        <p className="text-gray-600">Here's your weekly progress summary</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Lessons Completed" 
          value="12" 
          icon={<FaBook />} 
          trend="up" 
          trendValue="2" 
        />
        <DashboardCard 
          title="Upcoming Sessions" 
          value="3" 
          icon={<FaCalendarAlt />} 
        />
        <DashboardCard 
          title="New Messages" 
          value="7" 
          icon={<FaEnvelope />} 
          trend="up" 
          trendValue="3" 
        />
        <DashboardCard 
          title="Overall Progress" 
          value="76%" 
          icon={<FaChartLine />} 
          trend="up" 
          trendValue="8%" 
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProgressChart />
        </div>
        <div>
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}