// Every beat of the video in frames at 30 fps. Scenes, the cursor and the
// soundtrack all read from here so they stay in step.
export const FPS = 30;
export const DURATION = 1170;

export const T = {
  hookOut: 94,
  pillIn: 112,
  brandIn: 122,
  brandOut: 200,
  expand: 206,
  copilot: 222,
  transcript: 252,
  cue: 320,
  leverage: 378,
  clickEstimate: 444,
  negotiate: 450,
  lever1: 500,
  lever2: 555,
  lever3: 610,
  quoter: 680,
  service1: 722,
  service2: 752,
  timeline: 785,
  retainer: 818,
  clickLog: 872,
  deals: 880,
  clickSave: 940,
  captionsOut: 1028,
  collapse: 1040,
  endBrand: 1066,
};

export const CLICKS = [
  T.clickEstimate,
  T.lever1,
  T.lever2,
  T.lever3,
  T.service1,
  T.service2,
  T.timeline,
  T.retainer,
  T.clickLog,
  T.clickSave,
];

export const PANEL = {x: 880, y: 120, w: 940, h: 840};
export const PILL = {w: 320, h: 60, y: 236};

// Panel-local layout shared by the panel and the cursor.
export const PAD = 28;
export const INNER_W = PANEL.w - PAD * 2;
export const CONTENT_TOP = 180;
export const CONTENT_H = PANEL.h - CONTENT_TOP - PAD;
