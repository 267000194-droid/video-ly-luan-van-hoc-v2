import React from 'react';
import {interpolate} from 'remotion';

export type Pose = 'writing'|'chin-rest'|'holding-paper'|'walking'|'raising-hand'|'stamping'|'clapping'|'waving'|'presenting'|'calm';
export type Expression = 'dreamy'|'shocked'|'amazed'|'happy'|'proud'|'calm';
type Props = {x:number;y:number;scale?:number;hair?:string;shirt?:string;facing?:'left'|'right';walkCycle?:boolean;pose?:Pose;expression?:Expression;frame:number;talking?:boolean;name?:string;spotlit?:boolean};

export const ChibiCharacter: React.FC<Props> = ({x,y,scale=1,hair='#5a3428',shirt='#87c9df',facing='right',walkCycle=false,pose='calm',expression='happy',frame,talking=false,name,spotlit=false}) => {
  const blink = frame % 108 < 5 ? interpolate(frame%108,[0,2,5],[1,.08,1],{extrapolateRight:'clamp'}) : 1;
  const bob = walkCycle ? Math.sin(frame*.34)*5 : Math.sin(frame*.09)*1.5;
  const talk = talking ? .5 + .5*Math.sin(frame*1.35) : 0;
  const waving = pose === 'waving' || pose === 'raising-hand';
  const legA = walkCycle ? Math.sin(frame*.34)*25 : 0;
  const legB = -legA;
  const jacket = shirt;
  return <div style={{position:'absolute',left:x,top:y,width:210,height:340,transform:`translate(-50%,-100%) scale(${scale}) scaleX(${facing==='left'?-1:1}) translateY(${bob}px)`,transformOrigin:'bottom center',filter:'drop-shadow(0 10px 12px rgba(45,31,24,.23))',zIndex:spotlit?20:10}}>
    {spotlit && <div style={{position:'absolute',left:-55,top:-60,width:320,height:420,background:'linear-gradient(180deg,rgba(255,224,118,.38),rgba(255,224,118,0) 78%)',clipPath:'polygon(37% 0,63% 0,100% 100%,0 100%)',zIndex:-1}}/>}
    <svg width="210" height="340" viewBox="0 0 210 340" style={{overflow:'visible'}}>
      <g stroke="#fffdf6" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round">
        <g transform={`rotate(${legA} 82 278)`}><path d="M82 263 L80 312 Q67 324 54 315 L55 307 Q66 306 67 294 L66 266Z" fill={jacket}/><path d="M50 316q17-7 30 1v10H48Z" fill="#60443d"/></g>
        <g transform={`rotate(${legB} 126 278)`}><path d="M126 263 L130 310 Q143 321 156 313 L155 305 Q143 305 143 293 L145 266Z" fill={jacket}/><path d="M126 314q14-8 30-1l3 12h-33Z" fill="#60443d"/></g>
        <path d="M73 174 Q104 158 137 174 L151 269 Q104 286 59 268Z" fill={jacket}/>
        <path d="M85 174l20 25 21-25-9 45h-25z" fill="#fff9ec"/>
        <path d="M101 200h9l4 28-9 9-8-9z" fill="#e98675" strokeWidth="4"/>
        <path d="M68 193 Q50 209 47 240" fill="none" stroke={jacket} strokeWidth="22"/>
        <path d="M142 193 Q162 210 164 238" fill="none" stroke={jacket} strokeWidth="22"/>
        {waving && <path d="M155 215 Q178 192 176 167" fill="none" stroke={jacket} strokeWidth="20"/>}
        {pose==='chin-rest' && <><path d="M67 194Q80 184 91 160" fill="none" stroke={jacket} strokeWidth="21"/><circle cx="93" cy="155" r="12" fill="#f8cba9"/></>}
        {pose==='writing' && <><path d="M68 195Q82 218 104 234" fill="none" stroke={jacket} strokeWidth="20"/><path d="M104 234l29-12" stroke="#f8cba9" strokeWidth="13"/></>}
        {pose==='holding-paper' && <><path d="M70 195Q77 222 87 231M143 195Q137 221 126 231" fill="none" stroke={jacket} strokeWidth="20"/><circle cx="87" cy="231" r="10" fill="#f8cba9"/><circle cx="126" cy="231" r="10" fill="#f8cba9"/></>}
        {pose==='presenting' && <path d="M144 195Q168 187 183 161" fill="none" stroke={jacket} strokeWidth="20"/>}
        <path d="M74 82 Q62 38 104 32 Q149 35 143 83 L143 143 Q139 179 107 181 Q74 176 69 143Z" fill="#f8cba9"/>
        <path d="M68 102 Q49 44 88 24 Q122 7 151 39 Q169 60 145 104 L139 71 Q115 83 83 65 L78 116Z" fill={hair}/>
        <path d="M72 61 Q83 25 114 28 Q139 27 151 54 Q132 43 111 49 Q91 55 72 73Z" fill={hair} strokeWidth="5"/>
        <path d="M86 48q18-17 36-13" fill="none" stroke="#fff0c8" strokeWidth="5" opacity=".65"/>
        <ellipse cx="85" cy="116" rx="7" ry={expression==='shocked'?14:10} fill="#342c35" stroke="none" transform={`scale(1 ${blink}) translate(0 ${116*(1-1/blink)})`}/>
        <ellipse cx="127" cy="116" rx="7" ry={expression==='shocked'?14:10} fill="#342c35" stroke="none" transform={`scale(1 ${blink}) translate(0 ${116*(1-1/blink)})`}/>
        <circle cx="87" cy="112" r="2.5" fill="white" stroke="none"/><circle cx="129" cy="112" r="2.5" fill="white" stroke="none"/>
        <ellipse cx="68" cy="139" rx="10" ry="6" fill="#ec8f91" stroke="none" opacity=".62"/><ellipse cx="144" cy="139" rx="10" ry="6" fill="#ec8f91" stroke="none" opacity=".62"/>
        {expression==='happy' || expression==='proud' ? <path d="M93 143q13 17 26 0" fill="none" stroke="#9e504d" strokeWidth="4"/> : <ellipse cx="105" cy="147" rx={4+talk*7} ry={3+talk*9} fill="#9e504d" stroke="none"/>}
        {expression==='dreamy' && <path d="M78 106q7-6 14 0m27 0q7-6 14 0" fill="none" stroke="#342c35" strokeWidth="3"/>}
      </g>
      <path d="M64 86q-12 5-7 17m89-18q11 5 7 17" fill="none" stroke={hair} strokeWidth="12" strokeLinecap="round"/>
      {pose==='holding-paper' && <g transform="translate(46 210) rotate(-7)"><path d="M0 0h113v72H0z" fill="#fffefa" stroke="#fff" strokeWidth="5"/><path d="M15 18h78M15 30h65M15 43h54" stroke="#b7cbd0" strokeWidth="3"/><text x="56" y="63" textAnchor="middle" fontSize="9" fontWeight="800" fill="#c94942" stroke="none">THOÁT LY</text></g>}
      {(pose==='clapping'||pose==='stamping') && <path d="M72 224q27-32 58-2" fill="none" stroke="#f8cba9" strokeWidth="14" strokeLinecap="round"/>}
    </svg>
    {name && <div style={{position:'absolute',bottom:-38,left:'50%',transform:'translateX(-50%)',whiteSpace:'nowrap',padding:'5px 14px',border:'3px solid #fffdf6',borderRadius:10,background:'#fff1c9',fontSize:26,fontWeight:800,color:'#67423a',boxShadow:'0 5px 9px #4a2d2830'}}>{name}</div>}
  </div>;
};
