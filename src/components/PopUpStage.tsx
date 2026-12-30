import React from 'react';
import {interpolate, spring} from 'remotion';
import {ChibiCharacter, type Expression, type Pose} from './ChibiCharacter';
import {SpeechBubble} from './SpeechBubble';
import type {VoiceCue} from '../Composition';

export type SceneId = 1|2|3|4|5;
type Props = {scene:SceneId;frame:number;duration:number;voices:VoiceCue[]};
const titles:Record<SceneId,string>={1:'BÀI VĂN THOÁT LY THỰC TẾ',2:'NHÌN LẠI ĐỜI SỐNG THỰC TẠI',3:'BỪNG TỈNH & KHUNG LÝ LUẬN',4:'CHỦ ĐỀ THUYẾT TRÌNH',5:'NHÓM CHÚNG MÌNH'};
const say:Record<string,string>={
 'narration-scene1':'Một bài văn có thể rất bay bổng, nhưng nếu quay lưng với đời sống thì vẻ đẹp ấy khó chạm đến con người.',
 'student-scene1':'Mình viết về một vương quốc hoàn hảo, nơi chẳng ai phải lo nghĩ điều gì!',
 'teacher-scene1':'Ý tưởng đẹp, nhưng em hãy nhìn quanh: văn học cần bắt đầu từ con người và cuộc sống thật.',
 'narration-scene2':'Trở lại phố phường, bạn nhận ra mỗi con đường đều có câu chuyện và nhịp sống riêng.',
 'student-scene2':'Cô bán sách, bác đạp xe, quán cà phê… cuộc sống phong phú hơn mình tưởng!',
 'narration-scene3':'Ý thức xã hội nảy sinh từ đời sống xã hội. Văn học phản ánh, khám phá và góp phần làm sáng tỏ đời sống ấy.',
 'student-scene3':'Vậy tác phẩm vừa mang dấu ấn thời đại, vừa giúp con người hiểu và thay đổi hiện thực!',
 'teacher-scene3':'Chính xác. Đó là mối quan hệ biện chứng giữa văn học và đời sống xã hội.',
 'narration-scene4':'Chủ đề hôm nay: Ý thức xã hội trong văn học — nhìn từ mối gắn bó giữa tác phẩm và cuộc đời.',
 'narration-scene5':'Chúng mình là nhóm thuyết trình. Mời cô và các bạn cùng khám phá chủ đề này nhé!',
};
const paper:React.CSSProperties={position:'absolute',border:'4px solid #fffdf6',filter:'drop-shadow(0 12px 18px rgba(0,0,0,.22))',transformStyle:'preserve-3d',transformOrigin:'bottom center'};
const colors=['#8cc7dd','#f2d06c','#ee9fa6','#b8a4db','#8bd0b4'];

const PopLayer:React.FC<{frame:number;delay:number;children:React.ReactNode;style?:React.CSSProperties}> = ({frame,delay,children,style})=>{
  const p=spring({frame:Math.max(0,frame-delay),fps:30,config:{damping:14,stiffness:120}});
  return <div style={{...paper,...style,transform:`rotateX(${interpolate(p,[0,1],[90,0])}deg)`,opacity:interpolate(p,[0,.18,1],[0,1,1])}}>{children}</div>;
};

const Ribbon:React.FC<{title:string}> = ({title}) => <div style={{position:'absolute',top:38,left:55,padding:'19px 46px',background:'#f4d986',border:'5px solid #fff8e8',borderRadius:'8px 14px 8px 14px',boxShadow:'0 10px 15px #54372750',fontSize:44,fontWeight:800,color:'#67423a',zIndex:50,transform:'rotate(-1deg)',letterSpacing:'normal'}}><span style={{position:'absolute',left:-24,top:15,width:28,height:57,background:'#bd765c',clipPath:'polygon(100% 0,100% 100%,0 75%,0 25%)'}}/>{title}</div>;

