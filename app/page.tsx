"use client";
import ColorCard from "@/components/ColorCard";
import TypographyCard from "@/components/TypographyCard";
import { useState } from "react";
import UploadCard from "@/components/UploadCard";
import ImagePreview from "@/components/ImagePreview";

interface TypographyItem {
  text: string;
  font: {
    family: string;
    weight: string;
    style: string;
    size: number;
  };
}

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [typography, setTypography] = useState<TypographyItem[]>([]);

  const [colors, setColors] = useState({
    primary: "",
    secondary: "",
    tertiary: "",
    others: [] as string[],
  });

  async function inspectDesign() {
    if (!selectedFile) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      setTypography(data.typography || []);
      setColors(
        data.colors ?? {
          primary: "",
          secondary: "",
          tertiary: "",
          others: [],
        },
      );
    } catch (error) {
      console.error(error);
      alert("Analysis failed.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-center text-5xl font-bold text-slate-900">
          PixelLens
        </h1>

        <p className="mt-4 text-center text-lg text-slate-700">
          Upload any UI screenshot and inspect typography & colors.
        </p>

        <div className="mt-12 flex justify-center">
          <UploadCard onFileSelect={setSelectedFile} />
        </div>

        {selectedFile && (
          <>
            <ImagePreview file={selectedFile} />

            <div className="mt-8 flex justify-center">
              <button
                onClick={inspectDesign}
                disabled={loading}
                className="rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Inspecting..." : "Inspect Design"}
              </button>
            </div>
          </>
        )}

        {/* Typography */}

        {typography.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-8 text-3xl font-bold text-slate-900">
              Typography
            </h2>

            <div className="grid gap-6">
              {typography.map((item, index) => (
                <TypographyCard
                  key={index}
                  text={item.text}
                  family={item.font.family}
                  weight={item.font.weight}
                  style={item.font.style}
                  size={item.font.size}
                />
              ))}
            </div>
          </div>
        )}

        {/* Colors */}

        {colors.primary && (
          <div className="mt-16">
            <h2 className="mb-8 text-3xl font-bold text-slate-900">
              Color Palette
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              <ColorCard title="Primary" color={colors.primary} />

              <ColorCard title="Secondary" color={colors.secondary} />

              <ColorCard title="Tertiary" color={colors.tertiary} />
            </div>

            {colors.others.length > 0 && (
              <>
                <h3 className="mt-12 mb-6 text-2xl font-bold text-slate-900">
                  Other Colors
                </h3>

                <div className="grid gap-6 md:grid-cols-4">
                  {colors.others.map((color) => (
                    <ColorCard key={color} title="Color" color={color} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
