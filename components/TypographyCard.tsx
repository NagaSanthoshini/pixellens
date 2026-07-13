"use client";

import CopyButton from "./CopyButton";
import GoogleFontLink from "./GoogleFontLink";

interface TypographyCardProps {
  text: string;
  family: string;
  weight: string;
  style: string;
  size: number;
}

export default function TypographyCard({
  text,
  family,
  weight,
  style,
  size,
}: TypographyCardProps) {
  return (
    <div className="rounded-2xl border border-slate-300 bg-white p-6 shadow-md">
      <h3 className="break-words text-2xl font-bold text-slate-900">{text}</h3>

      <div className="mt-8 space-y-6">
        {/* Font Family */}

        <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
          <div>
            <p className="text-sm font-medium text-slate-600">Font Family</p>

            <p className="mt-1 text-lg font-semibold text-slate-900">
              {family}
            </p>
          </div>

          <div className="flex gap-3">
            <CopyButton value={family} />
            <GoogleFontLink font={family} />
          </div>
        </div>

        {/* Font Weight */}

        <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
          <div>
            <p className="text-sm font-medium text-slate-600">Font Weight</p>

            <p className="mt-1 text-lg font-semibold text-slate-900">
              {weight}
            </p>
          </div>

          <CopyButton value={weight} />
        </div>

        {/* Font Style */}

        <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
          <div>
            <p className="text-sm font-medium text-slate-600">Font Style</p>

            <p className="mt-1 text-lg font-semibold text-slate-900">{style}</p>
          </div>

          <CopyButton value={style} />
        </div>

        {/* Font Size */}

        <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
          <div>
            <p className="text-sm font-medium text-slate-600">Font Size</p>

            <p className="mt-1 text-lg font-semibold text-slate-900">
              {size}px
            </p>
          </div>

          <CopyButton value={`${size}px`} />
        </div>
      </div>
    </div>
  );
}
