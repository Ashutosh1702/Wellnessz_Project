// src/pages/Dashboard.jsx
import { useEffect, useState, useCallback, useMemo } from "react";
import { fetchUsers } from "../services/userService";
import UserCard from "../components/UserCard";
import SkeletonLoader from "../components/SkeletonLoader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import UserForm from "../components/UserForm";
import { useNavigate } from "react-router-dom";

// Items per page for pagination
const ITEMS_PER_PAGE = 6;

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const navigate = useNavigate();

  // Fetch users from API
  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch(() => setError("Something went wrong"))
      .finally(() => setLoading(false));
  }, []);

  // Filter users based on search query (name, email, or company)
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;

    const query = searchQuery.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.company?.name?.toLowerCase().includes(query)
    );
  }, [users, searchQuery]);

  // Paginate filtered users
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredUsers.slice(startIndex, endIndex);
  }, [filteredUsers, currentPage]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Memoize navigation handler
  const handleUserClick = useCallback(
    (userId) => {
      navigate(`/user/${userId}`);
    },
    [navigate]
  );

  // Handle adding new user (frontend only)
  const handleAddUser = useCallback((newUser) => {
    setUsers((prev) => [newUser, ...prev]); // Add to beginning of list
    setShowAddForm(false);
    setCurrentPage(1); // Reset to first page to show new user
  }, []);

  // Handle page change
  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (loading) return <SkeletonLoader />;
  if (error) return <ErrorState message={error} />;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold">Client Dashboard</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg
                   hover:bg-blue-700 transition-colors font-medium
                   w-full sm:w-auto"
        >
          + Add User
        </button>
      </div>

      {/* Search/Filter Input */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search users by name, email, or company..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {searchQuery && (
          <p className="text-sm text-gray-500 mt-2">
            Found {filteredUsers.length} user{filteredUsers.length !== 1 ? "s" : ""}
          </p>
        )}
      </div>

      {/* Users Grid */}
      {!paginatedUsers.length ? (
        <EmptyState
          message={
            searchQuery
              ? `No users found matching "${searchQuery}"`
              : "No users found"
          }
        />
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onClick={() => handleUserClick(user.id)}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg
                         disabled:opacity-50 disabled:cursor-not-allowed
                         hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>

              <div className="flex gap-1">
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  // Show first page, last page, current page, and pages around current
                  if (
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-4 py-2 border rounded-lg transition-colors ${
                          currentPage === page
                            ? "bg-blue-600 text-white border-blue-600"
                            : "border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  } else if (
                    page === currentPage - 2 ||
                    page === currentPage + 2
                  ) {
                    return <span key={page}>...</span>;
                  }
                  return null;
                })}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-gray-300 rounded-lg
                         disabled:opacity-50 disabled:cursor-not-allowed
                         hover:bg-gray-50 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Add User Form Modal */}
      {showAddForm && (
        <UserForm
          onAddUser={handleAddUser}
          onCancel={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
}
