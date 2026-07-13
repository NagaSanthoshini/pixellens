"use client";

import CopyButton from "./CopyButton";

interface Props {
  title: string;
  color: string;
}

export default function ColorCard({
  title,
  color,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow">

      <p className="text-sm font-medium text-slate-500">
        {title}
      </p>

      <div
        className="mt-4 h-28 w-full rounded-xl border"
        style={{
          backgroundColor: color,
        }}
      />

      <p className="mt-4 text-center text-lg font-bold text-slate-900">
        {color}
      </p>

      <div className="mt-4 flex justify-center">
        <CopyButton value={color} />
      </div>

    </div>
  );
}