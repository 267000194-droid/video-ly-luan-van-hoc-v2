import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, interpolate, useCurrentFrame} from 'remotion';
import {PopUpStage, type SceneId} from './components/PopUpStage';

export type VoiceId = 'narration-scene1'|'student-scene1'|'teacher-scene1'|'narration-scene2'|'student-scene2'|'narration-scene3'|'student-scene3'|'teacher-scene3'|'narration-scene4'|'narration-scene5';
export type VoiceCue = {id: VoiceId; from: number; duration: number; line: string; speaker: 'narrator'|'student'|'teacher'};
export type SceneTiming = {id: SceneId; from: number; duration: number};
export type Timeline = {scenes: SceneTiming[]; voices: VoiceCue[]; durationInFrames: number};
export type VideoProps = {timeline: Timeline};

const dialogue: {id: VoiceId; line: string; speaker: VoiceCue['speaker']}[][] = [
  [{id:'narration-scene1',speaker:'narrator',line:'Một bài văn có thể rất bay bổng, nhưng nếu quay lưng với đời sống thì vẻ đẹp ấy khó chạm đến con người.'},{id:'student-scene1',speaker:'student',line:'Mình viết về một vương quốc hoàn hảo, nơi chẳng ai phải lo nghĩ điều gì!'},{id:'teacher-scene1',speaker:'teacher',line:'Ý tưởng đẹp, nhưng em hãy nhìn quanh: văn học cần bắt đầu từ con người và cuộc sống thật.'}],
  [{id:'narration-scene2',speaker:'narrator',line:'Trở lại phố phường, bạn nhận ra mỗi con đường đều có câu chuyện và nhịp sống riêng.'},{id:'student-scene2',speaker:'student',line:'Cô bán sách, bác đạp xe, quán cà phê… cuộc sống phong phú hơn mình tưởng!'}],
  [{id:'narration-scene3',speaker:'narrator',line:'Ý thức xã hội nảy sinh từ đời sống xã hội. Văn học phản ánh, khám phá và góp phần làm sáng tỏ đời sống ấy.'},{id:'student-scene3',speaker:'student',line:'Vậy tác phẩm vừa mang dấu ấn thời đại, vừa giúp con người hiểu và thay đổi hiện thực!'},{id:'teacher-scene3',speaker:'teacher',line:'Chính xác. Đó là mối quan hệ biện chứng giữa văn học và đời sống xã hội.'}],
  [{id:'narration-scene4',speaker:'narrator',line:'Chủ đề hôm nay: Ý thức xã hội trong văn học — nhìn từ mối gắn bó giữa tác phẩm và cuộc đời.'}],
  [{id:'narration-scene5',speaker:'narrator',line:'Chúng mình là nhóm thuyết trình. Mời cô và các bạn cùng khám phá chủ đề này nhé!'}],
];

export const buildTimeline = async (measure: (src: string) => Promise<number>): Promise<Timeline> => {
  const scenes: SceneTiming[] = []; const voices: VoiceCue[] = []; let cursor = 0;
  for (let i = 0; i < dialogue.length; i++) {
    const sceneFrom = cursor; cursor += 36;
    for (const item of dialogue[i]) {
      const seconds = await measure(staticFile(`audio/voice/${item.id}.mp3`));
      const duration = Math.ceil(seconds / 1.15 * 30);
      voices.push({...item, from:cursor, duration}); cursor += duration + 15;
    }
    cursor += 36;
    scenes.push({id:(i + 1) as SceneId, from:sceneFrom, duration:cursor-sceneFrom});
  }
  return {scenes, voices, durationInFrames:cursor};
};

const Music: React.FC<{voices:VoiceCue[];src:string}> = ({voices,src}) => {
  const frame = useCurrentFrame();
  const speaking = voices.some(v => frame >= v.from && frame < v.from + v.duration);
  return <Audio src={staticFile(`audio/${src}`)} playbackRate={1} loop volume={speaking ? 0.08 : 0.18}/>;
};

const SceneAudio: React.FC<{timeline:Timeline;scene:SceneTiming}> = ({timeline,scene}) => {
  const cues = timeline.voices.filter(v => v.from >= scene.from && v.from < scene.from + scene.duration).map(v => ({...v, from:v.from-scene.from}));
  return <>
    <Music voices={cues} src={scene.id <= 2 ? 'music-part-1.wav' : 'music-part-2.wav'}/>
    {cues.map(cue => <Sequence key={cue.id} from={cue.from} durationInFrames={cue.duration}><Audio src={staticFile(`audio/voice/${cue.id}.mp3`)} playbackRate={1.15}/></Sequence>)}
    {scene.id === 1 && <><Sequence from={Math.round(scene.duration*.66)}><Audio src={staticFile('audio/stamp-thump.wav')} playbackRate={1} volume={.8}/></Sequence><Sequence from={42}><Audio src={staticFile('audio/paper-rustle.wav')} playbackRate={1} volume={.5}/></Sequence></>}
    {scene.id === 3 && <Sequence from={42}><Audio src={staticFile('audio/paper-pop.wav')} playbackRate={1} volume={.65}/></Sequence>}
    {scene.id === 5 && <Sequence from={8}><Audio src={staticFile('audio/paper-rustle.wav')} playbackRate={1} volume={.45}/></Sequence>}
  </>;
};

const SceneLayer: React.FC<{scene:SceneTiming;timeline:Timeline}> = ({scene,timeline}) => {
  const frame = useCurrentFrame();
  const opening = interpolate(frame,[0,24],[90,0],{extrapolateRight:'clamp'});
  const closing = interpolate(frame,[scene.duration-18,scene.duration],[0,-92],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const fold = frame >= scene.duration-18 ? closing : opening;
  const dark = interpolate(frame,[scene.duration-18,scene.duration],[0,.45],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const sceneVoices = timeline.voices.filter(v=>v.from>=scene.from&&v.from<scene.from+scene.duration).map(v=>({...v,from:v.from-scene.from}));
  return <AbsoluteFill style={{perspective:1600,overflow:'hidden'}}>
    <div style={{position:'absolute',inset:0,transformOrigin:'bottom center',transform:`rotateX(${fold}deg)`,transformStyle:'preserve-3d',filter:'drop-shadow(0 12px 18px rgba(0,0,0,.22))'}}>
      <PopUpStage scene={scene.id} frame={frame} duration={scene.duration} voices={sceneVoices}/>
      <div style={{position:'absolute',inset:0,background:`rgba(32,20,18,${dark})`,pointerEvents:'none',borderBottom:'12px solid #9c6848'}}/>
    </div>
    <SceneAudio timeline={timeline} scene={scene}/>
  </AbsoluteFill>;
};

export const DioramaVideo: React.FC<VideoProps> = ({timeline}) => <AbsoluteFill style={{background:'#e9cfa2',fontFamily:'Nunito, sans-serif',letterSpacing:'normal'}}>
  {timeline.scenes.map(scene=><Sequence key={scene.id} from={scene.from} durationInFrames={scene.duration}><SceneLayer scene={scene} timeline={timeline}/></Sequence>)}
</AbsoluteFill>;
