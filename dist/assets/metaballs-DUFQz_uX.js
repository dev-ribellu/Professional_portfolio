import{r as k,R as nt}from"./react-vendor-DzdXdq04.js";import{R as at,C as it,T as st,V as C,P as rt,M as lt,a as ct}from"./webgl-vendor-BIYx2hR0.js";function G(o){const t=o.replace("#",""),n=parseInt(t.substring(0,2),16)/255,c=parseInt(t.substring(2,4),16)/255,l=parseInt(t.substring(4,6),16)/255;return[n,c,l]}function w(o){return o-Math.floor(o)}function ft(o){let t=[o*.1031,o*.103,o*.0973].map(w);const n=[t[1],t[2],t[0]],c=t[0]*(n[0]+33.33)+t[1]*(n[1]+33.33)+t[2]*(n[2]+33.33);for(let l=0;l<3;l++)t[l]=w(t[l]+c);return t}function ut(o){let t=[o[0]*.1031,o[1]*.103,o[2]*.0973].map(w);const n=[t[1],t[0],t[2]],c=t[0]*(n[0]+33.33)+t[1]*(n[1]+33.33)+t[2]*(n[2]+33.33);for(let a=0;a<3;a++)t[a]=w(t[a]+c);const l=[t[0],t[0],t[1]],y=[t[1],t[0],t[0]],x=[t[2],t[1],t[0]],v=[];for(let a=0;a<3;a++)v[a]=w((l[a]+y[a])*x[a]);return v}const mt=`#version 300 es
precision highp float;
layout(location = 0) in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,vt=`#version 300 es
precision highp float;
uniform vec3 iResolution;
uniform float iTime;
uniform vec3 iMouse;
uniform vec3 iColor;
uniform vec3 iCursorColor;
uniform float iAnimationSize;
uniform int iBallCount;
uniform float iCursorBallSize;
uniform vec3 iMetaBalls[50];
uniform float iClumpFactor;
uniform bool enableTransparency;
out vec4 outColor;

float getMetaBallValue(vec2 c, float r, vec2 p) {
  vec2 d = p - c;
  float dist2 = dot(d, d);
  return (r * r) / dist2;
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  float scale = iAnimationSize / iResolution.y;
  vec2 coord = (fc - iResolution.xy * 0.5) * scale;
  vec2 mouseW = (iMouse.xy - iResolution.xy * 0.5) * scale;
  float m1 = 0.0;
  for (int i = 0; i < 50; i++) {
    if (i >= iBallCount) break;
    m1 += getMetaBallValue(iMetaBalls[i].xy, iMetaBalls[i].z, coord);
  }
  float m2 = getMetaBallValue(mouseW, iCursorBallSize, coord);
  float total = m1 + m2;
  float f = smoothstep(-1.0, 1.0, (total - 1.3) / min(1.0, fwidth(total)));
  vec3 cFinal = vec3(0.0);
  if (total > 0.0) {
    float alpha1 = m1 / total;
    float alpha2 = m2 / total;
    cFinal = iColor * alpha1 + iCursorColor * alpha2;
  }
  outColor = vec4(cFinal * f, enableTransparency ? f : 1.0);
}
`,gt=({className:o="",color:t="#ffffff",speed:n=.3,enableMouseInteraction:c=!0,hoverSmoothness:l=.05,animationSize:y=30,ballCount:x=15,clumpFactor:v=1,cursorBallSize:a=3,cursorBallColor:_="#ffffff",enableTransparency:B=!0})=>{const T=k.useRef(null);return k.useEffect(()=>{const r=T.current;if(!r)return;const E=1,z=new at({dpr:E,alpha:!0,premultipliedAlpha:!1}),e=z.gl;e.clearColor(0,0,0,B?0:1),r.appendChild(e.canvas);const V=new it(e,{left:-1,right:1,top:1,bottom:-1,near:.1,far:10});V.position.z=1;const N=new st(e),[U,j,D]=G(t),[J,K,O]=G(_),P=[];for(let i=0;i<50;i++)P.push(new C(0,0,0));const M=new rt(e,{vertex:mt,fragment:vt,uniforms:{iTime:{value:0},iResolution:{value:new C(0,0,0)},iMouse:{value:new C(0,0,0)},iColor:{value:new C(U,j,D)},iCursorColor:{value:new C(J,K,O)},iAnimationSize:{value:y},iBallCount:{value:x},iCursorBallSize:{value:a},iMetaBalls:{value:P},iClumpFactor:{value:v},enableTransparency:{value:B}}}),Q=new lt(e,{geometry:N,program:M}),A=new ct;Q.setParent(A);const I=Math.min(x,50),S=[];for(let i=0;i<I;i++){const s=i+1,f=ft(s),h=f[0]*(2*Math.PI),m=.1*Math.PI+f[1]*(.4*Math.PI-.1*Math.PI),u=5+f[1]*5,p=ut(f),g=Math.floor(p[0]*2),F=.5+p[2]*(2-.5);S.push({st:h,dtFactor:m,baseScale:u,toggle:g,radius:F})}const d={x:0,y:0};let R=!1,W=0,X=0;function b(){if(!r)return;const i=r.clientWidth,s=r.clientHeight;z.setSize(i*E,s*E),e.canvas.style.width=`${i}px`,e.canvas.style.height=`${s}px`,M.uniforms.iResolution.value.set(e.canvas.width,e.canvas.height,0)}window.addEventListener("resize",b),b();function Y(i){if(!c)return;const s=r.getBoundingClientRect(),f=i.clientX-s.left,h=i.clientY-s.top;W=f/s.width*e.canvas.width,X=(1-h/s.height)*e.canvas.height}function $(){c&&(R=!0)}function q(){c&&(R=!1)}r.addEventListener("pointermove",Y),r.addEventListener("pointerenter",$),r.addEventListener("pointerleave",q);const Z=performance.now();let L;function H(i){L=requestAnimationFrame(H);const s=(i-Z)*.001;M.uniforms.iTime.value=s;for(let m=0;m<I;m++){const u=S[m],p=s*n*u.dtFactor,g=u.st+p,F=Math.cos(g),tt=Math.sin(g+p*u.toggle),et=F*u.baseScale*v,ot=tt*u.baseScale*v;P[m].set(et,ot,u.radius)}let f,h;if(R)f=W,h=X;else{const m=e.canvas.width*.5,u=e.canvas.height*.5,p=e.canvas.width*.15,g=e.canvas.height*.15;f=m+Math.cos(s*n)*p,h=u+Math.sin(s*n)*g}d.x+=(f-d.x)*l,d.y+=(h-d.y)*l,M.uniforms.iMouse.value.set(d.x,d.y,0),z.render({scene:A,camera:V})}return L=requestAnimationFrame(H),()=>{cancelAnimationFrame(L),window.removeEventListener("resize",b),r.removeEventListener("pointermove",Y),r.removeEventListener("pointerenter",$),r.removeEventListener("pointerleave",q),r.removeChild(e.canvas),e.getExtension("WEBGL_lose_context")?.loseContext()}},[t,_,n,c,l,y,x,v,a,B]),nt.createElement("div",{ref:T,className:`metaballs-container ${o}`})};export{gt as default};