const Classroom:React.FC=()=> <>
  <rect width="1920" height="850" fill="#f3d9af"/><rect y="620" width="1920" height="460" fill="#b9784e"/>
  <path d="M0 0h1920v92H0z" fill="#e7bb82"/><path d="M0 596h1920v30H0z" fill="#8b563e"/>
  <rect x="80" y="142" width="390" height="310" rx="12" fill="#f8ecd0" stroke="#fff9e7" strokeWidth="16"/><path d="M275 150v294M90 296h370" stroke="#c68756" strokeWidth="14"/><rect x="105" y="168" width="150" height="110" fill="#9ed7ed"/><rect x="292" y="168" width="155" height="110" fill="#a8def0"/><path d="M135 165l74 120h-74z" fill="#ffde83" opacity=".55"/>
  <rect x="620" y="136" width="690" height="350" rx="15" fill="#28604f" stroke="#81563d" strokeWidth="18"/><path d="M690 226q125-65 251 0t290-5M710 330h420" stroke="#f7f1df" strokeWidth="7" fill="none" opacity=".6"/><text x="958" y="300" textAnchor="middle" fontSize="38" fill="#fff8de" fontWeight="700">VĂN HỌC VÀ CUỘC SỐNG</text>
  <circle cx="1535" cy="195" r="60" fill="#fff0c8" stroke="#8a5d44" strokeWidth="12"/><path d="M1535 195v-39m0 39l30 19" stroke="#704a3a" strokeWidth="8" strokeLinecap="round"/><path d="M1510 124q25-14 50 0" stroke="#fff8e7" strokeWidth="5" fill="none"/>
  <path d="M1450 365h260v185h-260z" fill="#c78955" stroke="#fff9ed" strokeWidth="9"/><path d="M1470 386h49v141h-49zm60 0h49v141h-49zm60 0h49v141h-49z" fill="#eabf6d"/><path d="M1440 550h280v18h-280z" fill="#694332"/>
  <path d="M250 770h320l-30 40H280zM1110 770h340l-20 40h-300z" fill="#795039" stroke="#fff6e4" strokeWidth="8"/><path d="M285 810v127m230-127v127m650-127v127m260-127v127" stroke="#78513a" strokeWidth="24"/>
  <circle cx="610" cy="566" r="11" fill="#fff1bd"/><circle cx="1280" cy="550" r="10" fill="#fff1bd"/>
</>;

