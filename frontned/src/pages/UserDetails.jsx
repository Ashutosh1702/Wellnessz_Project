// src/pages/UserDetails.jsx
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchUserById } from "../services/userService";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUserById(id)
      .then(setUser)
      .catch(() => setError("Failed to load user"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} />;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <Link to="/" className="text-blue-500 text-sm">
        ← Back
      </Link>

      <div className="mt-4 border rounded-lg p-6">
        <h2 className="text-xl font-bold">{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <p>Website: {user.website}</p>
        <p>Company: {user.company.name}</p>
      </div>
    </div>
  );
}
