"use client";

import { ExternalLink } from "lucide-react";

const GOOGLE_FONTS = new Set([
  "Inter",
  "Poppins",
  "Roboto",
  "Montserrat",
  "Lato",
  "Open Sans",
  "Nunito",
  "Raleway",
  "Manrope",
  "Playfair Display",
  "Oswald",
  "Rubik",
  "Work Sans",
  "DM Sans",
  "Source Sans Pro",
]);

interface Props {
  font: string;
}

export default function GoogleFontLink({ font }: Props) {
  const available = GOOGLE_FONTS.has(font);

  if (!available) {
    return (
      <span className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700">
        Not on Google Fonts
      </span>
    );
  }

  const url = `https://fonts.google.com/specimen/${font.replace(/\s+/g, "+")}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-200"
    >
      <ExternalLink className="h-4 w-4" />
      Google Fonts
    </a>
  );
}
