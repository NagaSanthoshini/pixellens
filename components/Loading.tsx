"use client";

export default function Loading() {
  return (
    <div className="mt-8 w-full rounded-3xl border border-slate-300 bg-white p-8 shadow-lg">
      <div className="flex flex-col items-center">
        {/* Spinner */}
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600"></div>

        <h2 className="mt-6 text-2xl font-bold text-slate-900">
          Inspecting your design...
        </h2>

        <p className="mt-4 text-slate-600">🎨 Finding colors...</p>

        <p className="text-slate-600">🔤 Detecting fonts...</p>

        <p className="text-slate-600">📏 Estimating font sizes...</p>

        <p className="text-slate-600">📄 Extracting text...</p>
      </div>
    </div>
  );
}
