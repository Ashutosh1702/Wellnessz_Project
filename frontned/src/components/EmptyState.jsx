export default function EmptyState({ message }) {
  return (
    <div className="py-16 text-center text-gray-400">
      {message || "No data found."}
    </div>
  );
}
