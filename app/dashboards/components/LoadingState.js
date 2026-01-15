"use client";

const LoadingState = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-12 text-center">
      <div className="text-4xl mb-4">⏳</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading...</h2>
      <p className="text-gray-500 text-lg">
        Fetching your API keys from the database.
      </p>
    </div>
  );
};

export default LoadingState;
