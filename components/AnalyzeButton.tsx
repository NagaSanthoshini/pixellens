"use client";

interface AnalyzeButtonProps {
  disabled?: boolean;
  loading?: boolean;
  onClick: () => void;
}

export default function AnalyzeButton({
  disabled = false,
  loading = false,
  onClick,
}: AnalyzeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className="w-full rounded-2xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
    >
      {loading ? "Inspecting..." : "🔍 Inspect Design"}
    </button>
  );
}
