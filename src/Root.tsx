import {Composition} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {loadFont} from '@remotion/google-fonts/Nunito';
import {DioramaVideo, buildTimeline, type VideoProps} from './Composition';
import './style.css';

loadFont('normal', {weights: ['400', '700', '800'], subsets: ['vietnamese']});

const calculateMetadata = async () => {
  const timeline = await buildTimeline(getAudioDurationInSeconds);
  return {
    durationInFrames: timeline.durationInFrames,
    fps: 30,
    width: 1920,
    height: 1080,
    props: {timeline} satisfies VideoProps,
  };
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PopUpDiorama"
    component={DioramaVideo}
    durationInFrames={30}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{timeline: {scenes: [], voices: [], durationInFrames: 30}}}
    calculateMetadata={calculateMetadata}
  />
);