const City:React.FC<{frame:number}>=({frame})=> <>
  <rect width="1920" height="760" fill="#9fddf2"/><circle cx="1580" cy="145" r="78" fill="#ffe08a"/>
  {[0,1,2,3].map((i)=><g key={i} transform={`translate(${((i*470-frame*1.2)%2100+2100)%2100-100} ${100+i%2*30})`}><ellipse cx="100" cy="42" rx="92" ry="25" fill="#fff"/><circle cx="62" cy="34" r="34" fill="#fff"/><circle cx="108" cy="20" r="42" fill="#fff"/></g>)}
  <rect y="630" width="1920" height="450" fill="#d3a77c"/><path d="M0 724h1920v356H0z" fill="#777b78"/><path d="M0 790h1920" stroke="#f8e8bc" strokeWidth="8" strokeDasharray="60 40"/>
  {[0,1,2,3,4].map((i)=><g key={i} transform={`translate(${i*385-10} 0)`}><path d="M0 450h270v200H0z" fill={['#f4bc77','#e88f81','#f0d582','#9abf91','#e8a98e'][i]} stroke="#fff5de" strokeWidth="8"/><path d="M-15 452l148-106 151 106z" fill={['#b85e49','#5e7866','#c87554','#806655','#b9634c'][i]} stroke="#fff5de" strokeWidth="8"/><rect x="30" y="504" width="62" height="72" fill="#8bd1e8"/><rect x="169" y="504" width="62" height="72" fill="#8bd1e8"/><rect x="100" y="544" width="63" height="105" fill="#96614b"/></g>)}
  <path d="M300 540h270v95H300z" fill="#fff4e1" stroke="#fff" strokeWidth="6"/><path d="M280 535h310v28H280z" fill="#bd5548"/><path d="M290 563h290v22H290z" fill="#f5f0db"/><text x="435" y="618" textAnchor="middle" fontSize="25" fontWeight="800" fill="#67443a">TIỆM SÁCH</text>
  <path d="M1430 565h300v12h-300z" fill="#714b37"/><path d="M1450 566v-105h260v105z" fill="#f2d9b4" stroke="#fff" strokeWidth="6"/><path d="M1440 460q140-70 280 0v20h-280z" fill="#d05e50"/><path d="M1500 462v18m55-35v35m60-31v31m60-17v17" stroke="#fff2dc" strokeWidth="18"/>
  {[180,720,1250,1800].map((x,i)=><g key={x}><path d={`M${x} 470v160`} stroke="#6b563e" strokeWidth="11"/><circle cx={x} cy="430" r="59" fill="#5b9c68" stroke="#fff5df" strokeWidth="5"/><circle cx={x-32} cy="452" r="38" fill="#70ae75"/><circle cx={x+36} cy="451" r="36" fill="#4f8d60"/></g>)}
  {[0,1,2].map(i=><g key={i} transform={`translate(${((frame*4+i*650)%2100)-100} 0)`}><circle cx="0" cy="720" r="17" fill="#f2c3a0"/><path d="M0 740v55m0-40l-20 28m20-28l18 25m-18 15l-15 30m15-30l18 30" stroke="#57423a" strokeWidth="9" strokeLinecap="round"/><path d="M-17 744h34v44h-34z" fill={colors[i]}/></g>)}
  {[0,1].map(i=><g key={`bike-${i}`} transform={`translate(${((frame*5+i*990)%2200)-180} 0)`} stroke="#52766c" strokeWidth="7" fill="none"><circle cx="0" cy="790" r="30"/><circle cx="112" cy="790" r="30"/><path d="M0 790l38-52 34 52H0l45-1 27-51 40 52m-73-51h-24m56-16h24"/><circle cx="54" cy="707" r="13" fill="#f2c3a0" stroke="#fff" strokeWidth="4"/><path d="M52 723l-10 24 28 2" stroke="#e3a568" strokeWidth="14" strokeLinecap="round"/><path d="M68 707h18" stroke="#493b37" strokeWidth="7"/></g>)}
  <path d={`M${900+Math.sin(frame*.06)*80} 226q18-20 36 0q18-20 36 0m160-78q16-18 32 0q16-18 32 0`} fill="none" stroke="#414342" strokeWidth="7"/>
</>;

const TheoryModel:React.FC=()=> <>
  <rect x="470" y="646" width="980" height="265" rx="24" fill="#89715e" stroke="#fff8e7" strokeWidth="14"/><path d="M435 646h1050v42H435z" fill="#c29a70" stroke="#fff8e7" strokeWidth="8"/>
  {[570,780,1000,1220,1400].map(x=><g key={x}><path d={`M${x-55} 642v-244q55-69 110 0v244z`} fill="#efdfbd" stroke="#fff8e7" strokeWidth="8"/><path d={`M${x-35} 620v-202q35-34 70 0v202z`} fill="#d4b993"/></g>)}
  <text x="960" y="817" textAnchor="middle" fontSize="54" fontWeight="800" fill="#fff8e7">LÝ LUẬN VĂN HỌC</text>
  <path d="M570 350h780v38H570z" fill="#9c714e" stroke="#fff8e7" strokeWidth="8"/><path d="M600 350q35-110 105-130h515q75 26 105 130z" fill="#f5d99a" stroke="#fff8e7" strokeWidth="8"/>
  <path d="M680 302h98v48h-98zm145-58h100v106H825zm177 20h100v86h-100zm156 20h80v66h-80z" fill="#e89d7c" stroke="#fff" strokeWidth="6"/>
  <path d="M738 302v-62h26v62m235 0v-82h25v82m140 0v-58h24v58" fill="#a7654d"/><circle cx="904" cy="302" r="22" fill="#6f9c72"/><circle cx="1125" cy="306" r="23" fill="#69996d"/>
  <path d="M625 342q130-30 250 0m228 0q130-30 220 0" fill="none" stroke="#fff9e8" strokeWidth="8"/>
  <rect x="616" y="403" width="690" height="68" rx="16" fill="#fff5dc" stroke="#ba8b62" strokeWidth="4"/><text x="961" y="449" textAnchor="middle" fontSize="39" fontWeight="800" fill="#67483b">ĐỜI SỐNG XÃ HỘI</text>
