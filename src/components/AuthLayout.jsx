import React from "react";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="h-screen w-full relative overflow-hidden">
      {/* Persistent Background */}
      <img
        src="./expense-tracker.jpg"
        alt="Background"
        className="fixed inset-0 w-full h-full object-cover blur-sm z-0"
      />

      {/* Centered Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="w-full max-w-lg px-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
