import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

function ProtectedRoute({ children, allowedRole }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (!userDoc.exists()) {
        setAuthorized(false);
      } else {
        const role = userDoc.data().role;
        setAuthorized(role === allowedRole);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [allowedRole]);

  if (loading) return <div className="p-10">Loading...</div>;

  if (!authorized) return <Navigate to="/" />;

  return children;
}

export default ProtectedRoute;