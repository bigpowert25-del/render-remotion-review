import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const palette = {bg: '#080a0c', paper: '#eef1e8', accent: '#d7ff64', muted: '#8f9b9c', line: '#273033', warning: '#ff8c75'};
const shell = {fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif', background: palette.bg, color: palette.paper, padding: '104px 82px 90px', overflow: 'hidden'};
const Grid = () => <AbsoluteFill style={{opacity: 0.18, backgroundImage: 'linear-gradient(#334044 1px, transparent 1px), linear-gradient(90deg, #334044 1px, transparent 1px)', backgroundSize: '72px 72px', maskImage: 'linear-gradient(to bottom, black, transparent 78%)'}} />;
const Header = ({data, section}) => <div style={{display: 'flex', justifyContent: 'space-between'}}><span style={{fontSize: 24, letterSpacing: 5, color: palette.accent}}>{data.eyebrow}</span><span style={{fontSize: 23, color: palette.muted}}>{section} · {data.date}</span></div>;

const Intro = ({data}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rise = spring({frame, fps, config: {damping: 18, stiffness: 80}});
  return <AbsoluteFill style={shell}><Grid /><div style={{position: 'relative'}}><Header data={data} section="OPEN" /><div style={{marginTop: 330, transform: `translateY(${(1 - rise) * 90}px)`, opacity: rise}}><div style={{fontSize: 164, lineHeight: 0.94, fontWeight: 850, letterSpacing: -10, whiteSpace: 'pre-line'}}>{data.title}</div><div style={{width: 180, height: 12, background: palette.accent, marginTop: 70}} /><p style={{fontSize: 36, color: palette.muted, marginTop: 44}}>事实有来源，结论有边界。</p></div></div></AbsoluteFill>;
};

const Review = ({data}) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={shell}><Grid /><div style={{position: 'relative'}}><Header data={data} section="REVIEW" /><h2 style={{fontSize: 92, margin: '170px 0 72px', letterSpacing: -5}}>完成与问题</h2>{data.completed.map((item, index) => { const p = interpolate(frame, [18 + index * 14, 40 + index * 14], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); return <div key={item} style={{display: 'grid', gridTemplateColumns: '90px 1fr', padding: '30px 0', borderTop: `1px solid ${palette.line}`, opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}><span style={{fontSize: 25, color: palette.accent}}>0{index + 1}</span><span style={{fontSize: 42, lineHeight: 1.3}}>{item}</span></div>; })}<div style={{marginTop: 100, padding: 42, border: `1px solid ${palette.line}`, background: '#101518'}}><span style={{fontSize: 22, color: palette.warning, letterSpacing: 4}}>PROBLEM</span><p style={{fontSize: 37, lineHeight: 1.45}}>{data.issue}</p><p style={{fontSize: 28, color: palette.muted, lineHeight: 1.5}}>{data.lesson}</p></div></div></AbsoluteFill>;
};

const Next = ({data}) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={shell}><Grid /><div style={{position: 'relative'}}><Header data={data} section="NEXT" /><h2 style={{fontSize: 92, margin: '170px 0 80px', letterSpacing: -5}}>下一步</h2>{data.priorities.map((item, index) => { const p = spring({frame: frame - 18 - index * 18, fps: 30, config: {damping: 20, stiffness: 95}}); return <div key={item.label} style={{display: 'grid', gridTemplateColumns: '150px 1fr', padding: '44px 0', borderTop: `1px solid ${palette.line}`, opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}><span style={{fontSize: 78, fontWeight: 800, color: index === 0 ? palette.accent : palette.paper}}>{item.label}</span><span style={{fontSize: 43, lineHeight: 1.32}}>{item.text}</span></div>; })}<p style={{fontSize: 30, color: palette.muted, marginTop: 110}}>{data.footer || '继续执行。'}</p></div></AbsoluteFill>;
};

export const DailyReview = ({data}) => <AbsoluteFill style={{backgroundColor: palette.bg}}><Sequence durationInFrames={210}><Intro data={data} /></Sequence><Sequence from={210} durationInFrames={390}><Review data={data} /></Sequence><Sequence from={600} durationInFrames={300}><Next data={data} /></Sequence></AbsoluteFill>;
