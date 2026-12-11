"use client"

import { motion, useReducedMotion } from 'framer-motion';
import { useId } from 'react';
const hourglassArtwork = '/images/hourglass-o-settings.png';

interface HourglassSplashProps {
  label?: string;
  compact?: boolean;
  embedded?: boolean;
}

const TOP_CHAMBER = `
  M70 47
  C53 36 38 28 28 35
  C17 43 25 64 45 90
  C53 92 62 95 70 98
  C78 95 87 92 95 90
  C115 64 123 43 112 35
  C102 28 87 36 70 47
  Z
`;

export function HourglassSplash({
  label,
  compact = false,
  embedded = false,
}: HourglassSplashProps) {
  const reduceMotion = useReducedMotion();
  const accessibleLabel = label ?? 'For You';
  const id = useId().replace(/:/g, '');
  const topClipId = `${id}-top-chamber`;
  const bottomClipId = `${id}-bottom-chamber`;
  const topSandAnimationClipId = `${id}-top-sand-animation`;
  const topFrameClipId = `${id}-top-frame`;
  const sourceMarkMaskId = `${id}-source-mark`;
  const frameMaskId = `${id}-frame`;
  const opaqueAlphaToWhiteId = `${id}-opaque-alpha-to-white`;
  const markAlphaId = `${id}-mark-alpha`;
  const sandGradientId = `${id}-sand`;
  // Sped up ~2x (5.25s → 2.625s per loop) at the user's request; keyTimes are unchanged, so the loop stays seamless.
  const cycleDuration = 2.625;
  const Root = compact || embedded ? 'div' : 'main';
  const rootClass = embedded
    ? 'flex items-center justify-center overflow-visible text-white'
    : compact
      ? 'flex h-12 w-8 items-center justify-center overflow-visible text-white'
      : 'flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#f9887f_0%,#f47f88_25%,#f17c8d_50%,#f27a8f_100%)] px-4 text-white';
  const svgClass = embedded
    ? 'h-[66px] w-[35.5px] overflow-visible text-white opacity-60 drop-shadow-[0_0_18px_rgba(251,201,214,0.45)] sm:h-[77px] sm:w-[41.5px]'
    : compact
      ? 'h-12 w-[26px] overflow-visible text-white drop-shadow-[0_4px_8px_rgba(70,42,56,0.12)]'
      : 'h-[218px] w-[118px] overflow-visible text-white drop-shadow-[0_12px_26px_rgba(70,42,56,0.14)] sm:h-[244px] sm:w-[132px]';

  return (
    <Root
      className={rootClass}
      role={compact || embedded ? undefined : 'status'}
      aria-live={compact || embedded ? undefined : 'polite'}
      aria-label={compact || embedded ? undefined : accessibleLabel}
      aria-hidden={compact || embedded || undefined}
    >
      <div className={compact || embedded ? 'flex items-center' : 'flex -translate-y-2 flex-col items-center'}>
        <svg
          width="140"
          height="260"
          viewBox="0 0 140 260"
          fill="none"
          className={svgClass}
          aria-hidden="true"
        >
          <defs>
            <filter id={opaqueAlphaToWhiteId} colorInterpolationFilters="sRGB">
              <feColorMatrix
                in="SourceGraphic"
                type="matrix"
                values="
                  0 0 0 0 1
                  0 0 0 0 1
                  0 0 0 0 1
                  0 0 0 1 0
                "
                result="softWhite"
              />
              <feComponentTransfer in="SourceAlpha" result="outlineCore">
                <feFuncA type="discrete" tableValues="0 0 0 0 0 0 1 1" />
              </feComponentTransfer>
              <feMorphology in="outlineCore" operator="dilate" radius="1" result="outlineFringe" />
              <feComposite in="softWhite" in2="outlineFringe" operator="in" />
            </filter>
            <filter id={markAlphaId} colorInterpolationFilters="sRGB">
              <feComponentTransfer>
                <feFuncA type="linear" slope="1.65" />
              </feComponentTransfer>
            </filter>
            <clipPath id={topClipId}>
              <path d={TOP_CHAMBER} />
            </clipPath>
            <clipPath id={bottomClipId}>
              <path d={TOP_CHAMBER} transform="rotate(180 70 130)" />
            </clipPath>
            <clipPath id={topSandAnimationClipId}>
              <path d="M32 88 H108 L72 131 H68 Z" />
            </clipPath>
            <clipPath id={topFrameClipId}>
              <rect x="0" y="0" width="140" height="132" />
            </clipPath>
            <mask
              id={sourceMarkMaskId}
              x="66"
              y="144"
              width="8"
              height="24"
              maskUnits="userSpaceOnUse"
              style={{ maskType: 'alpha' }}
            >
              <image
                href={hourglassArtwork}
                x="0"
                y="2"
                width="140"
                height="256"
                preserveAspectRatio="none"
                filter={`url(#${markAlphaId})`}
              />
            </mask>
            <mask
              id={frameMaskId}
              x="0"
              y="0"
              width="140"
              height="260"
              maskUnits="userSpaceOnUse"
              style={{ maskType: 'luminance' }}
            >
              <image
                href={hourglassArtwork}
                x="0"
                y="2"
                width="140"
                height="256"
                preserveAspectRatio="none"
                filter={`url(#${opaqueAlphaToWhiteId})`}
                clipPath={`url(#${topFrameClipId})`}
              />
              {/* Promo page: lower heart outline at ~35% opacity, matching the source artwork */}
              <g transform="rotate(180 70 130)" opacity={embedded ? 0.35 : undefined}>
                <image
                  href={hourglassArtwork}
                  x="0"
                  y="2"
                  width="140"
                  height="256"
                  preserveAspectRatio="none"
                  filter={`url(#${opaqueAlphaToWhiteId})`}
                  clipPath={`url(#${topFrameClipId})`}
                />
              </g>
              <rect x="69.3" y="127" width="1.4" height="6" rx="0.7" fill="white" />
            </mask>
            <linearGradient id={sandGradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff5e9" stopOpacity="0.78" />
              <stop offset="0.55" stopColor="#ffd6bf" stopOpacity="0.62" />
              <stop offset="1" stopColor="#ffc4b2" stopOpacity="0.48" />
            </linearGradient>
          </defs>

          <g>
            <g>
              {!reduceMotion && (
                <animate
                  attributeName="opacity"
                  values="1;1;0;0"
                  keyTimes="0;0.81;0.84;1"
                  dur={`${cycleDuration}s`}
                  repeatCount="indefinite"
                />
              )}
              <g clipPath={`url(#${topSandAnimationClipId})`}>
                <g transform="translate(0 126)">
                  <g transform={reduceMotion ? 'scale(1 0)' : undefined}>
                    {!reduceMotion && (
                      <animateTransform
                        attributeName="transform"
                        type="scale"
                        values="1 1;1 0;1 0"
                        keyTimes="0;0.82;1"
                        dur={`${cycleDuration}s`}
                        repeatCount="indefinite"
                      />
                    )}
                    <g transform="translate(0 -126)">
                      <g transform="translate(70 0) scale(1.2 1) translate(-70 0)">
                        <path
                          d="M45 96.5
                             C52 98.4 61 98.8 70 98.8
                             C79 98.8 88 98.4 95 96.5
                             C88 108 79 119 70.5 126.2
                             C62 119 53 108 45 96.5
                             Z"
                          fill={`url(#${sandGradientId})`}
                        />
                      </g>
                    </g>
                  </g>
                </g>
              </g>

              <g clipPath={`url(#${bottomClipId})`}>
                <g transform="translate(0 230)">
                  <g>
                    {!reduceMotion && (
                      <animateTransform
                        attributeName="transform"
                        type="scale"
                        values="1 0.22;1 1;1 1"
                        keyTimes="0;0.82;1"
                        dur={`${cycleDuration}s`}
                        repeatCount="indefinite"
                      />
                    )}
                    <g transform="translate(0 -230)">
                      <path
                        d="M24 224.2
                           C30 228.6 40 229.6 50 226.2
                           C58 223.4 64 218.2 70 214.2
                           C76 218.2 82 223.4 90 226.2
                           C100 229.6 110 228.6 116 224.2
                           C112 214.5 108 208.6 102 205.4
                           C92 199.2 82 192.4 70 189.6
                           C58 192.4 48 199.2 38 205.4
                           C32 208.6 28 214.5 24 224.2
                           Z"
                        fill={`url(#${sandGradientId})`}
                      />
                    </g>
                  </g>
                </g>
              </g>
            </g>

            <g>
              {!reduceMotion && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="0 70 130;0 70 130;180 70 130"
                  keyTimes="0;0.84;1"
                  dur={`${cycleDuration}s`}
                  repeatCount="indefinite"
                  calcMode="spline"
                  keySplines="0 0 1 1;0.65 0 0.35 1"
                />
              )}
              <rect
                x="0"
                y="0"
                width="140"
                height="260"
                fill="currentColor"
                mask={`url(#${frameMaskId})`}
              />
            </g>

            <g opacity={reduceMotion ? 0 : undefined}>
              {!reduceMotion && (
                <animate
                  attributeName="opacity"
                  values="0;1;1;0;0"
                  keyTimes="0;0.03;0.8;0.82;1"
                  dur={`${cycleDuration}s`}
                  repeatCount="indefinite"
                />
              )}
              <g transform="translate(0 129) scale(1 1.25) translate(0 -144)">
                <rect
                  x="66"
                  y="144"
                  width="8"
                  height="24"
                  fill="#fff"
                  mask={`url(#${sourceMarkMaskId})`}
                />
              </g>

              {[0, 1, 2].map((particle) => (
                <motion.circle
                  key={particle}
                  cx="70"
                  cy="156"
                  r={particle === 1 ? 1.35 : 1.05}
                  fill="#fff2e7"
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          cy: [156, 173, 190],
                          opacity: [0, 0.78, 0],
                          scale: [0.65, 1, 0.55]
                        }
                  }
                  transition={
                    reduceMotion
                      ? undefined
                      : {
                          duration: 0.525,
                          delay: particle * 0.15,
                          ease: 'easeIn',
                          repeat: Infinity
                        }
                  }
                />
              ))}
            </g>
          </g>
        </svg>
      </div>
    </Root>
  );
}
