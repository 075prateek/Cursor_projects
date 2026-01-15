"use client";

const LoadingState = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-12 text-center">
      <div className="text-3xl sm:text-4xl mb-4">⏳</div>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Loading...</h2>
      <p className="text-sm sm:text-base md:text-lg text-gray-500">
        Fetching your API keys from the database.
      </p>
    </div>
  );
};

export default LoadingState;
