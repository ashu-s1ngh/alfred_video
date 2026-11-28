import type React from 'react';
import {Composition} from 'remotion';
import {Styleframes} from './styleframes/Styleframes';
import {DURATION, FPS} from './timeline';
import {AlfredPromo} from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AlfredPromo"
        component={AlfredPromo}
        durationInFrames={DURATION}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{audio: true}}
      />
      <Styleframes />
    </>
  );
};
