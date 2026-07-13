"use client";

interface ResultsProps {
  data: {
    colors: string[];
    fonts: string[];
    fontSizes: string[];
    text: string[];
  };
}

export default function Results({ data }: ResultsProps) {
  return (
    <div className="mt-8 w-full rounded-3xl border border-slate-300 bg-white p-8 shadow-lg">
      <h2 className="mb-8 text-3xl font-bold text-slate-900">
        Analysis Results
      </h2>

      {/* Colors */}
      <section className="mb-8">
        <h3 className="mb-4 text-xl font-semibold text-slate-900">🎨 Colors</h3>

        <div className="flex flex-wrap gap-4">
          {data.colors.map((color, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
            >
              <div
                className="h-8 w-8 rounded-full border"
                style={{ backgroundColor: color }}
              />

              <span className="font-medium text-slate-800">{color}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Fonts */}
      <section className="mb-8">
        <h3 className="mb-4 text-xl font-semibold text-slate-900">🔤 Fonts</h3>

        <ul className="space-y-2">
          {data.fonts.map((font, index) => (
            <li
              key={index}
              className="rounded-lg border border-slate-200 p-3 text-slate-700"
            >
              {font}
            </li>
          ))}
        </ul>
      </section>

      {/* Font Sizes */}
      <section className="mb-8">
        <h3 className="mb-4 text-xl font-semibold text-slate-900">
          📏 Font Sizes
        </h3>

        <ul className="space-y-2">
          {data.fontSizes.map((size, index) => (
            <li
              key={index}
              className="rounded-lg border border-slate-200 p-3 text-slate-700"
            >
              {size}
            </li>
          ))}
        </ul>
      </section>

      {/* Text */}
      <section>
        <h3 className="mb-4 text-xl font-semibold text-slate-900">
          📄 Extracted Text
        </h3>

        <ul className="space-y-2">
          {data.text.map((line, index) => (
            <li
              key={index}
              className="rounded-lg border border-slate-200 p-3 text-slate-700"
            >
              {line}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
