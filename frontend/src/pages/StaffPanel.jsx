import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

function StaffPanel() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "internshipRequests"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setRequests(data);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError("Failed to load data");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?"))
      return;

    try {
      await deleteDoc(doc(db, "internshipRequests", id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete");
    }
  };

  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter((req) => req.status === filter);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Approved":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-indigo-600">
          Staff Management Panel
        </h1>
        <p className="text-gray-500 mt-2">
          Manage all internship applications
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <StatCard title="Total" value={requests.length} color="bg-blue-500" />
        <StatCard
          title="Pending"
          value={requests.filter(r => r.status === "Pending").length}
          color="bg-yellow-500"
        />
        <StatCard
          title="Approved"
          value={requests.filter(r => r.status === "Approved").length}
          color="bg-green-500"
        />
        <StatCard
          title="Rejected"
          value={requests.filter(r => r.status === "Rejected").length}
          color="bg-red-500"
        />
      </div>

      {/* Filter */}
      <div className="mb-6 flex gap-4">
        {["All", "Pending", "Approved", "Rejected"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === type
                ? "bg-indigo-600 text-white"
                : "bg-white shadow"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4">
        {filteredRequests.length === 0 && (
          <div className="bg-white p-6 rounded-xl shadow text-gray-500 text-center">
            No applications found.
          </div>
        )}

        {filteredRequests.map((req) => (
          <div
            key={req.id}
            className="bg-white p-6 rounded-xl shadow flex justify-between items-center hover:shadow-lg transition"
          >
            <div>
              <h3 className="font-bold text-lg">
                {req.studentName}
              </h3>
              <p className="text-gray-600 text-sm">
                {req.studentId}
              </p>
              <p className="text-gray-600 mt-2">
                {req.company} • {req.position}
              </p>

              <span
                className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full ${getStatusStyle(
                  req.status
                )}`}
              >
                {req.status}
              </span>
            </div>

            <button
              onClick={() => handleDelete(req.id)}
              className="bg-gray-800 hover:bg-black text-white px-4 py-2 rounded-lg transition"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div className={`${color} text-white p-6 rounded-xl shadow`}>
      <h2 className="text-sm uppercase opacity-80">{title}</h2>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}

export default StaffPanel;