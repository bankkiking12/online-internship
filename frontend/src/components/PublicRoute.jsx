import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

function PublicRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [redirectPath, setRedirectPath] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (!userDoc.exists()) {
        setRedirectPath("/");
      } else {
        const role = userDoc.data().role;

        if (role === "student") setRedirectPath("/student");
        else if (role === "advisor") setRedirectPath("/advisor");
        else if (role === "staff") setRedirectPath("/staff");
        else setRedirectPath("/");
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <div className="p-10">Loading...</div>;

  if (redirectPath) return <Navigate to={redirectPath} />;

  return children;
}

export default PublicRoute;