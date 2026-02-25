import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

function AnalyticsDashboard() {
  const [stats, setStats] = useState({
    students: 0,
    advisors: 0,
    staff: 0,
    totalRequests: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      // 🔹 Get Users
      const usersSnapshot = await getDocs(collection(db, "users"));

      let students = 0;
      let advisors = 0;
      let staff = 0;

      usersSnapshot.forEach((doc) => {
        const role = doc.data().role;

        if (role === "student") students++;
        if (role === "advisor") advisors++;
        if (role === "staff") staff++;
      });

      // 🔹 Get Requests
      const requestsSnapshot = await getDocs(collection(db, "requests"));

      let totalRequests = 0;
      let pending = 0;
      let approved = 0;
      let rejected = 0;

      requestsSnapshot.forEach((doc) => {
        totalRequests++;
        const status = doc.data().status;

        if (status === "pending") pending++;
        if (status === "approved") approved++;
        if (status === "rejected") rejected++;
      });

      setStats({
        students,
        advisors,
        staff,
        totalRequests,
        pending,
        approved,
        rejected,
      });

    } catch (err) {
      console.error(err);
      setError("Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading analytics...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-xl">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-indigo-600 mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Students" value={stats.students} />
        <StatCard title="Advisors" value={stats.advisors} />
        <StatCard title="Staff" value={stats.staff} />
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-6 text-gray-700">
        Requests Overview
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Requests" value={stats.totalRequests} />
        <StatCard title="Pending" value={stats.pending} />
        <StatCard title="Approved" value={stats.approved} />
        <StatCard title="Rejected" value={stats.rejected} />
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 text-center">
      <h3 className="text-gray-500 text-sm uppercase tracking-wide">
        {title}
      </h3>
      <p className="text-3xl font-bold text-indigo-600 mt-2">
        {value}
      </p>
    </div>
  );
}

export default AnalyticsDashboard;