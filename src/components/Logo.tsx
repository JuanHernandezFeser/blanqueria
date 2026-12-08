import { useMemo, useState } from "react";
import type { ImgHTMLAttributes } from "react";
import { DEFAULT_LOGO, getSeasonalLogo } from "@/lib/seasonalLogo";

const failedLogos = new Set<string>();

const DEV_LOGO_OVERRIDES: Record<string, string> = {
  navidad: "/logo-navidad.png",
  "anio-nuevo": "/logo-anio-nuevo.png",
  reyes: "/logo-reyes.png",
};

function getDevOverride(): string | null {
  if (!import.meta.env.DEV) {
    return null;
  }

  const value = new URLSearchParams(window.location.search).get("logo");

  if (!value) {
    return null;
  }

  return DEV_LOGO_OVERRIDES[value] ?? null;
}

function getInitialLogo(): string {
  const candidate = getDevOverride() ?? getSeasonalLogo();
  return failedLogos.has(candidate) ? DEFAULT_LOGO : candidate;
}

export type LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "onError">;

const Logo = ({ alt = "Aiken Blanco", ...props }: LogoProps) => {
  const initialSrc = useMemo(() => getInitialLogo(), []);
  const [src, setSrc] = useState(initialSrc);

  const handleError = () => {
    if (src === DEFAULT_LOGO) {
      return;
    }

    failedLogos.add(src);
    setSrc(DEFAULT_LOGO);
  };

  return <img {...props} src={src} alt={alt} onError={handleError} />;
};

export default Logo;
