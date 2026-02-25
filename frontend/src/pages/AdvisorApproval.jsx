import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";

function AdvisorApproval() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const q = query(
      collection(db, "internshipRequests"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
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
        setError("Failed to load data.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await updateDoc(doc(db, "internshipRequests", id), {
        status: newStatus,
      });
    } catch (err) {
      console.error(err);
      alert("Error updating status");
    }
  };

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
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading requests...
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
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-indigo-600">
          Advisor Approval Dashboard
        </h1>
        <p className="text-gray-500 mt-2">
          Real-time internship approval system
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <StatCard
          title="Total"
          value={requests.length}
          color="bg-blue-500"
        />
        <StatCard
          title="Approved"
          value={requests.filter(r => r.status === "Approved").length}
          color="bg-green-500"
        />
        <StatCard
          title="Pending"
          value={requests.filter(r => r.status === "Pending").length}
          color="bg-yellow-500"
        />
      </div>

      {/* Empty State */}
      {requests.length === 0 && (
        <div className="bg-white p-8 rounded-xl shadow text-center text-gray-500">
          No internship requests found.
        </div>
      )}

      {/* Request List */}
      <div className="space-y-5">
        {requests.map((req) => (
          <div
            key={req.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex justify-between items-center"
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

            {req.status === "Pending" && (
              <div className="flex gap-3">
                <button
                  onClick={() => updateStatus(req.id, "Approved")}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(req.id, "Rejected")}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Reject
                </button>
              </div>
            )}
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

export default AdvisorApproval;