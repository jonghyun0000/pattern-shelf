import React, { useState } from 'react'
import { shapeTerms } from './shape-terms.js'
import './shape-examples.css'

// Default vector outlines evaluated from the ECMA-376 DrawingML preset definitions.
// Each path stores its SVG data, fill mode and stroke flag at a 144 × 100 reference size.
const outlines = {
  round1Rect: [
    ["M0 0L127.33 0A16.67 16.67 0 0 1 144 16.67L144 100L0 100Z", "norm", true],
  ],
  round2SameRect: [
    ["M16.67 0L127.33 0A16.67 16.67 0 0 1 144 16.67L144 100L0 100L0 16.67A16.67 16.67 0 0 1 16.67 -0Z", "norm", true],
  ],
  round2DiagRect: [
    ["M16.67 0L144 0L144 83.33A16.67 16.67 0 0 1 127.33 100L0 100L0 16.67A16.67 16.67 0 0 1 16.67 -0Z", "norm", true],
  ],
  snip1Rect: [
    ["M0 0L127.33 0L144 16.67L144 100L0 100Z", "norm", true],
  ],
  snip2SameRect: [
    ["M16.67 0L127.33 0L144 16.67L144 100L144 100L0 100L0 100L0 16.67Z", "norm", true],
  ],
  snip2DiagRect: [
    ["M0 0L127.33 0L144 16.67L144 100L144 100L16.67 100L0 83.33L0 0Z", "norm", true],
  ],
  snipRoundRect: [
    ["M16.67 0L127.33 0L144 16.67L144 100L0 100L0 16.67A16.67 16.67 0 0 1 16.67 -0Z", "norm", true],
  ],
  foldedCorner: [
    ["M0 0L144 0L144 83.33L127.33 100L0 100Z", "norm", false],
    ["M127.33 100L130.67 86.67L144 83.33Z", "darkenLess", false],
    ["M127.33 100L130.67 86.67L144 83.33L127.33 100L0 100L0 0L144 0L144 83.33", "none", true],
  ],
  bevel: [
    ["M12.5 12.5L131.5 12.5L131.5 87.5L12.5 87.5Z", "norm", false],
    ["M0 0L144 0L131.5 12.5L12.5 12.5Z", "lightenLess", false],
    ["M0 100L12.5 87.5L131.5 87.5L144 100Z", "darkenLess", false],
    ["M0 0L12.5 12.5L12.5 87.5L0 100Z", "lighten", false],
    ["M144 0L144 100L131.5 87.5L131.5 12.5Z", "darken", false],
    ["M0 0L144 0L144 100L0 100ZM12.5 12.5L131.5 12.5L131.5 87.5L12.5 87.5ZM0 0L12.5 12.5M0 100L12.5 87.5M144 0L131.5 12.5M144 100L131.5 87.5", "none", true],
  ],
  frame: [
    ["M0 0L144 0L144 100L0 100ZM12.5 12.5L12.5 87.5L131.5 87.5L131.5 12.5Z", "norm", true],
  ],
  halfFrame: [
    ["M0 0L144 0L96 33.33L33.33 33.33L33.33 76.85L0 100Z", "norm", true],
  ],
  corner: [
    ["M0 0L50 0L50 50L144 50L144 100L0 100Z", "norm", true],
  ],
  diagStripe: [
    ["M0 50L72 0L144 0L0 100Z", "norm", true],
  ],
  cornerTabs: [
    ["M0 0L8.77 0L0 8.77Z", "norm", true],
    ["M0 91.23L8.77 100L0 100Z", "norm", true],
    ["M135.23 0L144 0L144 8.77Z", "norm", true],
    ["M144 91.23L144 100L135.23 100Z", "norm", true],
  ],
  squareTabs: [
    ["M0 0L8.77 0L8.77 8.77L0 8.77Z", "norm", true],
    ["M0 91.23L8.77 91.23L8.77 100L0 100Z", "norm", true],
    ["M135.23 0L144 0L144 8.77L135.23 8.77Z", "norm", true],
    ["M135.23 91.23L144 91.23L144 100L135.23 100Z", "norm", true],
  ],
  plaque: [
    ["M0 16.67A16.67 16.67 0 0 0 16.67 0L127.33 0A16.67 16.67 0 0 0 144 16.67L144 83.33A16.67 16.67 0 0 0 127.33 100L16.67 100A16.67 16.67 0 0 0 0 83.33Z", "norm", true],
  ],
  plaqueTabs: [
    ["M0 0L8.77 0A8.77 8.77 0 0 1 0 8.77Z", "norm", true],
    ["M0 91.23A8.77 8.77 0 0 1 8.77 100L0 100Z", "norm", true],
    ["M144 0L144 8.77A8.77 8.77 0 0 1 135.23 0Z", "norm", true],
    ["M135.23 100A8.77 8.77 0 0 1 144 91.23L144 100Z", "norm", true],
  ],
  blockArc: [
    ["M0 50A72 50 0 0 1 144 50L119 50A47 25 0 0 0 25 50Z", "norm", true],
  ],
  chord: [
    ["M113.07 91.07A72 50 0 0 1 10.16 75.61A72 50 0 0 1 72 0Z", "norm", true],
  ],
  pieWedge: [
    ["M0 100A144 100 0 0 1 144 -0L144 100Z", "norm", true],
  ],
  teardrop: [
    ["M0 50A72 50 0 0 1 72 -0Q108 0 144 0Q144 25 144 50A72 50 0 0 1 72 100A72 50 0 0 1 0 50Z", "norm", true],
  ],
  hexagon: [
    ["M0 50L25 0L119 0L144 50L119 100L25 100Z", "norm", true],
  ],
  rtTriangle: [
    ["M0 100L0 0L144 100Z", "norm", true],
  ],
  parallelogram: [
    ["M0 100L25 0L144 0L119 100Z", "norm", true],
  ],
  trapezoid: [
    ["M0 100L25 0L119 0L144 100Z", "norm", true],
  ],
  cube: [
    ["M0 25L119 25L119 100L0 100Z", "norm", false],
    ["M119 25L144 0L144 75L119 100Z", "darkenLess", false],
    ["M0 25L25 0L144 0L119 25Z", "lightenLess", false],
    ["M0 25L25 0L144 0L144 75L119 100L0 100ZM0 25L119 25L144 0M119 25L119 100", "none", true],
  ],
  can: [
    ["M0 12.5A72 12.5 0 0 0 144 12.5L144 87.5A72 12.5 0 0 1 0 87.5Z", "norm", false],
    ["M0 12.5A72 12.5 0 0 1 144 12.5A72 12.5 0 0 1 0 12.5Z", "lighten", false],
    ["M144 12.5A72 12.5 0 0 1 0 12.5A72 12.5 0 0 1 144 12.5L144 87.5A72 12.5 0 0 1 0 87.5L0 12.5", "none", true],
  ],
  donut: [
    ["M0 50A72 50 0 0 1 72 -0A72 50 0 0 1 144 50A72 50 0 0 1 72 100A72 50 0 0 1 0 50ZM25 50A47 25 0 0 0 72 75A47 25 0 0 0 119 50A47 25 0 0 0 72 25A47 25 0 0 0 25 50Z", "norm", true],
  ],
  chevron: [
    ["M0 0L94 0L144 50L94 100L0 100L50 50Z", "norm", true],
  ],
  homePlate: [
    ["M0 0L94 0L144 50L94 100L0 100Z", "norm", true],
  ],
  stripedRightArrow: [
    ["M0 25L3.12 25L3.12 75L0 75ZM6.25 25L12.5 25L12.5 75L6.25 75ZM15.62 25L94 25L94 0L144 50L94 100L94 75L15.62 75Z", "norm", true],
  ],
  notchedRightArrow: [
    ["M0 25L94 25L94 0L144 50L94 100L94 75L0 75L25 50Z", "norm", true],
  ],
  bentArrow: [
    ["M0 100L0 56.25A43.75 43.75 0 0 1 43.75 12.5L119 12.5L119 0L144 25L119 50L119 37.5L43.75 37.5A18.75 18.75 0 0 0 25 56.25L25 100Z", "norm", true],
  ],
  bentUpArrow: [
    ["M0 75L106.5 75L106.5 25L94 25L119 0L144 25L131.5 25L131.5 100L0 100Z", "norm", true],
  ],
  uturnArrow: [
    ["M0 100L0 43.75A43.75 43.75 0 0 1 43.75 -0L87.75 0A43.75 43.75 0 0 1 131.5 43.75L131.5 50L144 50L119 75L94 50L106.5 50L106.5 43.75A18.75 18.75 0 0 0 87.75 25L43.75 25A18.75 18.75 0 0 0 25 43.75L25 100Z", "norm", true],
  ],
  leftRightArrow: [
    ["M0 50L50 0L50 25L94 25L94 0L144 50L94 100L94 75L50 75L50 100Z", "norm", true],
  ],
  upDownArrow: [
    ["M0 50L72 0L144 50L108 50L108 50L144 50L72 100L0 50L36 50L36 50Z", "norm", true],
  ],
  leftUpArrow: [
    ["M0 75L25 50L25 62.5L106.5 62.5L106.5 25L94 25L119 0L144 25L131.5 25L131.5 87.5L25 87.5L25 100Z", "norm", true],
  ],
  leftRightUpArrow: [
    ["M0 75L25 50L25 62.5L59.5 62.5L59.5 25L47 25L72 0L97 25L84.5 25L84.5 62.5L119 62.5L119 50L144 75L119 100L119 87.5L25 87.5L25 100Z", "norm", true],
  ],
  quadArrow: [
    ["M0 50L22.5 27.5L22.5 38.75L60.75 38.75L60.75 22.5L49.5 22.5L72 0L94.5 22.5L83.25 22.5L83.25 38.75L121.5 38.75L121.5 27.5L144 50L121.5 72.5L121.5 61.25L83.25 61.25L83.25 77.5L94.5 77.5L72 100L49.5 77.5L60.75 77.5L60.75 61.25L22.5 61.25L22.5 72.5Z", "norm", true],
  ],
  circularArrow: [
    ["M6.25 50A65.75 43.75 0 0 1 131.92 31.99L136.69 31.99L131.5 50L111.69 31.99L115.52 31.99A53.25 31.25 0 0 0 18.75 50Z", "norm", true],
  ],
  leftCircularArrow: [
    ["M6.25 50L18.75 50A53.25 31.25 0 0 0 115.52 68.01L111.69 68.01L131.5 50L136.69 68.01L131.92 68.01A65.75 43.75 0 0 1 6.25 50Z", "norm", true],
  ],
  leftRightCircularArrow: [
    ["M12.5 50L7.31 31.99L12.08 31.99A65.75 43.75 0 0 1 131.92 31.99L136.69 31.99L131.5 50L111.69 31.99L115.52 31.99A53.25 31.25 0 0 0 28.48 31.99L32.31 31.99Z", "norm", true],
  ],
  swooshArrow: [
    ["M0 100Q24 33.33 127.33 12.5L125.92 0L144 20L131.56 50L130.15 37.5Q36 45.83 0 100Z", "norm", true],
  ],
  curvedUpArrow: [
    ["M119 0L142.31 25L129.81 25A53.25 100 0 0 1 65.75 97.21A53.25 100 0 0 0 104.81 25L92.31 25Z", "norm", false],
    ["M53.25 100A53.25 100 0 0 1 0 0L25 0A53.25 100 0 0 0 78.25 100Z", "darkenLess", false],
    ["M65.75 97.21A53.25 100 0 0 0 104.81 25L92.31 25L119 0L142.31 25L129.81 25A53.25 100 0 0 1 78.25 100L53.25 100A53.25 100 0 0 1 0 0L25 0A53.25 100 0 0 0 78.25 100", "none", true],
  ],
  curvedDownArrow: [
    ["M119 100L92.31 75L104.81 75A53.25 100 0 0 0 53.25 0L78.25 0A53.25 100 0 0 1 129.81 75L142.31 75Z", "norm", false],
    ["M65.75 2.79A53.25 100 0 0 0 25 100L0 100A53.25 100 0 0 1 65.75 2.79Z", "darkenLess", false],
    ["M65.75 2.79A53.25 100 0 0 0 25 100L0 100A53.25 100 0 0 1 53.25 -0L78.25 0A53.25 100 0 0 1 129.81 75L142.31 75L119 100L92.31 75L104.81 75A53.25 100 0 0 0 53.25 0", "none", true],
  ],
  rightArrowCallout: [
    ["M0 0L93.57 0L93.57 37.5L119 37.5L119 25L144 50L119 75L119 62.5L93.57 62.5L93.57 100L0 100Z", "norm", true],
  ],
  leftRightArrowCallout: [
    ["M0 50L25 25L25 37.5L37.35 37.5L37.35 0L106.65 0L106.65 37.5L119 37.5L119 25L144 50L119 75L119 62.5L106.65 62.5L106.65 100L37.35 100L37.35 62.5L25 62.5L25 75Z", "norm", true],
  ],
  upDownArrowCallout: [
    ["M0 25.94L59.5 25.94L59.5 25L47 25L72 0L97 25L84.5 25L84.5 25.94L144 25.94L144 74.06L84.5 74.06L84.5 75L97 75L72 100L47 75L59.5 75L59.5 74.06L0 74.06Z", "norm", true],
  ],
  wedgeRectCallout: [
    ["M0 0L24 0L24 0L60 0L144 0L144 58.33L144 58.33L144 83.33L144 100L60 100L42 112.5L24 100L0 100L0 83.33L0 58.33L0 58.33Z", "norm", true],
  ],
  wedgeRoundRectCallout: [
    ["M0 16.67A16.67 16.67 0 0 1 16.67 -0L24 0L24 0L60 0L127.33 0A16.67 16.67 0 0 1 144 16.67L144 58.33L144 58.33L144 83.33L144 83.33A16.67 16.67 0 0 1 127.33 100L60 100L42 112.5L24 100L16.67 100A16.67 16.67 0 0 1 0 83.33L0 83.33L0 58.33L0 58.33Z", "norm", true],
  ],
  wedgeEllipseCallout: [
    ["M42 112.5L36.62 93.55A72 50 0 0 1 94.06 2.41A72 50 0 0 1 62.68 99.58Z", "norm", true],
  ],
  cloudCallout: [
    ["M13 33.26A22.51 21.27 0 0 1 46.68 12.04A17.78 16.82 0 0 1 74.85 7.94A14.55 13.76 0 0 1 99.44 5.74A16.19 15.27 0 0 1 127.73 12.91A17.78 16.84 0 0 1 139.39 35.79A22.58 21.34 0 0 1 124.68 69.91A19.28 18.21 0 0 1 95.19 85.22A22.51 21.33 0 0 1 54.93 90.89A25.73 24.41 0 0 1 19.35 82.11A14.53 13.7 0 0 1 7.05 59.14A14.48 13.76 0 0 1 12.88 33.58Z", "norm", true],
    ["M44.78 112.5A2.78 2.78 0 0 1 39.22 112.5A2.78 2.78 0 0 1 44.78 112.5Z", "norm", true],
    ["M49.17 109.15A5.56 5.56 0 0 1 38.05 109.15A5.56 5.56 0 0 1 49.17 109.15Z", "norm", true],
    ["M55.96 100.79A8.33 8.33 0 0 1 39.29 100.79A8.33 8.33 0 0 1 55.96 100.79Z", "norm", true],
    ["M15.64 60.59A14.48 13.76 0 0 1 7.2 58.75M23.09 80.78A14.53 13.7 0 0 1 19.4 81.67M54.93 90.49A22.51 21.33 0 0 1 52.7 86.46M96.09 80.44A22.51 21.33 0 0 1 95.2 84.86M113.76 53.13A19.28 18.21 0 0 1 124.6 69.65M139.33 35.54A17.78 16.84 0 0 1 134.5 41.74M127.75 12.56A16.19 15.27 0 0 1 128 15.49M96.93 9.15A16.19 15.27 0 0 1 99.4 5.42M73.8 10.93A14.55 13.76 0 0 1 75 7.71M46.67 12.02A22.51 21.27 0 0 1 51 15.14M13.76 36.55A22.51 21.27 0 0 1 13 33.26", "none", true],
  ],
  borderCallout1: [
    ["M0 0L144 0L144 100L0 100Z", "norm", true],
    ["M-12 18.75L-55.2 112.5", "none", true],
  ],
  borderCallout2: [
    ["M0 0L144 0L144 100L0 100Z", "norm", true],
    ["M-12 18.75L-24 18.75L-67.2 112.5", "none", true],
  ],
  accentCallout1: [
    ["M0 0L144 0L144 100L0 100Z", "norm", false],
    ["M-12 0ZL-12 100", "none", true],
    ["M-12 18.75L-55.2 112.5", "none", true],
  ],
  bracePair: [
    ["M16.67 100A8.33 8.33 0 0 1 8.33 91.67L8.33 58.33A8.33 8.33 0 0 0 0 50A8.33 8.33 0 0 0 8.33 41.67L8.33 8.33A8.33 8.33 0 0 1 16.67 -0L127.33 0A8.33 8.33 0 0 1 135.67 8.33L135.67 41.67A8.33 8.33 0 0 0 144 50A8.33 8.33 0 0 0 135.67 58.33L135.67 91.67A8.33 8.33 0 0 1 127.33 100Z", "norm", false],
    ["M16.67 100A8.33 8.33 0 0 1 8.33 91.67L8.33 58.33A8.33 8.33 0 0 0 0 50A8.33 8.33 0 0 0 8.33 41.67L8.33 8.33A8.33 8.33 0 0 1 16.67 -0M127.33 0A8.33 8.33 0 0 1 135.67 8.33L135.67 41.67A8.33 8.33 0 0 0 144 50A8.33 8.33 0 0 0 135.67 58.33L135.67 91.67A8.33 8.33 0 0 1 127.33 100", "none", true],
  ],
  bracketPair: [
    ["M0 16.67A16.67 16.67 0 0 1 16.67 -0L127.33 0A16.67 16.67 0 0 1 144 16.67L144 83.33A16.67 16.67 0 0 1 127.33 100L16.67 100A16.67 16.67 0 0 1 0 83.33Z", "norm", false],
    ["M16.67 100A16.67 16.67 0 0 1 0 83.33L0 16.67A16.67 16.67 0 0 1 16.67 -0M127.33 0A16.67 16.67 0 0 1 144 16.67L144 83.33A16.67 16.67 0 0 1 127.33 100", "none", true],
  ],
  verticalScroll: [
    ["M6.25 100A6.25 6.25 0 0 0 12.5 93.75L6.25 93.75A3.12 3.12 0 0 0 6.25 87.5L12.5 87.5L12.5 6.25A6.25 6.25 0 0 1 18.75 -0L137.75 0A6.25 6.25 0 0 1 137.75 12.5L131.5 12.5L131.5 93.75A6.25 6.25 0 0 1 125.25 100ZM25 6.25A6.25 6.25 0 0 1 18.75 12.5A3.12 3.12 0 0 1 18.75 6.25Z", "norm", false],
    ["M25 6.25A6.25 6.25 0 0 1 18.75 12.5A3.12 3.12 0 0 1 18.75 6.25ZM12.5 93.75A6.25 6.25 0 0 1 1.83 98.17A6.25 6.25 0 0 1 6.25 87.5A3.12 3.12 0 0 1 6.25 93.75Z", "darkenLess", false],
    ["M12.5 87.5L12.5 6.25A6.25 6.25 0 0 1 18.75 -0L137.75 0A6.25 6.25 0 0 1 137.75 12.5L131.5 12.5L131.5 93.75A6.25 6.25 0 0 1 125.25 100L6.25 100A6.25 6.25 0 0 1 6.25 87.5ZM18.75 0A6.25 6.25 0 0 1 18.75 12.5A3.12 3.12 0 0 1 18.75 6.25L25 6.25M131.5 12.5L18.75 12.5M6.25 87.5A3.12 3.12 0 0 1 6.25 93.75L12.5 93.75M6.25 100A6.25 6.25 0 0 0 12.5 93.75L12.5 87.5", "none", true],
  ],
  horizontalScroll: [
    ["M144 6.25A6.25 6.25 0 0 1 137.75 12.5L137.75 6.25A3.12 3.12 0 0 1 131.5 6.25L131.5 12.5L6.25 12.5A6.25 6.25 0 0 0 0 18.75L0 93.75A6.25 6.25 0 0 0 12.5 93.75L12.5 87.5L137.75 87.5A6.25 6.25 0 0 0 144 81.25ZM6.25 25A6.25 6.25 0 0 0 12.5 18.75A3.12 3.12 0 0 0 6.25 18.75Z", "norm", false],
    ["M6.25 25A6.25 6.25 0 0 0 12.5 18.75A3.12 3.12 0 0 0 6.25 18.75ZM137.75 12.5A6.25 6.25 0 0 0 142.17 1.83A6.25 6.25 0 0 0 131.5 6.25A3.12 3.12 0 0 0 137.75 6.25Z", "darkenLess", false],
    ["M0 18.75A6.25 6.25 0 0 1 6.25 12.5L131.5 12.5L131.5 6.25A6.25 6.25 0 0 1 144 6.25L144 81.25A6.25 6.25 0 0 1 137.75 87.5L12.5 87.5L12.5 93.75A6.25 6.25 0 0 1 0 93.75ZM131.5 12.5L137.75 12.5A6.25 6.25 0 0 0 144 6.25M137.75 12.5L137.75 6.25A3.12 3.12 0 0 1 131.5 6.25M6.25 25L6.25 18.75A3.12 3.12 0 0 1 12.5 18.75A6.25 6.25 0 0 1 0 18.75M12.5 18.75L12.5 87.5", "none", true],
  ],
  ribbon: [
    ["M0 0L49.5 0A4.5 4.17 0 0 1 49.5 8.33L40.5 8.33A4.5 4.17 0 0 0 40.5 16.67L103.5 16.67A4.5 4.17 0 0 0 103.5 8.33L94.5 8.33A4.5 4.17 0 0 1 94.5 0L144 0L126 41.67L144 83.33L108 83.33L108 95.83A4.5 4.17 0 0 1 103.5 100L40.5 100A4.5 4.17 0 0 1 36 95.83L36 83.33L0 83.33L18 41.67Z", "norm", false],
    ["M54 4.17A4.5 4.17 0 0 1 49.5 8.33L40.5 8.33A4.5 4.17 0 0 0 40.5 16.67L54 16.67ZM90 4.17A4.5 4.17 0 0 0 94.5 8.33L103.5 8.33A4.5 4.17 0 0 1 103.5 16.67L90 16.67Z", "darkenLess", false],
    ["M0 0L49.5 0A4.5 4.17 0 0 1 49.5 8.33L40.5 8.33A4.5 4.17 0 0 0 40.5 16.67L103.5 16.67A4.5 4.17 0 0 0 103.5 8.33L94.5 8.33A4.5 4.17 0 0 1 94.5 0L144 0L126 41.67L144 83.33L108 83.33L108 95.83A4.5 4.17 0 0 1 103.5 100L40.5 100A4.5 4.17 0 0 1 36 95.83L36 83.33L0 83.33L18 41.67ZM54 4.17L54 16.67M90 16.67L90 4.17M36 83.33L36 12.5M108 12.5L108 83.33", "none", true],
  ],
  ellipseRibbon: [
    ["M0 0Q27 9.38 54 11.72L36 21.88Q72 28.12 108 21.88L90 11.72Q117 9.38 144 0L126 42.97L144 75Q126 81.25 108 84.38L108 96.88Q72 103.12 36 96.88L36 84.38Q18 81.25 0 75L18 42.97Z", "norm", false],
    ["M54 24.22L54 11.72L36 21.88Q72 28.12 108 21.88L90 11.72L90 24.22Q72 25.78 54 24.22Z", "darkenLess", false],
    ["M0 0Q27 9.38 54 11.72L36 21.88Q72 28.12 108 21.88L90 11.72Q117 9.38 144 0L126 42.97L144 75Q126 81.25 108 84.38L108 96.88Q72 103.12 36 96.88L36 84.38Q18 81.25 0 75L18 42.97ZM36 84.38L36 21.88M108 21.88L108 84.38M54 11.72L54 24.22M90 24.22L90 11.72", "none", true],
  ],
  leftRightRibbon: [
    ["M0 41.67L50 0L50 16.67L72 16.67A4.5 4.17 0 0 1 72 25A4.5 4.17 0 0 0 72 33.33L94 33.33L94 16.67L144 58.33L94 100L94 83.33L72 83.33A4.5 4.17 0 0 1 67.5 79.17L67.5 66.67L50 66.67L50 83.33Z", "norm", false],
    ["M76.5 20.83A4.5 4.17 0 0 1 72 25A4.5 4.17 0 0 0 72 33.33L76.5 33.33Z", "darkenLess", false],
    ["M0 41.67L50 0L50 16.67L72 16.67A4.5 4.17 0 0 1 72 25A4.5 4.17 0 0 0 72 33.33L94 33.33L94 16.67L144 58.33L94 100L94 83.33L72 83.33A4.5 4.17 0 0 1 67.5 79.17L67.5 66.67L50 66.67L50 83.33ZM76.5 20.83L76.5 33.33M67.5 29.17L67.5 66.67", "none", true],
  ],
  wave: [
    ["M0 12.5C48 -29.17 96 54.17 144 12.5L144 87.5C96 129.17 48 45.83 0 87.5Z", "norm", true],
  ],
  doubleWave: [
    ["M0 6.25C24 -14.58 48 27.08 72 6.25C96 -14.58 120 27.08 144 6.25L144 93.75C120 114.58 96 72.92 72 93.75C48 114.58 24 72.92 0 93.75Z", "norm", true],
  ],
  star4: [
    ["M0 50L59.27 41.16L72 0L84.73 41.16L144 50L84.73 58.84L72 100L59.27 58.84Z", "norm", true],
  ],
  star5: [
    ["M0 38.2L55 38.2L72 0L89 38.2L144 38.2L99.5 61.8L116.5 100L72 76.39L27.5 100L44.5 61.8Z", "norm", true],
  ],
  star12: [
    ["M0 50L19.84 40.29L9.65 25L33.82 23.48L36 6.7L58.02 13.78L72 0L85.98 13.78L108 6.7L110.18 23.48L134.35 25L124.16 40.29L144 50L124.16 59.71L134.35 75L110.18 76.52L108 93.3L85.98 86.22L72 100L58.02 86.22L36 93.3L33.82 76.52L9.65 75L19.84 59.71Z", "norm", true],
  ],
  irregularSeal1: [
    ["M72 26.85L96.81 0L94.37 24.65L122.53 20.63L111.35 33.87L140.65 37.67L117.38 48.5L144 61.53L112.25 59.92L120.97 83.77L93.47 66.93L88.31 91.38L70.21 69.14L56.57 100L51.43 72.35L31.75 81.56L37.78 64.52L0.9 67.53L24.81 54.51L0 39.88L30.85 35.26L2.47 10.62L48.75 29.26L55.68 10.62Z", "norm", true],
  ],
  lightningBolt: [
    ["M56.48 0L85.73 28.15L73.67 31.47L110.51 55.59L98.45 59.62L144 100L66.75 69.05L81.48 64.75L33.48 44.93L50.68 38.81L0 18.01Z", "norm", true],
  ],
  funnel: [
    ["M0.7 28.48A72 25 0 0 1 72 0A72 25 0 0 1 143.3 28.48L89.82 94.62A18 6.25 0 0 1 54.18 94.62ZM5 25A67 20 0 0 0 139 25A67 20 0 0 0 5 25Z", "norm", true],
  ],
  gear6: [
    ["M112.43 25.33L125.77 17.62L135.52 27.99L127.01 40.84A57 35 0 0 1 127.01 59.16L135.52 72.01L125.77 82.38L112.43 74.67A57 35 0 0 1 86.58 83.84L83.06 98.84L60.94 98.84L57.42 83.84A57 35 0 0 1 31.57 74.67L18.23 82.38L8.48 72.01L16.99 59.16A57 35 0 0 1 16.99 40.84L8.48 27.99L18.23 17.62L31.57 25.33A57 35 0 0 1 57.42 16.16L60.94 1.16L83.06 1.16L86.58 16.16A57 35 0 0 1 112.43 25.33Z", "norm", true],
  ],
  heart: [
    ["M72 25C102 -33.33 219 25 72 100C-75 25 42 -33.33 72 25Z", "norm", true],
  ],
  sun: [
    ["M144 50L114.95 57.18L114.95 42.82ZM122.91 14.64L109.67 33.99L95.06 23.84ZM72 0L82.33 20.18L61.67 20.18ZM21.09 14.64L48.94 23.84L34.33 33.99ZM0 50L29.05 42.82L29.05 57.18ZM21.09 85.35L34.33 66.01L48.94 76.16ZM72 100L61.67 79.82L82.33 79.82ZM122.91 85.35L95.06 76.16L109.67 66.01ZM36 50A36 25 0 0 1 108 50A36 25 0 0 1 36 50Z", "norm", true],
  ],
  moon: [
    ["M144 100A144 50 0 0 1 144 0A180 62.5 0 0 0 144 100Z", "norm", true],
  ],
  noSmoking: [
    ["M0 50A72 50 0 0 1 72 -0A72 50 0 0 1 144 50A72 50 0 0 1 72 100A72 50 0 0 1 0 50ZM115.75 67.81A53.25 31.25 0 0 0 46.72 22.5ZM28.25 32.19A53.25 31.25 0 0 0 97.28 77.5Z", "norm", true],
  ],
  mathDivide: [
    ["M72 11.79A11.76 11.76 0 0 1 72 35.31A11.76 11.76 0 0 1 72 11.79ZM72 88.21A11.76 11.76 0 0 1 72 64.69A11.76 11.76 0 0 1 72 88.21ZM19.09 38.24L124.91 38.24L124.91 61.76L19.09 61.76Z", "norm", true],
  ],
  mathNotEqual: [
    ["M19.09 20.6L70.19 20.6L77.68 0L99.79 8.04L95.22 20.6L124.91 20.6L124.91 44.12L86.65 44.12L82.37 55.88L124.91 55.88L124.91 79.4L73.81 79.4L66.32 100L44.21 91.96L48.78 79.4L19.09 79.4L19.09 55.88L57.35 55.88L61.63 44.12L19.09 44.12Z", "norm", true],
  ],
  actionButtonHome: [
    ["M0 0L144 0L144 100L0 100ZM72 12.5L34.5 50L43.88 50L43.88 87.5L100.12 87.5L100.12 50L109.5 50L95.44 35.94L95.44 17.19L86.06 17.19L86.06 26.56Z", "norm", false],
    ["M95.44 35.94L95.44 17.19L86.06 17.19L86.06 26.56ZM43.88 50L43.88 87.5L67.31 87.5L67.31 68.75L76.69 68.75L76.69 87.5L100.12 87.5L100.12 50Z", "darkenLess", false],
    ["M72 12.5L34.5 50L109.5 50ZM67.31 68.75L76.69 68.75L76.69 87.5L67.31 87.5Z", "darken", false],
    ["M72 12.5L86.06 26.56L86.06 17.19L95.44 17.19L95.44 35.94L109.5 50L100.12 50L100.12 87.5L43.88 87.5L43.88 50L34.5 50ZM86.06 26.56L95.44 35.94M100.12 50L43.88 50M67.31 87.5L67.31 68.75L76.69 68.75L76.69 87.5", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonBeginning: [
    ["M0 0L144 0L144 100L0 100ZM53.25 50L109.5 12.5L109.5 87.5ZM43.88 12.5L34.5 12.5L34.5 87.5L43.88 87.5Z", "norm", false],
    ["M53.25 50L109.5 12.5L109.5 87.5ZM43.88 12.5L34.5 12.5L34.5 87.5L43.88 87.5Z", "darken", false],
    ["M53.25 50L109.5 12.5L109.5 87.5ZM43.88 12.5L43.88 87.5L34.5 87.5L34.5 12.5Z", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonEnd: [
    ["M0 0L144 0L144 100L0 100ZM90.75 50L34.5 12.5L34.5 87.5ZM100.12 12.5L109.5 12.5L109.5 87.5L100.12 87.5Z", "norm", false],
    ["M90.75 50L34.5 12.5L34.5 87.5ZM100.12 12.5L109.5 12.5L109.5 87.5L100.12 87.5Z", "darken", false],
    ["M90.75 50L34.5 87.5L34.5 12.5ZM100.12 12.5L109.5 12.5L109.5 87.5L100.12 87.5Z", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonBackPrevious: [
    ["M0 0L144 0L144 100L0 100ZM34.5 50L109.5 12.5L109.5 87.5Z", "norm", false],
    ["M34.5 50L109.5 12.5L109.5 87.5Z", "darken", false],
    ["M34.5 50L109.5 12.5L109.5 87.5Z", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonForwardNext: [
    ["M0 0L144 0L144 100L0 100ZM109.5 50L34.5 12.5L34.5 87.5Z", "norm", false],
    ["M109.5 50L34.5 12.5L34.5 87.5Z", "darken", false],
    ["M109.5 50L34.5 87.5L34.5 12.5Z", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonReturn: [
    ["M0 0L144 0L144 100L0 100ZM109.5 31.25L90.75 12.5L72 31.25L81.38 31.25L81.38 59.38A9.38 9.38 0 0 1 72 68.75L62.62 68.75A9.38 9.38 0 0 1 53.25 59.38L53.25 31.25L34.5 31.25L34.5 59.38A28.12 28.12 0 0 0 62.62 87.5L72 87.5A28.12 28.12 0 0 0 100.12 59.38L100.12 31.25Z", "norm", false],
    ["M109.5 31.25L90.75 12.5L72 31.25L81.38 31.25L81.38 59.38A9.38 9.38 0 0 1 72 68.75L62.62 68.75A9.38 9.38 0 0 1 53.25 59.38L53.25 31.25L34.5 31.25L34.5 59.38A28.12 28.12 0 0 0 62.62 87.5L72 87.5A28.12 28.12 0 0 0 100.12 59.38L100.12 31.25Z", "darken", false],
    ["M109.5 31.25L100.12 31.25L100.12 59.38A28.12 28.12 0 0 1 72 87.5L62.62 87.5A28.12 28.12 0 0 1 34.5 59.38L34.5 31.25L53.25 31.25L53.25 59.38A9.38 9.38 0 0 0 62.62 68.75L72 68.75A9.38 9.38 0 0 0 81.38 59.38L81.38 31.25L72 31.25L90.75 12.5Z", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonHelp: [
    ["M0 0L144 0L144 100L0 100ZM50.57 33.93A21.43 21.43 0 0 1 93.43 33.93A10.71 16.07 0 0 1 82.71 50A5.36 8.04 0 0 0 77.36 58.04L77.36 68.75L66.64 68.75L66.64 58.04A10.71 16.07 0 0 1 77.36 41.96A5.36 8.04 0 0 0 82.71 33.93A10.71 10.71 0 0 0 61.29 33.93ZM72 71.43A8.04 8.04 0 0 1 72 87.5A8.04 8.04 0 0 1 72 71.43Z", "norm", false],
    ["M50.57 33.93A21.43 21.43 0 0 1 93.43 33.93A10.71 16.07 0 0 1 82.71 50A5.36 8.04 0 0 0 77.36 58.04L77.36 68.75L66.64 68.75L66.64 58.04A10.71 16.07 0 0 1 77.36 41.96A5.36 8.04 0 0 0 82.71 33.93A10.71 10.71 0 0 0 61.29 33.93ZM72 71.43A8.04 8.04 0 0 1 72 87.5A8.04 8.04 0 0 1 72 71.43Z", "darken", false],
    ["M50.57 33.93A21.43 21.43 0 0 1 93.43 33.93A10.71 16.07 0 0 1 82.71 50A5.36 8.04 0 0 0 77.36 58.04L77.36 68.75L66.64 68.75L66.64 58.04A10.71 16.07 0 0 1 77.36 41.96A5.36 8.04 0 0 0 82.71 33.93A10.71 10.71 0 0 0 61.29 33.93ZM72 71.43A8.04 8.04 0 0 1 72 87.5A8.04 8.04 0 0 1 72 71.43Z", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonInformation: [
    ["M0 0L144 0L144 100L0 100ZM72 12.5A37.5 37.5 0 0 1 72 87.5A37.5 37.5 0 0 1 72 12.5Z", "norm", false],
    ["M72 12.5A37.5 37.5 0 0 1 72 87.5A37.5 37.5 0 0 1 72 12.5ZM72 14.84A7.03 7.03 0 0 1 72 28.91A7.03 7.03 0 0 1 72 14.84M57.94 35.94L57.94 40.62L64.97 40.62L64.97 73.44L57.94 73.44L57.94 78.12L86.06 78.12L86.06 73.44L79.03 73.44L79.03 35.94Z", "darken", false],
    ["M72 14.84A7.03 7.03 0 0 1 72 28.91A7.03 7.03 0 0 1 72 14.84M57.94 35.94L79.03 35.94L79.03 73.44L86.06 73.44L86.06 78.12L57.94 78.12L57.94 73.44L64.97 73.44L64.97 40.62L57.94 40.62Z", "lighten", false],
    ["M72 12.5A37.5 37.5 0 0 1 72 87.5A37.5 37.5 0 0 1 72 12.5ZM72 14.84A7.03 7.03 0 0 1 72 28.91A7.03 7.03 0 0 1 72 14.84M57.94 35.94L79.03 35.94L79.03 73.44L86.06 73.44L86.06 78.12L57.94 78.12L57.94 73.44L64.97 73.44L64.97 40.62L57.94 40.62Z", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonDocument: [
    ["M0 0L144 0L144 100L0 100ZM43.88 12.5L81.38 12.5L100.12 31.25L100.12 87.5L43.88 87.5Z", "norm", false],
    ["M43.88 12.5L81.38 12.5L81.38 31.25L100.12 31.25L100.12 87.5L43.88 87.5Z", "darkenLess", false],
    ["M81.38 12.5L81.38 31.25L100.12 31.25Z", "darken", false],
    ["M43.88 12.5L81.38 12.5L100.12 31.25L100.12 87.5L43.88 87.5ZM100.12 31.25L81.38 31.25L81.38 12.5", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonSound: [
    ["M0 0L144 0L144 100L0 100ZM34.5 35.94L34.5 64.06L57.94 64.06L81.38 87.5L81.38 12.5L57.94 35.94Z", "norm", false],
    ["M34.5 35.94L34.5 64.06L57.94 64.06L81.38 87.5L81.38 12.5L57.94 35.94Z", "darken", false],
    ["M34.5 35.94L57.94 35.94L81.38 12.5L81.38 87.5L57.94 64.06L34.5 64.06ZM90.75 35.94L109.5 21.88M90.75 50L109.5 50M90.75 64.06L109.5 78.12", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
  actionButtonMovie: [
    ["M0 0L144 0L144 100L0 100ZM34.5 30.83L34.5 45.68L39.55 45.68L41.11 43.98L42.57 43.98L42.57 66.64L93.56 66.64L93.56 58.83L101.64 58.83L106.01 63.12L109.5 63.12L109.5 35.52L106.01 35.52L102.99 38.51L93.56 38.51L93.56 35.52L90.59 32.4L41.11 32.4L39.55 30.83Z", "norm", false],
    ["M34.5 30.83L34.5 45.68L39.55 45.68L41.11 43.98L42.57 43.98L42.57 66.64L93.56 66.64L93.56 58.83L101.64 58.83L106.01 63.12L109.5 63.12L109.5 35.52L106.01 35.52L102.99 38.51L93.56 38.51L93.56 35.52L90.59 32.4L41.11 32.4L39.55 30.83Z", "darken", false],
    ["M34.5 30.83L39.55 30.83L41.11 32.4L90.59 32.4L93.56 35.52L93.56 38.51L102.99 38.51L106.01 35.52L109.5 35.52L109.5 63.12L106.01 63.12L101.64 58.83L93.56 58.83L93.56 66.64L42.57 66.64L42.57 43.98L41.11 43.98L39.55 45.68L34.5 45.68Z", "none", true],
    ["M0 0L144 0L144 100L0 100Z", "none", true],
  ],
}

const termsByKind = new Map(shapeTerms.map(term => [term.kind, term]))
const palettes = {
  '도형·프레임': ['#8abab1', '#47786f', '#2d564e'],
  '화살표·설명선': ['#a4b9db', '#6683ac', '#385477'],
  '배너·시각 기호': ['#e8bc72', '#b58443', '#6e4d27'],
  '실행 단추': ['#adbecf', '#788caa', '#4d6182']
}
const emptyInterior = new Set(['bracePair', 'bracketPair'])
const upperHalf = new Set(['circularArrow', 'blockArc'])
const lowerHalf = new Set(['leftCircularArrow'])
const actions = {
  actionButtonHome: ['종합 안내', '관람 동선 · 전시실 · 편의 시설'],
  actionButtonBeginning: ['1장 · 교육 시작', '오늘의 학습 목표를 확인하세요.'],
  actionButtonEnd: ['8장 · 요약', '세 가지 핵심 결론을 다시 읽습니다.'],
  actionButtonBackPrevious: ['2장 · 준비', '도구와 재료를 먼저 확인합니다.'],
  actionButtonForwardNext: ['4장 · 연습', '방금 배운 방법을 직접 적용합니다.'],
  actionButtonReturn: ['3장 · 조사 결과', '부록을 열기 직전에 읽던 장입니다.'],
  actionButtonHelp: ['조작 방법', '구역을 선택하고 홈으로 돌아오세요.'],
  actionButtonInformation: ['집계 기준', '대상은 3월에 응답한 방문객입니다.'],
  actionButtonDocument: ['규격 문서 예시', '부품 A · 높이 42 mm · 재질 알루미늄'],
  actionButtonSound: ['발음 예시', '안녕하세요'],
  actionButtonMovie: ['시연 영상 장표', '시연 영상을 배치한 장으로 이동했습니다.']
}

// The same drawing can act as a frame, a message container, or a directional mark.
const mounted = new Set(['cornerTabs', 'squareTabs', 'plaqueTabs', 'frame', 'halfFrame', 'corner'])
const inShape = new Set(['round1Rect', 'round2SameRect', 'round2DiagRect', 'snip1Rect',
  'snip2SameRect', 'snip2DiagRect', 'snipRoundRect', 'foldedCorner', 'bevel', 'plaque',
  'hexagon', 'parallelogram', 'trapezoid', 'chevron', 'homePlate', 'rightArrowCallout',
  'leftRightArrowCallout', 'upDownArrowCallout', 'wedgeRectCallout', 'wedgeRoundRectCallout',
  'wedgeEllipseCallout', 'cloudCallout', 'borderCallout1', 'borderCallout2', 'accentCallout1',
  'bracePair', 'bracketPair', 'verticalScroll', 'horizontalScroll', 'ribbon', 'ellipseRibbon',
  'leftRightRibbon', 'star12', 'irregularSeal1'])
const endpoints = {
  leftRightArrow: ['서버 A', '서버 B'],
  notchedRightArrow: ['검수', '출하'],
  stripedRightArrow: ['보내기', '받기'],
  swooshArrow: ['출발', '도착'],
  mathNotEqual: ['매출', '이익'],
  mathDivide: ['총원가', '수량']
}

function ContextLayer({term, width, front = false}) {
  const preset = term.preset
  if (!front && mounted.has(preset)) {
    const x = (294 - width) / 2
    return <svg x={x} y="46" width={width} height="67" viewBox="0 0 144 100" preserveAspectRatio="none">
      <rect width="144" height="100" fill="#e2eeeb"/>
      <circle cx="98" cy="27" r="11" fill="#eacb8a"/>
      <path d="M0 90L38 44L74 78L104 57L144 86V100H0Z" fill="#b3c9bd"/>
    </svg>
  }
  if (!front) return null
  if (inShape.has(preset)) return <text x="147" y="82" fill="#21372f" textAnchor="middle"
    fontWeight="720" fontSize={Math.min(10, width / (term.sampleLabel.length + 4))}>{term.sampleLabel}</text>
  if (endpoints[preset]) return <g fill="#4c5e55" fontSize="11" textAnchor="middle">
    <text x="39" y="83">{endpoints[preset][0]}</text><text x="254" y="83">{endpoints[preset][1]}</text>
  </g>
  return null
}

function Drawing({term, outline, width}) {
  const { preset, group } = term
  const [normal, dark, ink] = palettes[group]
  const fills = { norm: normal, lighten: '#f6eacd', lightenLess: '#d5e2df', darken: ink, darkenLess: dark, none: 'none' }
  const x = (294 - width) / 2
  const y = upperHalf.has(preset) ? 62 : lowerHalf.has(preset) ? 37 : 46
  return <g transform={'translate(' + x + ' ' + y + ') scale(' + width / 144 + ' .67)'}>
    {outlines[preset].map(([path, fill, stroke], index) =>
      <path key={index} d={path}
        fill={outline || emptyInterior.has(preset) ? 'none' : fills[fill]}
        stroke={stroke || (outline && outlines[preset].length === 1) ? ink : 'none'}
        strokeWidth={outline ? 2.4 : 1.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round"/>
    )}
  </g>
}

function ShapeStudy({term, live}) {
  const [outline, setOutline] = useState(false)
  const [width, setWidth] = useState(96)
  const [activated, setActivated] = useState(false)
  const destination = actions[term.preset]
  function activate() {
    setActivated(true)
    if (term.preset === 'actionButtonSound' && 'speechSynthesis' in window) {
      const phrase = new SpeechSynthesisUtterance('안녕하세요')
      phrase.lang = 'ko-KR'
      window.speechSynthesis.speak(phrase)
    }
  }
  return <div className={'shape-atlas' + (live ? ' shape-atlas-live' : '')}>
    <svg viewBox="0 0 294 150" role={live ? 'img' : undefined} aria-hidden={live ? undefined : true}
      aria-label={live ? term.name + ' · ' + (activated ? destination[0] : term.sampleLabel) : undefined}>
      <rect width="294" height="150" fill="#fffdf7"/>
      <path d="M16 33H278" stroke="#d6d9cf"/>
      <text x="17" y="24" fill="#35433c" fontWeight="700" fontSize="13">{term.sampleTitle}</text>
      {activated && destination ? <g textAnchor="middle">
        <text x="147" y="78" fontWeight="750" fontSize="18" fill="#283e50">{destination[0]}</text>
        <text x="147" y="103" fontSize="11" fill="#445744">{destination[1]}</text>
      </g> : <>
        <ContextLayer term={term} width={width}/>
        <Drawing term={term} outline={outline} width={width}/>
        <ContextLayer term={term} width={width} front/>
        <text x="147" y="141" fill="#3b453e" textAnchor="middle" fontSize="11" fontWeight="650">{inShape.has(term.preset) ? term.name : term.sampleLabel}</text>
      </>}
    </svg>
    {live && <div className="shape-atlas-tools">
      {destination
        ? <button type="button" onClick={activated ? () => setActivated(false) : activate}>{activated ? '원래 장 보기' : '단추 동작 체험'}</button>
        : <>
          <button type="button" onClick={() => setOutline(!outline)} aria-pressed={outline}>윤곽만 보기</button>
          <label>도형 너비 <input type="range" min="70" max="136" value={width}
            onChange={event => setWidth(Number(event.target.value))}/></label>
        </>}
    </div>}
  </div>
}

export default function ShapeExamples({kind, live = false}) {
  const term = termsByKind.get(kind)
  return term ? <ShapeStudy key={kind} term={term} live={live}/> : null
}
