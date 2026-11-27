import type React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {prog} from './anim';
import {Background} from './Background';
import {Brand} from './Brand';
import {Captions} from './Captions';
import {Cursor} from './Cursor';
import {Hook} from './Hook';
import {Notch, useNotch} from './Notch';
import {Soundtrack} from './Soundtrack';
import {PANEL, T} from './timeline';

/** The notch and the cursor share one tilted plane so clicks stay on target. */
const Stage: React.FC = () => {
  const frame = useCurrentFrame();
  const {wide} = useNotch();
  const tilt = Math.max(0, wide);
  return (
    <AbsoluteFill style={{perspective: 2400}}>
      <AbsoluteFill
        style={{
          transformOrigin: `${PANEL.x + PANEL.w / 2}px ${PANEL.y + PANEL.h / 2}px`,
          transform: [
            `translateY(${Math.sin(frame / 45) * 6 * tilt}px)`,
            `rotateY(${(-5 + Math.sin(frame / 80) * 1.6) * tilt}deg)`,
            `rotateX(${(1.6 + Math.cos(frame / 70) * 0.8) * tilt}deg)`,
          ].join(' '),
        }}
      >
        <Notch />
        <Cursor />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type AlfredPromoProps = {
  readonly audio: boolean;
};

export const AlfredPromo: React.FC<AlfredPromoProps> = ({audio}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Background />
      <Hook />
      <Brand from={T.brandIn} to={T.brandOut} line="THE LIVE COPILOT FOR AGENCY SALES CALLS" />
      <Captions />
      <Brand from={T.endBrand} line="LIVE CUES · MARGIN GUARD · SMART QUOTER" />
      <Stage />
      <AbsoluteFill
        style={{
          backgroundColor: '#000000',
          opacity: prog(frame, durationInFrames - 16, 15, (t) => t),
        }}
      />
      {audio ? <Soundtrack /> : null}
    </AbsoluteFill>
  );
};
