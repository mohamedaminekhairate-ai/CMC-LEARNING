import React from 'react';

export const AdminDashboard = () => {
  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">Admin Management Console</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-indigo-50 border-indigo-200">
          <p className="text-slate-500 text-sm font-medium">Total Users</p>
          <p className="text-2xl font-bold">1,240</p>
        </div>
        <div className="card bg-green-50 border-green-200">
          <p className="text-slate-500 text-sm font-medium">Total Courses</p>
          <p className="text-2xl font-bold">88</p>
        </div>
        <div className="card bg-orange-50 border-orange-200">
          <p className="text-slate-500 text-sm font-medium">Reports</p>
          <p className="text-2xl font-bold">14</p>
        </div>
      </div>
    </div>
  );
};
