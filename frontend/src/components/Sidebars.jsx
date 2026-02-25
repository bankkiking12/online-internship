import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          setRole(userDoc.data().role);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path
      ? "bg-indigo-100 text-indigo-600 font-semibold"
      : "text-gray-600 hover:bg-gray-100";

  return (
    <div
      className={`h-screen bg-white shadow-lg transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b">
        {!collapsed && (
          <h1 className="text-xl font-bold text-indigo-600">
            UniSystem
          </h1>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-500 hover:text-indigo-600"
        >
          ☰
        </button>
      </div>

      {/* Menu */}
      <div className="p-4 space-y-2">

        {role === "student" && (
          <Link
            to="/student"
            className={`block px-4 py-2 rounded-lg ${isActive("/student")}`}
          >
            {!collapsed && "Dashboard"}
          </Link>
        )}

        {role === "advisor" && (
          <Link
            to="/advisor"
            className={`block px-4 py-2 rounded-lg ${isActive("/advisor")}`}
          >
            {!collapsed && "Advisor Panel"}
          </Link>
        )}

        {role === "staff" && (
          <>
            <Link
              to="/staff"
              className={`block px-4 py-2 rounded-lg ${isActive("/staff")}`}
            >
              {!collapsed && "Staff Panel"}
            </Link>

            <Link
              to="/analytics"
              className={`block px-4 py-2 rounded-lg ${isActive("/analytics")}`}
            >
              {!collapsed && "Analytics"}
            </Link>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 w-full p-4 border-t">
        <button
          onClick={handleLogout}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {!collapsed ? "Logout" : "⎋"}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;