import { useState } from "react";
import { db } from "../firebase";
import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

function StudentDashboard() {
  const [form, setForm] = useState({
    studentName: "",
    studentId: "",
    company: "",
    position: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.studentName.trim()) return "Please enter your name";
    if (!form.studentId.trim()) return "Please enter your student ID";
    if (!form.company.trim()) return "Please enter company name";
    if (!form.position.trim()) return "Please enter position";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "internshipRequests"), {
        ...form,
        status: "Pending",
        createdAt: serverTimestamp(),
      });

      setMessage("Internship request submitted successfully!");
      setForm({
        studentName: "",
        studentId: "",
        company: "",
        position: "",
      });
    } catch (err) {
      console.error(err);
      setError("Failed to submit request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-10">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-indigo-600 mb-6">
          Internship Application Form
        </h1>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <InputField
            label="Student Name"
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
          />

          <InputField
            label="Student ID"
            name="studentId"
            value={form.studentId}
            onChange={handleChange}
          />

          <InputField
            label="Company Name"
            name="company"
            value={form.company}
            onChange={handleChange}
          />

          <InputField
            label="Position"
            name="position"
            value={form.position}
            onChange={handleChange}
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-semibold transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange }) {
  return (
    <div>
      <label className="block mb-2 text-sm font-medium text-gray-600">
        {label}
      </label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  );
}

export default StudentDashboard;