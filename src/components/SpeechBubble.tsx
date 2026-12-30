import React from 'react';

type Props = {x:number;y:number;text:string;frame:number;width?:number};
export const SpeechBubble: React.FC<Props> = ({x,y,text,frame,width=460}) => {
  const left = Math.max(26,Math.min(1920-width-26,x-width/2));
  const top = Math.max(100,y-148);
  return <div style={{position:'absolute',left,top,width,padding:'20px 26px',boxSizing:'border-box',border:'4px solid #986448',borderRadius:28,background:'#fff9e9',color:'#55392f',fontSize:28,fontWeight:700,lineHeight:1.28,textAlign:'center',boxShadow:'0 12px 18px rgba(0,0,0,.22)',zIndex:30,transform:`translateY(${Math.sin(frame*.13)*3}px)`}}>
    {text}
    <div style={{position:'absolute',left:`${Math.max(12,Math.min(width-30,x-left-12))}px`,bottom:-21,width:25,height:25,background:'#fff9e9',borderRight:'4px solid #986448',borderBottom:'4px solid #986448',transform:'rotate(45deg)',clipPath:'polygon(0 0,100% 0,100% 100%)'}}/>
  </div>;
};
