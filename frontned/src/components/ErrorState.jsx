export default function ErrorState({ message }) {
  return (
    <div className="py-16 text-center">
      <p className="text-red-500 font-medium">
        {message || "Something went wrong. Please try again."}
      </p>
    </div>
  );
}
