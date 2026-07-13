"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface ImagePreviewProps {
  file: File;
}

export default function ImagePreview({ file }: ImagePreviewProps) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);

    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  if (!preview) return null;

  const fileSize = (file.size / 1024 / 1024).toFixed(2);

  return (
    <div className="mt-8 w-full max-w-2xl rounded-3xl border border-slate-300 bg-white p-6 shadow-lg">
      <Image
        src={preview}
        alt="Preview"
        width={1200}
        height={800}
        className="max-h-[500px] w-full rounded-xl object-contain"
      />

      <div className="mt-6">
        <h2 className="text-xl font-bold text-slate-900">{file.name}</h2>

        <p className="mt-2 text-slate-600">Type: {file.type}</p>

        <p className="text-slate-600">Size: {fileSize} MB</p>
      </div>
    </div>
  );
}