</>;

const TopicBoard:React.FC=()=> <>
  <path d="M340 262h1240v565H340z" fill="#684638" stroke="#fff8e9" strokeWidth="18"/><path d="M372 294h1176v500H372z" fill="#fff4d7" stroke="#dbb879" strokeWidth="12"/>
  <path d="M408 332h1104v424H408z" fill="#f9e9bf" stroke="#946342" strokeWidth="8"/>
  <text x="960" y="445" textAnchor="middle" fontSize="51" fontWeight="800" fill="#76503d">MÔN: LÝ LUẬN VĂN HỌC</text>
  <path d="M480 481h960" stroke="#d0a56f" strokeWidth="5"/>
  <text x="960" y="570" textAnchor="middle" fontSize="48" fontWeight="800" fill="#b35348">CHƯƠNG 3:</text>
  <text x="960" y="642" textAnchor="middle" fontSize="47" fontWeight="800" fill="#67483b">Ý THỨC XÃ HỘI</text>
  <text x="960" y="710" textAnchor="middle" fontSize="47" fontWeight="800" fill="#67483b">TRONG VĂN HỌC</text>
  {[0,1,2,3,4,5,6,7].map(i=><circle key={i} cx={405+i*158} cy={274} r="7" fill="#dca75e"/>)}
