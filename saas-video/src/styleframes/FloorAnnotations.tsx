import type React from 'react';
import {C, mono, sans} from '../theme';
import {MARGIN_BAR, MARGIN_CARD, marginBarX} from './panel/layout';
import {pushedIn} from './panel/StaticPanel';
import type {Camera} from './panel/StaticPanel';

// Shot 11's two annotations (brief sections 6 and 13): the film's own
// drawing, under the margin card and in line with its bar, which they do not
// touch. Across the frame they stand where the camera draws the bar's left
// end and the end of its fill; every other measure here is in px of the
// 1080p frame, down from the card's lower edge.

// As heavy as the camera draws the panel's 1 px hairlines at 2.0x.
const LINE = 2;

// The floor: a line that drops from the card's edge, beneath the bar's left
// end, with its label on its foot. Both are the muted grey of the card's own
// `AGENCY FLOOR` and its figure.
const MARKER = {length: 136, color: C.muted};

// What is left above the floor: a bracket as wide as the bar's fill and in
// the fill's color, its right end turned up toward the fill.
const BRACKET = {drop: 16, leg: 8, color: C.emerald, rise: 10};

// Both labels begin here, right of the marker, and are never centered on it:
// the marker is 126 px from the frame's edge.
const LABEL_INSET = 14;

// The eyebrow's setting (section 9.2). Its baseline is the marker's foot.
const FLOOR_LABEL = {size: 23, weight: 500, tracking: '0.16em', color: MARKER.color};

// The bracket's line is the shot's second look and has to be read (section
// 9.2, `Annotation labels`). The amount is the shot's emerald focal point: at
// 56 px it stands with the card's figures, which the camera draws at 54 px,
// under its live price (62 px) and over its `+ $600 ARR` (34 px). The words
// are white at the 28 px that anything to be read needs, on the amount's
// baseline. The line is anchored at its left and runs past the bracket's end.
// Its digits begin 46 px under the card's edge.
const FIGURE = {
  baseline: 87,
  // The line's highest ink over its baseline, as rendered: the `$`, taller
  // than a digit (41 px).
  ascent: 47,
  gap: 9,
  amount: {size: 56, weight: 600, tracking: '-0.02em', color: C.emerald},
  words: {size: 28, weight: 500, tracking: '-0.01em', color: C.strong},
};

/** The card's lower edge as the camera draws it, on a whole pixel of the frame. */
const cardEdge = (camera: Camera) =>
  Math.round(pushedIn(camera, {x: MARGIN_CARD.x, y: MARGIN_CARD.y + MARGIN_CARD.h}).y);

/**
 * The top of the higher label, the bracket's line, in frame px: a ground
 * behind the labels has to be whole from here down (section 9.2).
 */
export const floorLabelsTop = (camera: Camera) =>
  cardEdge(camera) + FIGURE.baseline - FIGURE.ascent;

export type FloorAnnotationsProps = {
  /** The push-in the panel is drawn with. */
  readonly camera: Camera;
  /** How far the bar's fill reaches from the floor (0) to the target (1). */
  readonly share: number;
  /** The marker's label. */
  readonly floor: string;
  /** The bracket's line: the amount above the floor, and the words after it. */
  readonly amount: string;
  readonly words: string;
  /** How much of the marker is drawn, 0 to 1, from the card's edge down; its label comes with it. */
  readonly marker: number;
  /** How far the bracket and its line have risen in, 0 to 1. */
  readonly bracket: number;
};

/** The floor marker and the bracket under the margin card, over the frame and outside any focus. */
export const FloorAnnotations: React.FC<FloorAnnotationsProps> = ({
  camera,
  share,
  floor,
  amount,
  words,
  marker,
  bracket,
}) => {
  // Whole pixels, so that a 2 px line is two rows or columns and not three.
  const under = MARGIN_CARD.y + MARGIN_CARD.h;
  const floorEnd = pushedIn(camera, {x: MARGIN_BAR.x, y: under});
  const fillEnd = pushedIn(camera, {x: marginBarX(share), y: under});
  const edge = cardEdge(camera);
  const left = Math.round(floorEnd.x);
  const right = Math.round(fillEnd.x);
  const labelX = left + LABEL_INSET;
  const line = edge + BRACKET.drop;

  return (
    <svg
      width="100%"
      height="100%"
      style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}
    >
      <rect x={left} y={edge} width={LINE} height={MARKER.length * marker} fill={MARKER.color} />
      <text
        x={labelX}
        y={edge + MARKER.length}
        opacity={marker}
        style={{
          fontFamily: mono,
          fontSize: FLOOR_LABEL.size,
          fontWeight: FLOOR_LABEL.weight,
          letterSpacing: FLOOR_LABEL.tracking,
          textTransform: 'uppercase',
          fill: FLOOR_LABEL.color,
        }}
      >
        {floor}
      </text>

      <g opacity={bracket} transform={`translate(0 ${BRACKET.rise * (1 - bracket)})`}>
        {/* From the marker, which is its left end, to the end of the fill. */}
        <path
          d={`M${left + LINE} ${line}H${right - LINE}V${line - BRACKET.leg}H${right}V${line + LINE}H${left + LINE}z`}
          fill={BRACKET.color}
        />
        <text x={labelX} y={edge + FIGURE.baseline} style={{fontFamily: sans}}>
          <tspan
            style={{
              fontSize: FIGURE.amount.size,
              fontWeight: FIGURE.amount.weight,
              letterSpacing: FIGURE.amount.tracking,
              fill: FIGURE.amount.color,
            }}
          >
            {amount}
          </tspan>
          <tspan
            dx={FIGURE.gap}
            style={{
              fontSize: FIGURE.words.size,
              fontWeight: FIGURE.words.weight,
              letterSpacing: FIGURE.words.tracking,
              fill: FIGURE.words.color,
            }}
          >
            {words}
          </tspan>
        </text>
      </g>
    </svg>
  );
};
