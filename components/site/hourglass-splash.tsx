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
  const topSandSourceClipId = `${id}-top-sand-source`;
  const topSandAnimationClipId = `${id}-top-sand-animation`;
  const topFrameClipId = `${id}-top-frame`;
  const topSandMaskId = `${id}-top-sand`;
  const lowerSandMaskId = `${id}-lower-sand`;
  const sourceMarkMaskId = `${id}-source-mark`;
  const frameMaskId = `${id}-frame`;
  const opaqueAlphaToWhiteId = `${id}-opaque-alpha-to-white`;
  const sandOnlyId = `${id}-sand-only`;
  const topSandOnlyId = `${id}-top-sand-only`;
  const markAlphaId = `${id}-mark-alpha`;
  const sandGradientId = `${id}-sand`;
  const cycleDuration = 5.25;
  const Root = compact || embedded ? 'div' : 'main';
  const rootClass = embedded
    ? 'flex items-center justify-center overflow-visible text-white'
    : compact
      ? 'flex h-12 w-8 items-center justify-center overflow-visible text-white'
      : 'flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#f9887f_0%,#f47f88_25%,#f17c8d_50%,#f27a8f_100%)] px-4 text-white';
  const svgClass = embedded
    ? 'h-[132px] w-[71px] overflow-visible text-white drop-shadow-[0_0_18px_rgba(251,201,214,0.45)] sm:h-[154px] sm:w-[83px]'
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
            <filter id={sandOnlyId} colorInterpolationFilters="sRGB">
              <feComponentTransfer>
                <feFuncA type="discrete" tableValues="0 1 0 0 0 0 0 0" />
              </feComponentTransfer>
              <feMorphology operator="erode" radius="1.2" />
            </filter>
            <filter id={topSandOnlyId} colorInterpolationFilters="sRGB">
              <feComponentTransfer>
                <feFuncA type="discrete" tableValues="0 0 0 1 1 0 0 0" />
              </feComponentTransfer>
              <feMorphology operator="dilate" radius="1.5" />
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
            <clipPath id={topSandSourceClipId}>
              <rect x="34" y="94" width="72" height="33" />
            </clipPath>
            <clipPath id={topSandAnimationClipId}>
              <path d="M32 88 H108 L72 131 H68 Z" />
            </clipPath>
            <clipPath id={topFrameClipId}>
              <rect x="0" y="0" width="140" height="132" />
            </clipPath>
            <mask
              id={topSandMaskId}
              x="34"
              y="94"
              width="72"
              height="33"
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
                clipPath={`url(#${topSandSourceClipId})`}
                filter={`url(#${topSandOnlyId})`}
              />
            </mask>
            <mask
              id={lowerSandMaskId}
              x="0"
              y="176"
              width="140"
              height="64"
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
                filter={`url(#${sandOnlyId})`}
              />
            </mask>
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
              <g transform="rotate(180 70 130)">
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
                        <rect
                          x="34"
                          y="94"
                          width="72"
                          height="33"
                          fill={`url(#${sandGradientId})`}
                          mask={`url(#${topSandMaskId})`}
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
                      <rect
                        x="0"
                        y="176"
                        width="140"
                        height="64"
                        fill={`url(#${sandGradientId})`}
                        mask={`url(#${lowerSandMaskId})`}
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
                          duration: 1.05,
                          delay: particle * 0.3,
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
