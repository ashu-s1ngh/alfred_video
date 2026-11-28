import {Audio} from '@remotion/media';
import type React from 'react';
import {interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CLICKS, FPS, T} from './timeline';

// Each effect file opens with silence. It is cut, in frames, so that a sound
// is heard on the frame it is placed at. The whoosh has none: it fades in.
const LEAD = {
  click: 0.122 * FPS,
  switch: 0.1 * FPS,
  ding: 0.142 * FPS,
};

const Music: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <Audio
      src={staticFile('audio/music.mp3')}
      volume={interpolate(
        frame,
        [0, 40, durationInFrames - 50, durationInFrames - 1],
        [0, 0.55, 0.55, 0],
        {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
      )}
    />
  );
};

export const Soundtrack: React.FC = () => (
  <>
    <Music />
    <Audio src={staticFile('audio/whoosh.wav')} from={T.pillIn - 2} volume={0.5} />
    <Audio src={staticFile('audio/whoosh.wav')} from={T.expand} volume={0.45} />
    <Audio src={staticFile('audio/whoosh.wav')} from={T.collapse} volume={0.4} />
    {CLICKS.map((at) => (
      <Audio
        key={at}
        src={staticFile('audio/mouse-click.wav')}
        from={at}
        trimBefore={LEAD.click}
        volume={0.5}
      />
    ))}
    <Audio
      src={staticFile('audio/switch.wav')}
      from={T.negotiate - 3}
      trimBefore={LEAD.switch}
      volume={0.3}
    />
    <Audio
      src={staticFile('audio/switch.wav')}
      from={T.deals - 3}
      trimBefore={LEAD.switch}
      volume={0.3}
    />
    <Audio
      src={staticFile('audio/ding.wav')}
      from={T.clickSave + 4}
      trimBefore={LEAD.ding}
      volume={0.3}
    />
  </>
);
