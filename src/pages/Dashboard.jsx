import React from 'react'

import { Outlet } from "react-router-dom";

function Dashboard() {

  return (

    <div className="p-8">

      <h1 className="text-4xl font-bold mb-6">
        Dashboard Page
      </h1>

      <Outlet />

    </div>

  );
}

export default Dashboard;