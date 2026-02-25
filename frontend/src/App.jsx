import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import AdvisorApproval from "./pages/AdvisorApproval";
import StaffPanel from "./pages/StaffPanel";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* 🔓 Public Routes */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* 🔒 Student */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* 🔒 Advisor */}
        <Route
          path="/advisor"
          element={
            <ProtectedRoute allowedRole="advisor">
              <AdvisorApproval />
            </ProtectedRoute>
          }
        />

        {/* 🔒 Staff */}
        <Route
          path="/staff"
          element={
            <ProtectedRoute allowedRole="staff">
              <StaffPanel />
            </ProtectedRoute>
          }
        />

        {/* 🔒 Analytics (Staff Only) */}
        <Route
          path="/analytics"
          element={
            <ProtectedRoute allowedRole="staff">
              <AnalyticsDashboard />
            </ProtectedRoute>
          }
        />

        {/* ❌ Fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </>
  );
}

export default App;