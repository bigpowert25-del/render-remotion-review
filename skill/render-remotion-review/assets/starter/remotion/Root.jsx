import React from 'react';
import {Composition} from 'remotion';
import reviewData from '../review-data.json';
import {DailyReview} from './DailyReview.jsx';

export const Root = () => (
  <Composition
    id="DailyReview"
    component={DailyReview}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{data: reviewData}}
  />
);
