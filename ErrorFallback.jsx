// src/ErrorFallback.jsx
import React from "react";

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" className="p-4 bg-red-100 text-red-800 rounded-lg">
      <h2 className="font-bold text-lg mb-2">حدث خطأ 😢</h2>
      <pre className="whitespace-pre-wrap">{error.message}</pre>
      <button
        className="mt-3 px-4 py-2 bg-red-500 text-white rounded-lg"
        onClick={resetErrorBoundary}
      >
        إعادة المحاولة
      </button>
    </div>
  );
}

export default ErrorFallback;