</>;
export const PopUpStage:React.FC<Props>=({scene,frame,duration,voices})=>{
  const active=voices.find(v=>frame>=v.from&&frame<v.from+v.duration);
  const speaker=active?.speaker;
  const studentStarts=voices.find(v=>v.speaker==='student')?.from??90;
  const talk=(who:VoiceCue['speaker'])=>speaker===who;
  const expression:Expression=scene===1&&frame<studentStarts?'dreamy':scene===1&&speaker==='teacher'?'shocked':scene===3?'amazed':'happy';
  const pose:Pose=scene===1&&frame<studentStarts?'chin-rest':scene===1&&speaker==='student'?'holding-paper':scene===1&&speaker==='teacher'?'stamping':scene===3&&speaker==='student'?'presenting':scene===5?'waving':'calm';
  const walkingProgress=interpolate(frame,[0,duration*.78],[340,1540],{extrapolateRight:'clamp'});
  const hit=scene===1&&Math.abs(frame-duration*.66)<5;
  const curtain=interpolate(frame,[0,36],[58,15],{extrapolateRight:'clamp'});
  return <div style={{position:'absolute',inset:0,perspective:1600,transformStyle:'preserve-3d',overflow:'hidden',background:'#edd5ac',transform:hit?`translateX(${Math.sin(frame*7)*4}px)`:'none'}}>
    <PopLayer frame={frame} delay={0} style={{inset:0,border:0,boxShadow:'none',filter:'none',background:scene===2?'#9fddf2':scene===5?'#382629':'#e8c99a'}}>
      {scene===1&&<svg width="1920" height="1080" viewBox="0 0 1920 1080"><Classroom/></svg>}
      {scene===2&&<svg width="1920" height="1080" viewBox="0 0 1920 1080"><City frame={frame}/></svg>}
      {scene>=3&&<><div style={{position:'absolute',inset:0,background:scene===5?'radial-gradient(ellipse at 50% 85%,#b47a53 0,#69443d 44%,#2f2930 100%)':'linear-gradient(#f7dfae,#e9bf86 72%,#9f6f4e 72%)'}}/>{scene===5&&<><div style={{position:'absolute',left:0,top:0,width:`${curtain}%`,height:665,background:'repeating-linear-gradient(90deg,#631d2b 0 35px,#852b39 35px 75px,#762331 75px 112px)',clipPath:'polygon(0 0,100% 0,91% 92%,100% 100%,0 100%)',boxShadow:'12px 14px 20px #291b1d'}}/><div style={{position:'absolute',right:0,top:0,width:`${curtain}%`,height:665,background:'repeating-linear-gradient(90deg,#762331 0 37px,#8e3040 37px 74px,#631d2b 74px 112px)',clipPath:'polygon(0 0,100% 0,100% 100%,9% 100%,18% 92%)',boxShadow:'-12px 14px 20px #291b1d'}}/><div style={{position:'absolute',left:0,right:0,top:0,height:115,background:'linear-gradient(180deg,#9d3443,#69202d)',clipPath:'polygon(0 0,100% 0,100% 65%,93% 100%,86% 65%,78% 100%,70% 65%,62% 100%,54% 65%,46% 100%,38% 65%,30% 100%,22% 65%,14% 100%,7% 65%,0 100%)'}}/></>}</>}
      <div style={{position:'absolute',left:0,right:0,bottom:0,height:150,background:'linear-gradient(0deg,#8a533a,#bf8255)',borderTop:'8px solid #fff3da'}}/>
    </PopLayer>
    <Ribbon title={titles[scene]}/>
    {scene===1&&<>
      <PopLayer frame={frame} delay={8} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><ChibiCharacter x={690} y={760} frame={frame} hair="#58382c" shirt="#91c8dc" pose="calm" expression="happy" scale={.72}/><ChibiCharacter x={1445} y={760} frame={frame} hair="#7b493a" shirt="#e9ad68" pose="calm" expression="happy" scale={.72}/></PopLayer>
      <PopLayer frame={frame} delay={8} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><ChibiCharacter x={830} y={735} frame={frame} hair="#513528" shirt="#83c9de" pose={pose} expression={expression} scale={1.03} talking={talk('student')}/></PopLayer>
      <PopLayer frame={frame} delay={12} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><ChibiCharacter x={interpolate(frame,[0,160,205],[1550,1370,1340],{extrapolateRight:'clamp'})} y={865} frame={frame} hair="#41332f" shirt="#687eaa" pose={speaker==='teacher'?'stamping':'presenting'} expression={speaker==='teacher'?'proud':'calm'} scale={1.08} talking={talk('teacher')} facing="left"/></PopLayer>
      <PopLayer frame={frame} delay={4} style={{left:640,top:690,width:390,height:148,background:'#9b633e',borderRadius:15,zIndex:25}}><div style={{padding:15,color:'#fdf3d9',fontSize:24,fontWeight:800}}>BÀN HỌC • VỞ • HỘP BÚT</div><div style={{position:'absolute',top:-62,left:100,width:190,height:118,background:'#fffdf6',border:'4px solid #fff',transform:'rotate(-4deg)'}}><div style={{padding:16,color:'#778a8c',fontSize:17}}>Hôm nay mình viết…</div><div style={{color:'#c64c43',fontSize:13,fontWeight:800,textAlign:'center'}}>THOÁT LY THỰC TẾ</div></div></PopLayer>
    </>}
    {scene===2&&<>
      <PopLayer frame={frame} delay={8} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><ChibiCharacter x={walkingProgress} y={860} frame={frame} hair="#58382c" shirt="#91c8dc" pose="walking" expression={expression} walkCycle talking={talk('student')}/></PopLayer>
      <div style={{position:'absolute',left:walkingProgress-100,top:645,transform:'rotate(-5deg)',background:'#fffdf6',border:'4px solid white',padding:'13px 16px',fontSize:14,fontWeight:800,color:'#c54e45',boxShadow:'0 12px 18px rgba(0,0,0,.22)'}}>BÀI VĂN</div>
    </>}
    {scene===3&&<>
      <PopLayer frame={frame} delay={4} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><svg width="1920" height="1080" viewBox="0 0 1920 1080"><TheoryModel/></svg></PopLayer>
      <PopLayer frame={frame} delay={8} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><ChibiCharacter x={355+interpolate(frame,[50,145],[0,310],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})} y={860} frame={frame} hair="#56372a" shirt="#90cce0" pose="presenting" expression="amazed" talking={talk('student')}/><ChibiCharacter x={1570-interpolate(frame,[120,200],[0,190],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})} y={860} frame={frame} hair="#43332e" shirt="#7288af" pose={speaker==='teacher'?'clapping':'calm'} expression="proud" facing="left" talking={talk('teacher')}/></PopLayer>
      <div style={{position:'absolute',left:420,top:300,fontSize:100,filter:'drop-shadow(0 8px 10px #965f31)'}}>💡</div>
      {[0,1,2,3].map(i=><div key={i} style={{position:'absolute',left:510+i*215,top:frame<80?850- i*45:400+((frame+i*11)%80),width:72,height:90,background:'#fffdf6',border:'4px solid white',transform:`rotate(${Math.sin(frame*.1+i)*15}deg)`,boxShadow:'0 12px 18px rgba(0,0,0,.22)'}}/>)}
    </>}
    {scene===4&&<>
      <PopLayer frame={frame} delay={4} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><svg width="1920" height="1080" viewBox="0 0 1920 1080"><TopicBoard/></svg></PopLayer>
      <PopLayer frame={frame} delay={8} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><ChibiCharacter x={260+interpolate(frame,[15,90],[0,260],{extrapolateRight:'clamp'})} y={875} frame={frame} hair="#57372a" shirt="#91c8dc" pose="presenting" expression="happy"/><ChibiCharacter x={1660-interpolate(frame,[15,90],[0,260],{extrapolateRight:'clamp'})} y={875} frame={frame} hair="#42332e" shirt="#7187aa" pose="presenting" expression="proud" facing="left"/></PopLayer>
    </>}
    {scene===5&&<>
      {[0,1,2,3,4].map(i=>{
        const slot=Math.max(1,(duration-72)/5); const start=32+i*slot;
        const local=Math.max(0,Math.min(30,frame-start));
        const selected=frame>=start&&frame<start+slot;
        const x=250+i*355; const scale=selected?interpolate(local,[0,12,30],[1,1.06,1.02],{extrapolateRight:'clamp'}):1;
        return <React.Fragment key={i}>
          <div style={{position:'absolute',left:x-80,top:160,width:160,height:620,background:`linear-gradient(180deg,rgba(255,216,125,${selected?.45:.13}),rgba(255,216,125,0))`,clipPath:'polygon(38% 0,62% 0,100% 100%,0 100%)'}}/>
          <PopLayer frame={frame} delay={8+i*3} style={{inset:0,border:0,boxShadow:'none',filter:'none'}}><ChibiCharacter x={x} y={844+(selected?-12:0)} frame={frame+i*8} hair={['#342b2c','#57362a','#5c3a30','#49312e','#704438'][i]} shirt={colors[i]} pose={selected?'waving':'calm'} expression="happy" scale={scale} name={['Nguyễn Minh Châu','Nguyễn Ngọc Diệu','Nguyễn Mai Linh','Vũ Thuỳ Trang','Ngô Hoàng Bảo Trâm'][i]} spotlit={selected}/></PopLayer>
        </React.Fragment>;
      })}
    </>}
    {active&&speaker!=='narrator'&&<SpeechBubble x={speaker==='teacher'?(scene===1?(frame<190?1500:1340):scene===3?1570-interpolate(frame,[120,200],[0,190],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):1380):scene===2?walkingProgress:scene===3?355+interpolate(frame,[50,145],[0,310],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):830} y={speaker==='teacher'?scene===1?560:470:scene===2?500:scene===3?460:420} text={say[active.id]??active.line} frame={frame}/>}
    {scene===1&&frame>duration*.66&&<div style={{position:'absolute',left:555,top:650,padding:'7px 14px',background:'#c73e39',color:'white',border:'3px solid #fff7e7',fontWeight:800,transform:`rotate(${Math.sin(frame)*2}deg)`,boxShadow:'0 12px 18px rgba(0,0,0,.22)'}}>THOÁT LY THỰC TẾ</div>}
    <div style={{position:'absolute',inset:0,pointerEvents:'none',boxShadow:'inset 0 -34px 35px rgba(63,37,25,.26)'}}/>
  </div>;
};
