import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6 shadow">
          <h2 className="text-xl font-semibold mb-2">
            Analytics
          </h2>
          <p className="text-gray-600">
            User behavior analytics will be displayed here.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <h2 className="text-xl font-semibold mb-2">
            Reports
          </h2>
          <p className="text-gray-600">
            Generated reports and insights will appear here.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <h2 className="text-xl font-semibold mb-2">
            Heatmaps
          </h2>
          <p className="text-gray-600">
            User interaction heatmaps will be available here.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <h2 className="text-xl font-semibold mb-2">
            Cognitive Scores
          </h2>
          <p className="text-gray-600">
            Cognitive engagement metrics will be displayed here.
          </p>
        </div>
      </div>
      <Link to="/websites">
        Register Website
      </Link>
    </div>
  );
};

export default Dashboard;