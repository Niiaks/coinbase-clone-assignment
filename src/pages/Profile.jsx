import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../api";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const { ok, data } = await getProfile();
        if (!ok) {
          navigate("/signin");
          return;
        }
        setUser(data.user);
      } catch {
        navigate("/signin");
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [navigate]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-gray-500 text-lg">Loading profile...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="bg-[#f5f7fa] rounded-2xl p-8 space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-[#0052FF] flex items-center justify-center text-white text-2xl font-bold">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Info rows */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm font-medium">Name</span>
            <span className="font-medium">{user.name}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm font-medium">Email</span>
            <span className="font-medium">{user.email}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm font-medium">User ID</span>
            <span className="font-mono text-sm text-gray-400">{user.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
