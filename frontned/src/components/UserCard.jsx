export default function UserCard({ user, onClick }) {

  const isActive = user.id % 2 === 0;
  const status = isActive ? "Active" : "Inactive";

  return (
    <div
      onClick={onClick}
      className="border rounded-lg p-4 bg-white cursor-pointer
                 hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold text-gray-800">
          {user.name}
        </h3>

        <p className="text-sm text-gray-500">{user.email}</p>

        <span
          className={`w-fit mt-2 px-2 py-1 text-xs font-medium rounded ${
            isActive
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {status}
        </span>
      </div>
    </div>
  );
}
