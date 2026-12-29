import type { Photo } from "@/lib/photos";
import styles from "./photo-art.module.css";

interface PhotoArtProps {
  photo: Photo;
  variant: "card" | "modal" | "page";
}

export function PhotoArt({ photo, variant }: PhotoArtProps) {
  const id = `${photo.slug}-${variant}`;
  const [primary, secondary, light] = photo.palette;

  return (
    <svg
      className={styles.art}
      viewBox="0 0 400 300"
      role="img"
      aria-label={`Ilustración de la pieza ${photo.title}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={secondary} />
          <stop offset="100%" stopColor={primary} />
        </linearGradient>
        <linearGradient id={`${id}-light`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light} stopOpacity="0.95" />
          <stop offset="100%" stopColor={light} stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={light} stopOpacity="0.9" />
          <stop offset="100%" stopColor={primary} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="300" fill={`url(#${id}-bg)`} />

      {photo.shape === "arch" && (
        <>
          <circle cx="310" cy="72" r="52" fill={light} opacity="0.35" />
          <path d="M90 300V160a110 110 0 0 1 220 0v140Z" fill={`url(#${id}-light)`} />
          <path d="M130 300V166a70 70 0 0 1 140 0v134Z" fill={secondary} opacity="0.6" />
          <circle cx="200" cy="175" r="34" fill={light} />
        </>
      )}

      {photo.shape === "waves" && (
        <>
          <circle cx="86" cy="66" r="46" fill={light} opacity="0.3" />
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <path
              key={index}
              d={`M-30 ${120 + index * 28} C70 ${72 + index * 28}, 150 ${176 + index * 28}, 250 ${
                124 + index * 28
              } S370 ${94 + index * 28}, 440 ${140 + index * 28} V330 H-30 Z`}
              fill={index % 2 === 0 ? light : primary}
              opacity={0.22 + index * 0.11}
            />
          ))}
        </>
      )}

      {photo.shape === "orb" && (
        <>
          <circle cx="200" cy="150" r="150" fill={`url(#${id}-glow)`} />
          <ellipse
            cx="200"
            cy="150"
            rx="150"
            ry="54"
            fill="none"
            stroke={light}
            strokeWidth="3"
            transform="rotate(-24 200 150)"
            opacity="0.8"
          />
          <ellipse
            cx="200"
            cy="150"
            rx="126"
            ry="40"
            fill="none"
            stroke={light}
            strokeWidth="1.5"
            transform="rotate(32 200 150)"
            opacity="0.55"
          />
          <circle cx="200" cy="150" r="58" fill={`url(#${id}-light)`} />
          <circle cx="176" cy="126" r="15" fill={light} opacity="0.85" />
        </>
      )}

      {photo.shape === "bloom" && (
        <>
          {Array.from({ length: 18 }, (_, index) => {
            const angle = (index * Math.PI * 2) / 18;
            const cx = 200 + Math.cos(angle) * (58 + (index % 3) * 38);
            const cy = 150 + Math.sin(angle) * (44 + (index % 4) * 26);
            const r = 22 + (index % 5) * 9;
            return (
              <circle
                key={index}
                cx={cx}
                cy={cy}
                r={r}
                fill={index % 2 === 0 ? light : primary}
                opacity={0.3 + (index % 3) * 0.18}
              />
            );
          })}
          <circle cx="200" cy="150" r="42" fill={light} opacity="0.92" />
          <circle cx="200" cy="150" r="18" fill={secondary} />
        </>
      )}

      {photo.shape === "prism" && (
        <>
          <polygon points="200,22 338,252 62,252" fill={light} opacity="0.26" />
          <polygon points="200,58 364,232 36,232" fill={light} opacity="0.22" />
          <polygon points="68,88 332,88 200,286" fill={light} opacity="0.2" />
          <polygon points="200,88 276,216 124,216" fill={light} opacity="0.9" />
          <circle cx="200" cy="174" r="26" fill="#ffffff" opacity="0.9" />
        </>
      )}

      {photo.shape === "grid" && (
        <>
          {Array.from({ length: 24 }, (_, index) => {
            const column = index % 6;
            const row = Math.floor(index / 6);
            const offset = Math.sin((column + row * 0.6) * 1.1) * 18;
            return (
              <rect
                key={index}
                x={30 + column * 60 + offset}
                y={28 + row * 62}
                width="42"
                height="42"
                rx="8"
                fill={index % 3 === 0 ? light : index % 3 === 1 ? primary : secondary}
                opacity={0.45 + ((column + row) % 4) * 0.14}
                transform={`rotate(${(index % 5) * 3 - 6} ${51 + column * 60 + offset} ${
                  49 + row * 62
                })`}
              />
            );
          })}
        </>
      )}
    </svg>
  );
}
