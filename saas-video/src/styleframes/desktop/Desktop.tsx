import type React from 'react';
import {AbsoluteFill} from 'remotion';
import {sans} from '../../theme';
import {CALL_WINDOW, DESKTOP_COLOR, MARK, MENU_BAR, TILE, TILE_LIT, tileBox} from './tokens';

// Every part is placed in the frame from the tokens, none inside another, so
// a measure in tokens.ts is a measure on screen. A 1 px line is part of the
// box it belongs to.

/** A row of plain bars, from `from` rightward, centered down the menu bar. */
const Bars: React.FC<{readonly from: number; readonly widths: readonly number[]}> = ({
  from,
  widths,
}) => {
  const {h, gap} = MENU_BAR.mark;
  let x = from;
  return (
    <>
      {widths.map((w, i) => {
        const left = x;
        x += w + gap;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left,
              top: (MENU_BAR.h - h) / 2,
              width: w,
              height: h,
              borderRadius: h / 2,
              backgroundColor: DESKTOP_COLOR.barMark,
            }}
          />
        );
      })}
    </>
  );
};

const MenuBar: React.FC = () => {
  const {mark, left, right} = MENU_BAR;
  const rightW = right.reduce((sum, w) => sum + w, 0) + mark.gap * (right.length - 1);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1920,
          height: MENU_BAR.h,
          boxSizing: 'border-box',
          backgroundColor: DESKTOP_COLOR.bar,
          borderBottom: `1px solid ${DESKTOP_COLOR.barLine}`,
        }}
      />
      <Bars from={mark.inset} widths={left} />
      <Bars from={1920 - mark.inset - rightW} widths={right} />
    </>
  );
};

/**
 * One tile of the call: a rounded card with its mark on a disc, and no face.
 * A `lit` tile has the emerald line and the glow of a speaker who is talking.
 */
const Tile: React.FC<{
  readonly place: number;
  readonly mark: string;
  readonly lit: boolean;
}> = ({place, mark, lit}) => {
  const box = tileBox(place);
  const {glow} = TILE_LIT;
  return (
    <div
      style={{
        position: 'absolute',
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        boxSizing: 'border-box',
        borderRadius: TILE.radius,
        backgroundColor: DESKTOP_COLOR.tile,
        border: `1px solid ${lit ? DESKTOP_COLOR.tileLitLine : DESKTOP_COLOR.tileLine}`,
        boxShadow: lit
          ? `0 0 ${glow.blur}px ${DESKTOP_COLOR.tileGlow(glow.strength)}`
          : undefined,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: MARK.disc,
          height: MARK.disc,
          boxSizing: 'border-box',
          borderRadius: MARK.disc / 2,
          backgroundColor: DESKTOP_COLOR.disc,
          border: `1px solid ${DESKTOP_COLOR.discLine}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: sans,
          fontSize: MARK.size,
          fontWeight: MARK.weight,
          letterSpacing: MARK.tracking,
          lineHeight: 1,
          color: DESKTOP_COLOR.mark,
          whiteSpace: 'nowrap',
        }}
      >
        {mark}
      </div>
    </div>
  );
};

const CallWindow: React.FC<{
  readonly tiles: readonly string[];
  readonly lit: string | undefined;
}> = ({tiles, lit}) => {
  const {x, y, w, h, radius, titleH, dot} = CALL_WINDOW;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: h,
          boxSizing: 'border-box',
          borderRadius: radius,
          backgroundColor: DESKTOP_COLOR.window,
          border: `1px solid ${DESKTOP_COLOR.windowLine}`,
        }}
      />
      {/* The line under the title strip: the strip's last row, between the window's edges. */}
      <div
        style={{
          position: 'absolute',
          left: x + 1,
          top: y + titleH - 1,
          width: w - 2,
          height: 1,
          backgroundColor: DESKTOP_COLOR.titleLine,
        }}
      />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x + dot.inset + i * (dot.size + dot.gap),
            top: y + (titleH - dot.size) / 2,
            width: dot.size,
            height: dot.size,
            borderRadius: dot.size / 2,
            backgroundColor: DESKTOP_COLOR.dot,
          }}
        />
      ))}
      {tiles.map((mark, place) => (
        <Tile key={mark} place={place} mark={mark} lit={mark === lit} />
      ))}
    </>
  );
};

/**
 * The simplified desktop of layout T4: the menu bar and the call window,
 * flat, with the marks of the call's tiles from left to right. `lit` is the
 * mark of the tile whose speaker is talking; without it no tile is lit. No
 * brand of any system or meeting software is drawn (section 9.4).
 */
export const Desktop: React.FC<{
  readonly tiles: readonly string[];
  readonly lit?: string;
}> = ({tiles, lit}) => (
  <AbsoluteFill>
    <MenuBar />
    <CallWindow tiles={tiles} lit={lit} />
  </AbsoluteFill>
);
