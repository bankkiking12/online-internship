import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setUser(null);
        setRole(null);
        setLoading(false);
        return;
      }

      setUser(currentUser);

      const snap = await getDoc(doc(db, "users", currentUser.uid));
      if (snap.exists()) {
        setRole(snap.data().role);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const isActive = (path) =>
    location.pathname === path
      ? "text-indigo-600 font-semibold"
      : "text-gray-600 hover:text-indigo-600";

  if (loading) return null;

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <div
        className="text-xl font-bold text-indigo-600 cursor-pointer"
        onClick={() => navigate("/")}
      >
        UniSystem
      </div>

      <div className="flex items-center gap-6">

        {!user && (
          <>
            <Link to="/" className={isActive("/")}>
              Login
            </Link>
            <Link to="/register" className={isActive("/register")}>
              Register
            </Link>
          </>
        )}

        {user && role === "student" && (
          <Link to="/student" className={isActive("/student")}>
            Dashboard
          </Link>
        )}

        {user && role === "advisor" && (
          <Link to="/advisor" className={isActive("/advisor")}>
            Advisor Panel
          </Link>
        )}

        {user && role === "staff" && (
          <>
            <Link to="/staff" className={isActive("/staff")}>
              Staff Panel
            </Link>
            <Link to="/analytics" className={isActive("/analytics")}>
              Analytics
            </Link>
          </>
        )}

        {user && (
          <button
            onClick={handleLogout}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;