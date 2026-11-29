/* ===== v179: STATKI na dużych akwenach — modele z Pintara (city builder), załogi, abordaż; host steruje, klienci dostają stan ===== */
/* modele: przeniesione z gry Pintar (shipVariants: knarr, Kyrenia, kogga, karawela, feluka, hulk) */
function shipVariants0(){let SB=[],FURL=[],CST=[],LOW=null,MASK=[],OBS=[],RP=null,DR=0,MASTS=[],HUL=null,WORK=[],FLAGN=0,COL=[],HZOV=null,HXOV=0;
 /* v185: reling z tralkami (zamiast grubych klocków) */const balus=(B,x0,x1,z0,z1,y,c)=>{const dx=x1-x0,dz=z1-z0,n=Math.max(1,Math.round(Math.hypot(dx,dz)/2.4));for(let k=0;k<=n;k++){const t=k/n;B.push([x0+dx*t-.35,y,z0+dz*t-.35,.7,2.2,.7,c||'#6a4a2c'])}B.push([Math.min(x0,x1)-.5,y+2.2,Math.min(z0,z1)-.5,Math.abs(dx)+1,.8,Math.abs(dz)+1,'#4a3220'],[Math.min(x0,x1)-.3,y+.9,Math.min(z0,z1)-.3,Math.abs(dx)+.6,.4,Math.abs(dz)+.6,c||'#6a4a2c'])};
const WOOD='#6a4a2c',WOOD2='#5a3e26',ROPE='#c9b890',SEAM='#b8a47c';
function line3(B,a,b,th,c){if((th||.5)<0.9&&RP){RP.push([a,b,Math.max(.22,(th||.5)*0.55),c||'#8a7a5a']);return}th=Math.max(.7,th||.5);const d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(1,Math.ceil(d/(th*1.1)));for(let i=0;i<=n;i++){const t=i/n;B.push([a[0]+(b[0]-a[0])*t-th/2,a[1]+(b[1]-a[1])*t-th/2,a[2]+(b[2]-a[2])*t-th/2,th,th,th,c||'#8a7a5a'])}}
/* kadłub z wygiętym sztevem: dno i burty unoszą się ku dziobowi i rufie, klepki zakładkowe */
function hullS(B,o){let {L,wm,H=16,bowRise=14,sternRise=10,strake=3,cols,bot=[],deckY=7,sternW=.62,bowW=.14,deckC='#9a7a4c',cap='#a88a58',midU=.55,keelUp=6,band=null}=o;
 const wf=u=>u<.14?sternW+(1-sternW)*(u/.14):u<midU?1:bowW+(1-bowW)*Math.pow(Math.max(0,(1-u)/(1-midU)),.75);
 /* v184: kadłub pogłębiony pod dolny pokład; linia wody tuż pod podłogą dolnego pokładu */
 /* v185: pokład podniesiony — nadburcie ~1.4 m zamiast ściany 6–7 m *//* v195: wysokość liczona od najniższego miejsca linii burty (wznios dziobu/rufy podnosi też śródokręcie) */let ytMin=1e9;for(let u=0.15;u<=0.85;u+=0.01)ytMin=Math.min(ytMin,H+bowRise*Math.pow(u,3.2)+sternRise*Math.pow(1-u,3.2));const RAISE=Math.max(0,ytMin-(deckY+0.2)-1.15);DR=RAISE;const deckY0=deckY;deckY=deckY+RAISE;
 const lf0=deckY0-4.8,wl=lf0-0.4,lf=Math.max(lf0,deckY-6.4),DEEP=Math.max(0,keelUp*0.2-deckY0+9.8);
 const yb=u=>keelUp*Math.pow(u,3)+keelUp*.6*Math.pow(1-u,3)-DEEP*(1-Math.pow(Math.abs(2*u-1),6)),yt=u=>H+bowRise*Math.pow(u,3.2)+sternRise*Math.pow(1-u,3.2);
 const hz0=HZOV!=null?HZOV:Math.round(-L*0.42),hz1=hz0+12,lz0=-L+10,lz1=L-16,HXC=HXOV||0;LOW={lf,wl,hz0,hz1,lz0,lz1,dk:deckY+0.2,hx:3.2,hxc:HXC};
 const info=[];
 for(let z=-L;z<L;z+=2){const u=(z+1+L)/(2*L),w=wm*wf(u)+.4,b0=yb(u),t0=yt(u),n=Math.ceil((t0-b0)/strake);
  for(let i=0;i<n;i++){const y=b0+i*strake,h=Math.min(strake,t0-y),fr=y>deckY+.5?.975:y+h<=wl+.5?.5+.36*Math.min(1,Math.max(0,(y+h-b0)/Math.max(3,wl+.5-b0))):.86+.14*Math.min(1,Math.max(0,(y-wl)/Math.max(2,deckY-wl))),col=band&&i>1&&y+h>=t0-.01?band:i<bot.length?bot[i]:cols[(i-bot.length)%cols.length];const ww=w*fr+(i%2?.35:0);
   B.push([-ww,y,z,2,h,2.2,col],[ww-2,y,z,2,h,2.2,col]);if(i===0||z<-L+4||z>L-5)B.push([-ww,y,z,2*ww,h,2.2,col]);
   if(i>0&&y>wl-1&&z>-L+2&&z<L-3){const sw=ww+.18;B.push([-sw,y-.12,z,.5,.26,2.2,'#2a1e14'],[sw-.5,y-.12,z,.5,.26,2.2,'#2a1e14'])}
   /* maska wody we wnętrzu kadłuba (do linii wody) */if(y<wl+0.15&&z>-L+2&&z<L-3&&ww>3)MASK.push([-ww+2,y,z,2*ww-4,Math.min(h,wl+0.15-y),2.2,'#000'])}
  const dy=Math.max(b0+3,deckY+(u<.08?0:0));
  /* v185: listwy (wale) i okienka dolnego pokładu — burta nie jest płaska */if(z>-L+3&&z<L-4){for(const [yh,c2] of [[wl+1.2,'#2e2216'],[dy-1.6,'#3a2a1a'],[(wl+dy)/2+.6,'#4a3622']]){if(yh>t0-1||yh<b0+1)continue;const wq=w*(yh>deckY+.5?.975:.86+.14*Math.min(1,Math.max(0,(yh-wl)/Math.max(2,deckY-wl))))+.75;B.push([-wq,yh,z,1.1,1.2,2.2,c2],[wq-1.1,yh,z,1.1,1.2,2.2,c2])}
   if(z>=lz0+4&&z<lz1-4&&((z+L)%10)<2&&w>7){const yw=lf+2.2,wq=w*(.86+.14*Math.min(1,Math.max(0,(yw-wl)/Math.max(2,deckY-wl))))+.5;for(const sg of [-1,1])B.push([sg>0?wq-.6:-wq-.2,yw-.4,z-.4,.8,3,3,'#3a2a1a'],[sg>0?wq-.4:-wq-.2,yw,z,.65,2.2,2.2,'#141418'])}
   /* wręgi od środka nadburcia */if(((z+L)%8)<2&&t0>dy+1)for(const sg of [-1,1])B.push([sg>0?w-2.9:-w+2.3,dy,z+.8,.6,t0-dy,.6,'#6a4a2c'])}
  /* pokład główny z luką i zejściem pod pokład */const inH=z>=hz0&&z<hz1;if(inH&&w>6){B.push([-w+1.8,dy-1,z,w-1.8+HXC-3.2,1.2,2.2,deckC],[HXC+3.2,dy-1,z,w-1.8-HXC-3.2,1.2,2.2,deckC],[HXC-3.8,dy-1,z,.6,1.6,2.2,'#4a3220'],[HXC+3.2,dy-1,z,.6,1.6,2.2,'#4a3220'])}else B.push([-w+1.8,dy-1,z,2*w-3.6,1.2,2.2,deckC]);
  if(((z+L)%8)<2&&!inH)B.push([-w+1.8,dy+.2,z,2*w-3.6,.06,.4,'#6a5434']);for(let x=-w+4.5;x<w-4;x+=3)if(!(inH&&Math.abs(x-HXC)<3.4))B.push([x,dy+.2,z,.22,.05,2.2,((z>>3)+Math.round(x))%3?'#7e6440':'#8c7048'])
  /* dolny pokład: podłoga i belki stropu */if(z>=lz0&&z<lz1){const lw=w*.82-2;if(lw>3){B.push([-lw,lf-1,z,2*lw,1,2.2,'#7a5a36']);if(((z+L)%6)<2)B.push([-w+2,dy-2.2,z,2*w-4,1.1,1.2,'#4a3220'])}}
  B.push([-w-.3,t0,z,2.6,1,2.2,cap],[w-2.3,t0,z,2.6,1,2.2,cap]);if(z<-L+4||z>L-5)B.push([-w-.3,t0,z,2*w+.6,1,2.2,cap]);info.push({z,w,t0,dy,u})}
 const at=z=>info.find(q=>q.z>=Math.floor(z/2)*2)||info[info.length-1];
 /* schody z dolnego pokładu do luku */{const n=6,rise=(deckY+0.2)-lf;for(let k=0;k<n;k++)B.push([HXC-2.6,lf,hz0+k*2,5.2,rise*(k+1)/n,2,k%2?'#7a5434':'#6a4a2c']);B.push([HXC-3,lf,hz0-1,.5,rise+3.2,.5,'#4a3220'],[HXC+2.5,lf,hz0-1,.5,rise+3.2,.5,'#4a3220'])}
 /* v188: wnętrze dolnego pokładu — filary, koje piętrowe, hamaki, stół z ławami i naczyniami, beczki w stosach, skrzynie, worki, stojak z bronią, wiszące latarnie; każdy mebel ma hitbox */{const pw=z=>Math.max(3,at(z).w*.82-3),hr=deckY-lf-0.5,cl=(x,y,z,w,h,d)=>{if(COL)COL.push([x,y,z,w,Math.min(h,hr+0.3),d])};
  for(let z=lz0+6;z<lz1-4;z+=12){if(z>hz0-3&&z<hz1+3)continue;for(const sg of [-1,1]){const pxa=pw(z)-6.4;if(pxa<3.6)continue;const px=sg*pxa-.7;B.push([px,lf,z,1.4,deckY-lf,1.4,'#5a3e26'],[px-.4,deckY-.9,z-.4,2.2,.6,2.2,'#4a3220']);cl(px,lf,z,1.4,deckY-lf,1.4)}}
  for(let z=lz0+4;z<lz1-5;z+=9){if(z>hz0-5&&z<hz1+4)continue;const w2=pw(z),r=((z*7919)%17+17)%17;
   for(const sg of [-1,1]){const xo=sg>0?w2-4.2:-w2-.8,kind=(r+(sg>0?3:0))%6;
    if(kind===0){for(const [dx,dz,lv] of (hr>=8.4?[[0,0,0],[0,4.2,0],[0,2.1,1]]:[[0,0,0],[0,4.2,0]])){const y=lf+lv*4;B.push([xo+.5,y,z+dz,4,4,4,'#8a5a30'],[xo+.4,y+1,z+dz-.1,4.2,.5,4.2,'#3a3a3e'],[xo+.4,y+3,z+dz-.1,4.2,.5,4.2,'#3a3a3e'],[xo+2,y+1.6,z+dz+4,1,1,.3,'#5a3e26'])}cl(xo+.4,lf,z-.1,4.2,8,8.4)}
    else if(kind===1){B.push([xo,lf,z,5,3.6,5,'#a07a4a'],[xo-.1,lf+3.6,z+.4,5.2,.4,4.2,'#6a4a2c'],[xo+.6,lf+3.6,z+5.2,3.8,Math.min(3,hr-4),3.8,'#b08a5a'],[xo+.5,lf+3.6+Math.min(3,hr-4),z+5.5,4,.3,3.2,'#6a4a2c'],[xo+.4,lf+1.4,z-.1,4.2,.3,.3,'#3a3a3e']);cl(xo,lf,z,5,6.6,9)}
    else if(kind===2){/* koje piętrowe */const bsp=Math.min(3.4,(hr-1.8)/2);for(const lv of [0,1]){const y=lf+.8+lv*bsp;B.push([xo,y,z,5,.6,8,'#6a4a2c'],[xo+.2,y+.6,z+.2,4.6,.7,7.6,'#c8bc9c'],[xo+.4,y+1.3,z+.4,1.8,.6,2.2,'#e8e0cc'],[xo+2.4,y+1.3,z+2.8,2.4,.4,4.6,sg>0?'#7a2a24':'#2a4a6a'])}for(const zz of [z,z+7.4])B.push([sg>0?xo:xo+4.4,lf,zz,.6,Math.min(7.6,hr),.6,'#4a3220']);cl(xo,lf,z,5,7.8,8)}
    else if(kind===3){/* hamaki */for(const dz of [0,4]){const y=deckY-3.2;B.push([xo+.4,y,z+dz,4.4,.5,2.4,'#d8ccaa'],[xo+.2,y+.5,z+dz,.5,.6,2.4,'#c8bc9c'],[xo+4.4,y+.5,z+dz,.5,.6,2.4,'#c8bc9c']);RP.push([[xo+.3,y+.8,z+dz+1.2],[xo-.4,deckY-.2,z+dz+1.2],.2,'#8a7a56'],[[xo+4.8,y+.8,z+dz+1.2],[xo+5.6,deckY-.2,z+dz+1.2],.2,'#8a7a56'])}}
    else if(kind===4){/* worki i siatka ładunkowa */for(const [dx,dz,lv] of [[0,0,0],[2.6,0,0],[1.3,0,1],[0,4.2,0],[2.6,4.2,0]])B.push([xo+dx,lf+lv*2.2,z+dz,2.6,2.2,3.8,['#d8c8a0','#c8b890','#b8a880'][(dx|0)%3]]);for(let k=0;k<4;k++)RP.push([[xo-.1,lf+4.6,z+k*2.6],[xo+5.4,lf+.2,z+k*2.6],.15,'#6a5a3c']);cl(xo,lf,z,5.2,4.4,8)}
    else{/* stojak z bronią */B.push([xo+.2,lf,z+1,4.6,.6,1.2,'#4a3220'],[xo+.2,lf+4.6,z+1,4.6,.5,1.2,'#4a3220'],[xo+.2,lf,z+1,.6,5,1.2,'#5a3e26'],[xo+4.2,lf,z+1,.6,5,1.2,'#5a3e26']);for(let k=0;k<4;k++)B.push([xo+1+k,lf+.6,z+1.4,.3,4.4,.3,'#b8bcc4'],[xo+.85+k,lf+3.6,z+1.2,.6,.3,.7,'#6a4a2c']);cl(xo+.2,lf,z+1,4.6,5,1.2)}}
   if(pw(z)>=10.5&&(r%3===0&&z+10<hz0-3||r%3===0&&z>hz1+3)){/* stół z ławami */B.push([-2.4,lf,z+1,4.8,2.6,7,'#7a5a3a'],[-2.8,lf+2.6,z+.6,5.6,.5,7.8,'#5a3e26'],[-4.4,lf,z+1.4,1.2,1.2,6.2,'#6a4a2c'],[3.2,lf,z+1.4,1.2,1.2,6.2,'#6a4a2c'],[-1.6,lf+3.1,z+2,.8,1,.8,'#8a8a90'],[.6,lf+3.1,z+4.4,.8,1,.8,'#8a8a90'],[-.5,lf+3.1,z+3,1.6,.2,1.6,'#c8c0b0'],[1,lf+3.1,z+6,.6,1.4,.6,'#3a6a3a']);cl(-2.8,lf,z+.6,5.6,3.1,7.8)}
   if(z%18<9)B.push([-.7,deckY-4.2,z+2,1.4,2.2,1.4,'#f0c860'],[-.9,deckY-2.1,z+1.8,1.8,.4,1.8,'#2a2a2e'],[-.15,deckY-1.7,z+2.55,.3,1.7,.3,'#2a2a2e'])}
  B.push([-4,lf+.02,lz0+8,8,.1,lz1-lz0-16,'#7a3a2a'])}
 HUL={at,wf,yt,yb,info,L,wm,deckY,t0b:yt(1),t0s:yt(0)};return {at,wf,yt,yb,info}}
function post(B,x,y,z,steps,c){for(const [dy,dz,w,h] of steps){B.push([x-w/2,y,z,w,h,w,c||'#5a3e26']);y+=dy;z+=dz}}
function mastT(B,x,z,y,h,th,c){th=th||3.2;MASTS.push({x,z,y,h,th,b0:B.length,b1:B.length+4});B.push([x-th/2,y,z-th/2,th,h,th,c||WOOD],[x-th/2-.5,y+h*.55,z-th/2-.5,th+1,1.2,th+1,'#4a3220'],[x-th*.35,y+h,z-th*.35,th*.7,3,th*.7,'#4a3220'],[x-1.4,y+h+3,z-1.4,2.8,1.4,2.8,'#c9a24a'])}
/* żagiel rejowy wybrzuszony do przodu; paski lub szwy */
function sailSq(B0,o){const B=SB;FURL.push({k:'sq',x:o.x||0,z:o.z,y1:o.y1,W:o.W,s0:SB.length,bb0:B0.length});const FU=FURL[FURL.length-1];try{const BB=B0;const {x=0,z,y0,y1,W,amp=6,cols,stripeW=0,grid=false,seam=SEAM,cw=2,yard=true,rows=0}=o;const H=y1-y0,R=rows||Math.ceil(H/3),rh=H/R;
 for(let i=0;i<W/cw;i++){const x0=x-W/2+i*cw,xc=(x0+cw/2-x)/(W/2);
  for(let r=0;r<R;r++){const t=(r+.5)/R,zo=amp*(1-xc*xc)*(.35+.65*Math.sin(Math.PI*(.15+.8*t))),col=stripeW?cols[Math.floor(i*cw/stripeW)%cols.length]:cols[(Math.floor(r/2)+i)%cols.length===0?0:0];
   const zf=(ii,rr)=>{const xx=(x-W/2+ii*cw+cw/2-x)/(W/2),tt=(rr+.5)/R;return amp*(1-xx*xx)*(.35+.65*Math.sin(Math.PI*(.15+.8*tt)))};const zs=[zo,zf(Math.min(i+1,W/cw-1),r),zf(i,Math.min(r+1,R-1)),zf(Math.max(i-1,0),r)],z0s=Math.min(...zs),z1s=Math.max(...zs);
   B.push([x0,y0+r*rh,z+z0s,cw,rh+.1,Math.max(.22,z1s-z0s+.12),stripeW?col:cols[0]]);
   if(grid){if((i*cw)%8===0)B.push([x0,y0+r*rh,z+zo-.2,.5,rh+.1,1.3,seam]);if(r%3===0)B.push([x0,y0+r*rh,z+zo-.2,cw,.45,1.3,seam])}
   if(!stripeW&&!grid&&r%3===0)B.push([x0,y0+r*rh,z+zo-.15,cw,.4,1.2,seam])}}
 if(yard){for(let i=-2;i<W/cw+2;i++){const x0=x-W/2+i*cw,xc=Math.max(-1,Math.min(1,(x0+cw/2-x)/(W/2)));BB.push([x0,y1+Math.pow(Math.abs((x0-x)/(W/2)),3)*2.4,z+amp*(1-xc*xc)*.4-.5,cw,1.3,1.8,WOOD])}}}finally{FU.s1=SB.length;FU.bb1=B0.length}}
/* żagiel łaciński: rea skośna, szwy co kilka voxeli */
function sailLat(B0,o){const B=SB;const BB=B0;FURL.push({k:'lat',x:o.x||0,z0:o.z0,z1:o.z1,y0:o.yTop0,y1:o.yTop1,s0:SB.length,bb0:B0.length});const FU=FURL[FURL.length-1];const {x=0,z0,z1,yFoot,yTop0,yTop1,bulge=4,cols,seamC='#9a8458',pan=4}=o;
 for(let z=Math.min(z0,z1);z<Math.max(z0,z1);z+=2){const t=(z-z0)/(z1-z0),yT=yTop0+(yTop1-yTop0)*t,yF=yFoot+Math.sin(Math.PI*t)*-1.5;if(yT-yF<2)continue;const off=bulge*Math.sin(Math.PI*Math.min(1,Math.max(0,t)))*.9;
  const t2=(z+2-z0)/(z1-z0),off2=bulge*Math.sin(Math.PI*Math.min(1,Math.max(0,t2)))*.9,xa=Math.min(off,off2),xb=Math.max(off,off2);
  const col=cols[Math.floor((z-Math.min(z0,z1))/pan)%cols.length];B.push([x+xa-.12,yF,z,Math.max(.22,xb-xa+.25),yT-yF,2.2,col]);if(Math.floor((z-Math.min(z0,z1))/pan)!==Math.floor((z+2-Math.min(z0,z1))/pan))B.push([x+off-.8,yF,z+1.6,1.6,yT-yF,.7,seamC]);
  BB.push([x+off-.9,yT-.4,z,1.8,1.5,2.4,WOOD])}
 BB.push([x-.6,yFoot-1,Math.min(z0,z1),1.2,1.2,Math.abs(z1-z0),WOOD2]);FU.s1=SB.length;FU.bb1=B0.length}
function hzX(x,z,hw){if(!LOW||!HUL)return x;const c=LOW.hxc||0;if(z<=LOW.hz0-5||z>=LOW.hz1+6||Math.abs(x-c)-hw>=7.6)return x;const lim=HUL.at(z).w*.88-2-hw,sg=Math.sign(x-c||1);let nx=c+sg*(7.6+hw);if(Math.abs(nx)>lim)nx=Math.sign(nx)*lim;return nx}
/* v191: rozstawianie ładunku bez nachodzenia na siebie, maszty i luk */
function propFree(x,z,hw,hd,y,h){if(!COL||!HUL)return [x,z];const offs=[[0,0]];for(let r=1;r<=5;r++)for(const [a,b] of [[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,r],[r,-r],[-r,-r]])offs.push([a*1.2,b*1.2]);
  for(const [dx,dz] of offs){const cx=x+dx,cz=z+dz;const q=HUL.at(cz);if(Math.abs(cx)+hw>q.w*.9-2.2)continue;if(LOW&&Math.abs(y-LOW.dk)<1&&cz+hd>LOW.hz0-1&&cz-hd<LOW.hz1+1&&Math.abs(cx-(LOW.hxc||0))<LOW.hx+hw+0.8)continue;
   if(MASTS.some(m=>Math.abs(cx-m.x)<hw+2.4&&Math.abs(cz-m.z)<hd+2.4))continue;if(LOW&&Math.abs(y-LOW.dk)<1&&CST.some(c=>{const x0=c.side>0?c.xh-5.6:-c.xh-.4,x1=x0+6.2,z0=c.stern?c.z1-1:c.z0-16,z1=c.stern?c.z1+16:c.z0+1;return cx+hw>x0&&cx-hw<x1&&cz+hd>z0&&cz-hd<z1}))continue;if(COL.some(c=>c[1]<y+h&&c[1]+c[4]>y+0.1&&cx-hw<c[0]+c[3]+0.3&&cx+hw>c[0]-0.3&&cz-hd<c[2]+c[5]+0.3&&cz+hd>c[2]-0.3))continue;return [cx,cz]}return [x,z]}
function amph(B,x,y,z){x=hzX(x,z,1.6);[x,z]=propFree(x,z,1.6,1.6,y,5.8);COL&&COL.push([x-1.6,y,z-1.6,3.2,5.8,3.2]);B.push([x-1.6,y,z-1.6,3.2,3.6,3.2,'#c27a4a'],[x-1,y+3.6,z-1,2,1.6,2,'#b86a3a'],[x-1.4,y+5.2,z-1.4,2.8,.6,2.8,'#a85a30'],[x-2.2,y+3,z-.5,.8,1.8,1,'#a85a30'],[x+1.4,y+3,z-.5,.8,1.8,1,'#a85a30'])}
function amphRows(B,x0,z0,nx,nz,y){for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)amph(B,x0+i*3.6,y,z0+j*3.6)}
function sack(B,x,y,z,r){x=hzX(x,z,1.8);[x,z]=propFree(x,z,1.8,2.6,y,3.2);COL&&COL.push([x-1.8,y,z-2.6,3.6,3.2,5.2]);B.push([x-1.8,y,z-2.6,3.6,2.4,5.2,'#d8c8a0'],[x-1.4,y+2.4,z-2,2.8,.8,3.6,'#c8b890'],[x-.6,y+1.2,z+2.4,1.2,1.2,.8,'#a89870'])}
function bale(B,x,y,z){x=hzX(x,z,3);[x,z]=propFree(x,z,3,4,y,4.4);COL&&COL.push([x-3,y,z-4,6,4.4,8]);B.push([x-3,y,z-4,6,4.4,8,'#e8dcc0'],[x-3.1,y+1,z-1,6.2,.6,.8,WOOD],[x-3.1,y+3,z+2,6.2,.6,.8,WOOD])}
function tarp(B,x,y,z,w,d,c){x=hzX(x,z,w/2);[x,z]=propFree(x,z,w/2,d/2,y,3.8);COL&&COL.push([x-w/2,y,z-d/2,w,3.8,d]);B.push([x-w/2,y,z-d/2,w,2.2,d,c||'#8a7a56'],[x-w/2+2,y+2.2,z-d/2+1,w-4,1.6,d-2,c||'#7a6a48'],[x-w/2-.2,y+.8,z-d/2-.2,.5,.5,d+.4,ROPE],[x+w/2-.3,y+.8,z-d/2-.2,.5,.5,d+.4,ROPE]);for(let k=0;k<4;k++)B.push([x-w/2-.2,y,z-d/2+k*(d-1)/3,w+.4,.5,.6,ROPE])}
function rail(B,info,from,to,h,c){for(const q of info){if(q.z<from||q.z>to)continue;const k=Math.round(q.z/4);if(q.z%4<2){B.push([-q.w+.4,q.t0,q.z,.9,h,.9,c||WOOD2],[q.w-1.3,q.t0,q.z,.9,h,.9,c||WOOD2])}B.push([-q.w+.4,q.t0+h,q.z,.9,.7,2.2,c||WOOD2],[q.w-1.3,q.t0+h,q.z,.9,.7,2.2,c||WOOD2])}}
function steerOar(B,h,zs,sg){const q=h.at(zs),x0=sg*(q.w+.8),yt=q.t0+5;B.push([x0-.9,yt-1,zs-.9,1.8,1.8,1.8,'#4a3220']);line3(B,[x0,yt,zs],[x0+sg*2.6,-3,zs-7],1.1,WOOD);B.push([x0+sg*2.6-1.3,0,zs-9.6,2.6,4,3.6,'#7a5636'],[x0-.6,yt-3,zs-1.2,1.2,1.2,5,WOOD])}
function anchor(B,x,y,z){B.push([x-.5,y,z,1,7,1,'#3a3a3e'],[x-3,y,z-.2,6,1,1.4,'#3a3a3e'],[x-2.4,y-1.4,z-.1,1.4,1.4,1.2,'#3a3a3e'],[x+1,y-1.4,z-.1,1.4,1.4,1.2,'#3a3a3e'],[x-1.2,y+7,z-.4,2.4,.8,1.8,'#3a3a3e'])}
function pennant(B,x,y,z,c,len=10){len=Math.round(len*1.6);for(let i=0;i<len;i++){const t=i/len,h=Math.max(.5,3.2*(1-t*.85)),wv=Math.sin(i*.55)*1.4*t;B.push([x-.25+wv,y-h/2+Math.sin(i*.35)*.6,z-i*1.05-1,.5,h,1.15,i%6<3?c:darker(c,.8),'F',(i+1)/len])}}
function shield(B,x,y,z,c,side){/* v191: okrągła tarcza (Ø ~5 wokseli): metalowa obręcz, deski, czwórdzielny wzór, umbo z kolcem */const c2={'#a8302a':'#e8dcc0','#e8c040':'#2a5aa8','#2a5aa8':'#e8c040','#e8dcc0':'#a8302a'}[c]||'#e8dcc0',rim='#6a6a70',f=side>0?1:-1,ox=side>0?x+.05:x+.25,R=2.6,cy=y+2.1;
 for(let r=-5;r<=5;r++){const yy=cy+r*.5,hw=Math.sqrt(Math.max(0,R*R-(r*.5)*(r*.5)));if(hw<.5)continue;B.push([ox,yy-.25,z-hw,.55,.5,hw*2,rim]);const hi=Math.max(0,hw-.45);if(hi>.2){B.push([ox+f*.12,yy-.25,z-hi,.55,.5,hi,(r>=0)?c:c2],[ox+f*.12,yy-.25,z,.55,.5,hi,(r>=0)?c2:c])}}
 for(const dz of [-1.3,0,1.3])B.push([ox+f*.2,cy-R+.6,z+dz-.06,.5,2*R-1.2,.12,'#3a2a1a']);B.push([ox+f*.3,cy-.6,z-.6,.6,1.2,1.2,rim],[ox+f*.55,cy-.35,z-.35,.5,.7,.7,'#b8bcc4'],[ox+f*.8,cy-.15,z-.15,.4,.3,.3,'#d8dce4'])}
function lanternS(B,x,y,z){B.push([x-1,y,z-1,2,3,2,'#f0c860'],[x-1.3,y+3,z-1.3,2.6,.7,2.6,'#2a2a2e'],[x-1.3,y-.7,z-1.3,2.6,.7,2.6,'#2a2a2e'])}
function ratlines(B,x,z,yDeck,yTop,w){return;for(const sg of [-1,1]){line3(B,[sg*1.2,yTop,z],[sg*(w-1),yDeck,z+2],.5,'#5a4a34');line3(B,[sg*1.2,yTop,z],[sg*(w-1),yDeck,z-3],.5,'#5a4a34');for(let k=1;k<6;k++){const t=k/6;RP.push([[sg*(1.2+(w-2.2)*t)-1.6,yTop-(yTop-yDeck)*t,z-.4],[sg*(1.2+(w-2.2)*t)+1.6,yTop-(yTop-yDeck)*t,z-.4],.22,'#8a7a5a'])}}}
function deckhouse(B,x,y,z,w,d,h,roofC,wallC){B.push([x-w/2,y,z-d/2,w,h,d,wallC||'#a8845a'],[x-w/2-.8,y+h,z-d/2-.8,w+1.6,1.2,d+1.6,'#4a3220'],[x-w/2-1.2,y+h+1.2,z-d/2-1.2,w+2.4,1.2,d+2.4,roofC||'#7a3a2a'],[x-w/2+1,y+h+2.4,z-d/2,w-2,1.2,d,roofC||'#7a3a2a']);for(const sg of [-1,1])B.push([x+sg*w/2-(sg>0?.5:-.1),y+h*.45,z-d*.15,.6,h*.35,d*.3,'#16161e'],[x+sg*w/2-(sg>0?.8:-.4),y+h*.4,z-d*.15-.4,.4,.5,d*.3+.8,'#d8d0b0'])}

/* ===== N1: statek normański (knarr) wzorowany na rysunku ===== */
function N1(){const B=[];const L=58,wm=12;const h=hullS(B,{L,wm,H:14,bowRise:22,sternRise:16,cols:['#b8742e','#a8662a','#c0803a'],bot:['#8a5424'],deckY:6,midU:.5,sternW:.4,bowW:.05});
 const gi=h.info;
 /* dziób: smoczy łeb, rufa: wygięty stewa */
 const bt=h.yt(1),st=h.yt(0);post(B,0,bt-2,L-4,[[4,1.2,2.8,5],[4,1.8,2.6,5],[4,2.4,2.4,5],[3,3,2.2,4]],'#c0803a');B.push([-1.4,bt+13,L+6,2.8,3,7,'#d8a050'],[-1.6,bt+14.6,L+11,3.2,2.4,3,'#d8a050'],[-1.5,bt+16.6,L+8,.8,2,.8,'#16161e'],[.7,bt+16.6,L+8,.8,2,.8,'#16161e'],[-1,bt+13,L+13,2,1,.8,'#d8d0b0']);
 post(B,0,st-2,-L-1,[[4,-1,3,5],[4,-1.8,2.8,5],[4,-2.6,2.6,4],[3,-2.6,2.4,4]],'#c0803a');
 /* żagiel w pasy niebiesko-beżowe, wybrzuszony */
 mastT(B,0,6,8,72,3.4);sailSq(B,{z:7,y0:26,y1:76,W:44,amp:9,cols:['#d8b078','#3a6a9a'],stripeW:6,cw:2});
 B.push([-26,76.6,4,52,1.4,1.8,WOOD]);
 /* olinowanie: sztag, achtersztag, wanty */
 line3(B,[0,80,6],[0,bt+6,L-2],.55,'#6a5a3c');line3(B,[0,80,6],[0,st+4,-L+4],.55,'#6a5a3c');ratlines(B,0,4,8+DR,56,wm);ratlines(B,0,12,8+DR,56,wm);
 for(const sg of [-1,1]){line3(B,[sg*24,76,5],[sg*(wm-1),14,L*.45],.4,'#8a7a5a');line3(B,[sg*24,76,5],[sg*(wm-1),14,-L*.4],.4,'#8a7a5a')}
 pennant(B,0,86,6,'#3a6a9a',16);B.push([-.8,84,5,1.6,3,1.6,'#c9a24a']);
 /* tarcze wzdłuż burt */
 for(let z=-22,i=0;z<=34;z+=6,i++){const q=h.at(z);shield(B,q.w-.4,q.t0-5,z,['#a8302a','#e8c040','#2a5aa8','#e8dcc0'][i%4],1);shield(B,-q.w-.5,q.t0-5,z,['#e8c040','#a8302a','#e8dcc0','#2a5aa8'][i%4],-1)}
 steerOar(B,h,-L*.78,1);
 /* ładunek pod płótnem + beczki, worki */
 tarp(B,0,6.2+DR,-18,13,22,'#8a7a56');barrels(B,[[-5,22],[5,26],[-4,34],[4,38]],6.2+DR);for(let i=0;i<4;i++)sack(B,-6+i*4,6.2+DR,-40);anchor(B,wm*.5,12,L*.7);lanternS(B,0,st+14,-L-1);
 B.push([-3,6.2+DR,-50,6,5,8,'#a37a48']);return B}
/* ===== N2: statek handlowy typu Kyrenia ===== */
function N2(){const B=[];const L=56,wm=15;const h=hullS(B,{L,wm,H:13,bowRise:20,sternRise:20,cols:['#e8e4dc','#d8d4cc','#ece8e0'],bot:['#2a2a32','#2a2a32'],band:'#2a6a5a',strake:3,deckY:6,midU:.5,sternW:.5,bowW:.3,cap:'#6a5a44'});
 const gi=h.info;const CT2=Math.min(gi[2].t0,HUL.deckY+8.4);/* v195: niższy kasztel */post(B,0,h.yt(1)-2,L-2,[[5,.4,2.2,6],[5,.2,2,6],[3,0,1.8,4]],'#7a5a3a');post(B,0,h.yt(0)-2,-L,[[5,-.4,2.2,6],[5,-.2,2,6],[3,0,1.8,4]],'#7a5a3a');
 /* oko na dziobie */
 for(const sg of [-1,1]){const q=h.at(L-14);B.push([sg*q.w-(sg>0?.2:.5),q.t0-8,L-18,.8,3.4,4.4,'#f4f0e8'],[sg*q.w-(sg>0?.4:.3)+(sg>0?.4:-.4)*0,q.t0-7,L-17,.8,1.6,2.2,'#3a8a3a'],[sg*q.w+(sg>0?.2:-.2),q.t0-6.6,L-16.2,.5,.8,.8,'#16161e'])}
 rail(B,gi,L-30,L-4,6,WOOD2);rail(B,gi,-L+2,-L+24,6,WOOD2);
 /* pokład rufowy z podestem */
 B.push([-wm*.8,CT2-3,-L+4,wm*1.6,1.2,26,'#9a7a4c']);CST.push({z0:-L+4,z1:-L+30,xh:wm*.8-1.5,top:CT2-1.8,side:1,stern:1});for(const sg of [-1,1])B.push([sg*wm*.7-.6,CT2-8,-L+6,1.2,6,1.2,WOOD2],[sg*wm*.7-.6,CT2-8,-L+26,1.2,6,1.2,WOOD2]);
 /* maszt i żagiel z siatką szwów */
 mastT(B,0,4,8,70,3.4);sailSq(B,{z:5,y0:30,y1:68,W:46,amp:10,cols:['#f0eee8'],grid:true,seam:'#b0aca0',cw:2});B.push([-28,69,3,56,1.4,1.8,WOOD]);
 for(const sg of [-1,1]){line3(B,[sg*1,70,4],[sg*(wm-1),14,L*.45],.4,'#8a7a5a');line3(B,[sg*1,70,4],[sg*(wm-1),14,-L*.45],.4,'#8a7a5a');line3(B,[sg*26,68,3],[sg*(wm-1),14,L*.2],.35,'#8a7a5a')}
 line3(B,[0,72,4],[0,h.yt(1)+8,L],.5,'#6a5a3c');line3(B,[0,72,4],[0,h.yt(0)+8,-L],.5,'#6a5a3c');
 /* amfory, ładunek, wiosła sterowe */
 amphRows(B,-8,-20,4,3,6.2+DR);amphRows(B,-8,-20,4,3,11.8+DR);amphRows(B,-5,-8,3,2,6.2+DR);tarp(B,0,6.2+DR,28,12,14,'#7a6a48');steerOar(B,h,-L*.72,1);steerOar(B,h,-L*.72,-1);
 for(let k=0;k<5;k++)B.push([-6+k*3,CT2-3,-L+12,2,2,2.4,k%2?'#8a5a30':'#a37a48']);pennant(B,0,76,4,'#b8302a',12);anchor(B,wm*.5,10,L*.6);return B}
/* ===== N3: kogga hanzeatycka z kasztelami ===== */
function N3(){const B=[];const L=54,wm=18;const h=hullS(B,{L,wm,H:20,bowRise:6,sternRise:8,cols:['#7e5a36','#6a4a2c','#8c643c'],bot:['#3a2c1e'],band:'#8a2a20',strake:3.4,deckY:9,midU:.5,sternW:.7,bowW:.55,keelUp:3});
 const gi=h.info;B.push([-1.4,0,L-1,2.8,h.yt(1)+16,2.8,'#4a3220'],[-1.4,0,-L-2,2.8,h.yt(0)+20,2.8,'#4a3220']);
 /* kasztel rufowy */
 const sy=9.2+DR;for(const sg of [-1,1])B.push([sg*(wm*.7)-.8,sy,-L+3,1.6,6.4,34,'#a8845a']);B.push([-wm*.7,sy+6.4,-L+3,wm*1.4,1.4,34,'#6a4a2c'],[-wm*.7,sy,-L+3,wm*1.4,6.4,1.6,'#a8845a']);
 balus(B,-wm*.7,wm*.7-5.6,-L+36.2,-L+36.2,sy+7.8,'#7a5a3a');balus(B,-wm*.7,wm*.7,-L+3.4,-L+3.4,sy+7.8,'#7a5a3a');balus(B,-wm*.7,-wm*.7,-L+3.4,-L+36.2,sy+7.8,'#7a5a3a');balus(B,wm*.7,wm*.7,-L+3.4,-L+36.2,sy+7.8,'#7a5a3a');
 CST.push({z0:-L+3,z1:-L+37,xh:wm*.7-1.2,top:sy+7.8,side:1,stern:1});for(const sg of [-1,1])COL.push([sg*(wm*.7)-.8,sy,-L+3,1.6,6.4,34]);
 for(const [x,z] of [[-8,-L+10],[8,-L+10],[0,-L+20]])B.push([x-1.2,sy+2.2,z,2.4,2.8,1,'#16161e']);
 /* kasztel dziobowy */
 const fy=9.2+DR;for(const sg of [-1,1])B.push([sg*(wm*.45)-.8,fy,L-26,1.6,5.8,22,'#a8845a']);B.push([-wm*.45,fy+5.8,L-26,wm*.9,1.4,22,'#6a4a2c']);balus(B,-wm*.45+5.6,wm*.45,L-26.4,L-26.4,fy+7.2,'#7a5a3a');for(const sg of [-1,1])balus(B,sg*wm*.45,sg*wm*.45,L-26.4,L-5,fy+7.2,'#7a5a3a');
 CST.push({z0:L-26,z1:L-5,xh:wm*.45-1.2,top:fy+7.2,side:-1,stern:0});for(const sg of [-1,1])COL.push([sg*(wm*.45)-.8,fy,L-26,1.6,5.8,22]);
 mastT(B,0,2,9,76,3.6);sailSq(B,{z:3,y0:34,y1:76,W:50,amp:11,cols:['#efe6cc'],cw:2});B.push([-30,77,1,60,1.5,2,WOOD]);
 /* czerwony krzyż na żaglu */
 for(let r=0;r<14;r++){const t=r/14;SB.push([-2,44+r*2.1,3+11*(1-0)*(.35+.65*Math.sin(Math.PI*(.15+.8*(.2+t*.6)))) ,4,2.2,.5,'#a8302a'])}SB.push([-20,56,3+7,40,3.4,.5,'#a8302a']);
 for(const sg of [-1,1]){line3(B,[sg*1,80,2],[sg*(wm-1),18,L*.4],.45,'#8a7a5a');line3(B,[sg*1,80,2],[sg*(wm-1),18,-L*.3],.45,'#8a7a5a')}ratlines(B,0,0,14+DR,60,wm);ratlines(B,0,8,14+DR,60,wm);
 line3(B,[0,82,2],[0,h.yt(1)+16,L],.5,'#6a5a3c');line3(B,[0,82,2],[0,sy+10.9,-L+4],.5,'#6a5a3c');
 for(let k=0;k<8;k++){const q=h.at(-20+k*10);B.push([q.w-.2,q.t0-9,-20+k*10,1,2,4,'#e8b020'],[-q.w-.8,q.t0-9,-20+k*10,1,2,4,'#e8b020'])}
 const dq=9.2+DR;barrels(B,[[-6,12],[6,16],[-5,22],[6,26],[0,32]],dq);bale(B,-5,dq,-10);bale(B,4,dq,-8);bale(B,-5,dq,-18);tarp(B,3,dq,-24,9,10,'#7a6a48');
 /* łódź pokładowa */
 B.push([-5,dq,-34,10,3,18,'#8a5a30'],[-4,dq+3,-33,8,.6,16,'#a37a48']);anchor(B,wm*.4,16,L*.55);steerOar(B,h,-L*.8,1);pennant(B,0,86,2,'#a8302a',14);flag(B,0,sy+12.9,-L+2,'#c8a040');lanternS(B,0,sy+13.9,-L+2);return B}
/* ===== N4: karawela z żaglami łacińskimi (wg zdjęcia modelu) ===== */
function N4(){const B=[];const L=58,wm=13;const h=hullS(B,{L,wm,H:15,bowRise:15,sternRise:13,cols:['#9a6a3a','#8a5c30','#a8763e'],bot:['#4a3a2a'],band:'#2a4a6a',strake:2.6,deckY:7,midU:.5,sternW:.55,bowW:.12});const gi=h.info;const CT3=Math.min(gi[3].t0,HUL.deckY+8.2);/* v195: niższy kasztel */
 post(B,0,h.yt(1)-2,L-3,[[4,1,2.4,5],[4,1.6,2.2,5],[3,2.2,2,4]],'#7a5a3a');post(B,0,h.yt(0)-2,-L,[[4,-.8,2.6,5],[4,-1.2,2.4,5],[3,-1.8,2.2,4]],'#7a5a3a');
 B.push([-wm*.75,CT3-3,-L+4,wm*1.5,1.4,24,'#9a7a4c']);CST.push({z0:-L+4,z1:-L+28,xh:wm*.75-1.5,top:CT3-1.6,side:1,stern:1});for(const sg of [-1,1])B.push([sg*wm*.7-.6,CT3-8,-L+4,1.2,5,1.2,WOOD2],[sg*wm*.7-.6,CT3-8,-L+26,1.2,5,1.2,WOOD2]);rail(B,gi,-L+2,-L+28,5,WOOD2);
 /* maszty z reją łacińską */
 mastT(B,0,10,7,56,3,'#7a5a3a');sailLat(B,{z0:-34,z1:44,yFoot:24,yTop0:78,yTop1:28,bulge:5,cols:['#d8c8a8','#cdbb98'],pan:5});
 mastT(B,0,-38,10,40,2.4,'#7a5a3a');sailLat(B,{z0:-52,z1:-30,yFoot:24,yTop0:50,yTop1:32,bulge:3,cols:['#d8c8a8','#cdbb98'],pan:5});
 for(const sg of [-1,1]){line3(B,[0,56,10],[sg*(wm-1),14,L*.3],.4,'#8a7a5a');line3(B,[0,56,10],[sg*(wm-1),14,-L*.25],.4,'#8a7a5a');}line3(B,[0,64,10],[0,h.yt(1)+6,L-2],.45,'#6a5a3c');line3(B,[-0,44,-38],[0,h.yt(0)+8,-L],.4,'#6a5a3c');
 const dq=7.2+DR;for(let k=0;k<6;k++)B.push([-6+k*2,dq+1,-6+k*3,1.4,1.4,3,'#7a5a3a']);amphRows(B,-5,14,3,2,dq);barrels(B,[[-5,-14],[5,-18],[0,-24]],dq);sack(B,4,dq,24);sack(B,-4,dq,28);steerOar(B,h,-L*.78,1);anchor(B,wm*.5,12,L*.55);pennant(B,0,60,10,'#b8302a',12);return B}
/* ===== N5: feluka handlowa z dużym żaglem łacińskim ===== */
function N5(){const B=[];const L=44,wm=11;const h=hullS(B,{L,wm,H:13,bowRise:12,sternRise:8,cols:['#c8a068','#b88e58','#d4ac74'],bot:['#5a5a64'],strake:2.4,deckY:6,midU:.55,sternW:.5,bowW:.1,cap:'#7a5a3a'});const gi=h.info;
 post(B,0,h.yt(1)-2,L-3,[[3,1,2.2,4],[3,1.4,2,4],[3,1.8,1.8,4]],'#7a5a3a');post(B,0,h.yt(0)-2,-L,[[3,-.8,2.4,4],[3,-1,2.2,4]],'#7a5a3a');
 const dq=6.2+DR;for(let k=0;k<7;k++)B.push([-wm+3,dq+2.3,-30+k*8,2*wm-6,1.2,2.4,'#8a6a40']);
 mastT(B,0,4,6,50,2.6,'#8a6a40');sailLat(B,{z0:-34,z1:36,yFoot:22,yTop0:74,yTop1:26,bulge:6,cols:['#cab496','#b89c78','#c4ac8a'],seamC:'#7a6240',pan:4});
 for(const sg of [-1,1]){line3(B,[0,52,4],[sg*(wm-1),13,L*.3],.4,'#8a7a5a');line3(B,[0,52,4],[sg*(wm-1),13,-L*.2],.4,'#8a7a5a')}line3(B,[0,56,4],[0,h.yt(1)+4,L],.4,'#6a5a3c');
 amphRows(B,-3.6,-18,2,3,dq);amph(B,0,dq+5.6,-14);barrels(B,[[0,18],[0,26]],dq);B.push([-2,dq+3,-4,4,1,4,'#8a6a40']);
 steerOar(B,h,-L*.76,1);B.push([-wm*.5,h.yt(0)-3,-L-4,1.4,10,3,'#7a5636']);anchor(B,wm*.5,10,L*.6);pennant(B,0,56,4,'#2a5aa8',10);return B}
/* ===== N6: hulk/karak z dwoma żaglami ===== */
function N6(){const B=[];const L=62,wm=17;const h=hullS(B,{L,wm,H:20,bowRise:14,sternRise:18,cols:['#8a6440','#74532f','#966e48'],bot:['#3a2e22','#3a2e22'],band:'#7a2420',strake:3.2,deckY:8,midU:.5,sternW:.62,bowW:.2,keelUp:6});const gi=h.info;
 post(B,0,h.yt(1)-2,L-3,[[4,1.4,3,5],[4,2.2,2.8,5],[4,3,2.6,5]],'#4a3220');const by6=8.2+DR+6;B.push([-wm*.5,by6,L-30,wm,2,22,'#6a4a2c']);
 for(const sg of [-1,1])B.push([sg*wm*.45-.8,8.2+DR,L-30,1.6,6,22,'#8a6a3c']);balus(B,-wm*.45+5.6,wm*.45,L-30.4,L-30.4,by6+2,'#7a5a3a');for(const sg of [-1,1])balus(B,sg*wm*.45,sg*wm*.45,L-30.4,L-8,by6+2,'#7a5a3a');
 CST.push({z0:L-30,z1:L-8,xh:wm*.45-1.2,top:by6+2,side:-1,stern:0});for(const sg of [-1,1])COL.push([sg*wm*.45-.8,8.2+DR,L-30,1.6,6,22]);
 const sy=8.2+DR;for(const sg of [-1,1])B.push([sg*wm*.7-.8,sy,-L+3,1.6,6.6,34,'#8a6a3c']);B.push([-wm*.7,sy+6.6,-L+3,wm*1.4,1.6,34,'#5a3e26'],[-wm*.7,sy,-L+3,wm*1.4,6.6,1.6,'#8a6a3c']);balus(B,-wm*.7,wm*.7-5.6,-L+36.2,-L+36.2,sy+8.2,'#6a4a2c');balus(B,-wm*.7,wm*.7,-L+3.4,-L+3.4,sy+8.2,'#6a4a2c');for(const sg of [-1,1])balus(B,sg*wm*.7,sg*wm*.7,-L+3.4,-L+36.2,sy+8.2,'#6a4a2c');
 for(const [x,z] of [[-6,-L+14],[6,-L+14],[0,-L+24]])B.push([x-1.2,sy+2,z,2.4,3.2,1,'#16161e'],[x-1.6,sy+1.6,z-.3,3.2,.5,1.4,'#c9b890']);
 CST.push({z0:-L+3,z1:-L+37,xh:wm*.7-1.2,top:sy+8.2,side:1,stern:1});for(const sg of [-1,1])COL.push([sg*wm*.7-.8,sy,-L+3,1.6,6.6,34]);
 mastT(B,0,6,9,84,3.8);sailSq(B,{z:7,y0:34,y1:84,W:52,amp:12,cols:['#e8dcc0','#d8ccaa'],stripeW:8,cw:2});B.push([-32,85,5,64,1.5,2,WOOD]);
 sailSq(B,{z:8,y0:88,y1:106,W:30,amp:6,cols:['#e8dcc0','#d8ccaa'],stripeW:7,cw:2});mastT(B,0,6,92,16,2.4,WOOD2);
 mastT(B,0,-38,sy+10.6,38,2.6,WOOD2);sailLat(B,{z0:-58,z1:-30,yFoot:sy+22.6,yTop0:sy+50.6,yTop1:sy+30.6,bulge:3.4,cols:['#d8ccaa','#cabe9c'],pan:5});
 for(const sg of [-1,1]){line3(B,[sg*1,86,6],[sg*(wm-1),20,L*.4],.45,'#8a7a5a');line3(B,[sg*1,86,6],[sg*(wm-1),20,-L*.2],.45,'#8a7a5a');line3(B,[sg*30,84,6],[sg*(wm-1),20,L*.15],.35,'#8a7a5a')}ratlines(B,0,2,14+DR,64,wm);ratlines(B,0,12,14+DR,64,wm);line3(B,[0,108,8],[0,h.yt(1)+14,L],.5,'#6a5a3c');
 pennant(B,0,114,8,'#2a5aa8',14);flag(B,0,sy+13.6,-L+4,'#b8302a');lanternS(B,0,sy+17.6,-L+4);const dq=8.2+DR;barrels(B,[[-6,14],[6,18],[-5,26],[6,30],[0,36]],dq);bale(B,-6,dq,-14);bale(B,5,dq,-12);tarp(B,0,dq,-26,11,12,'#6a5a3c');anchor(B,wm*.5,18,L*.55);steerOar(B,h,-L*.84,1);
 for(let k=0;k<7;k++){const q=h.at(-26+k*9);for(const sg of [-1,1])shield(B,sg>0?q.w-.4:-q.w-.5,q.t0-6,-26+k*9,['#a8302a','#e8c040','#2a5aa8','#e8dcc0'][k%4],sg)}return B}
function barrels(B,pts,y){pts=pts.map(([x,z])=>{x=hzX(x,z,2);const r=propFree(x,z,2,2,y,4);COL&&COL.push([r[0]-2,y,r[1]-2,4,4,4]);return r});for(const [x,z] of pts)B.push([x-2,y,z-2,4,4,4,'#8a5a30'],[x-2.1,y+1,z-2.1,4.2,.5,4.2,'#3a3a3a'],[x-2.1,y+2.8,z-2.1,4.2,.5,4.2,'#3a3a3a'])}
function flag(B,x,y,z,c){FLAGN++;B.push([x-.35,y,z-.35,.7,12,.7,'#3a3020'],[x-.6,y+12,z-.6,1.2,.8,1.2,'#c9a24a']);const c2='#e8dcc0';for(let i=0;i<9;i++){const wv=Math.sin(i*.8)*.7*(i/9);for(let r=0;r<4;r++){const cross=i===3||i===4||r===1||r===2&&false;B.push([x-.25+wv,y+6.6+r*1.35,z-1-i*1.1,.5,1.4,1.15,(i===3||r===1)?c2:c,'F',(i+1)/9])}}}


/* v185: wspólne detale wg referencji: bukszpryt z fokami, bocianie gniazdo, ster (koło), kabestan, armaty, kratownice luków, okna rufowe */
function shipDeco(B,vi){const H=HUL,L=H.L,wm=H.wm,dk=LOW.dk,war=vi===2||vi===3||vi===5;const M=MASTS.slice().sort((a,b)=>b.h-a.h),main=M[0],fore=MASTS.slice().sort((a,b)=>b.z-a.z)[0];
  /* bukszpryt */const by=H.t0b-1,tip=[0,by+13,L+30];line3(B,[0,by-1,L-10],tip,1.8,'#5a3e26');B.push([-1.4,by+2.2,L+2,2.8,2.8,2.8,'#4a3220'],[-0.9,by+9,L+18,1.8,1.8,1.8,'#4a3220']);line3(B,[0,by+11,L+24],[0,by+3,L+24],.9,'#5a3e26');
  if(fore){const mt=[fore.x,fore.y+fore.h,fore.z];RP.push([mt,tip,.3,'#6a5a3c'],[[0,by+3,L+24],[0,H.t0b-2,L-2],.25,'#6a5a3c']);
   /* v187: foki — prawdziwe trójkąty: róg górny na sztagu, hals na bukszprycie, szot nisko nad pokładem dziobowym */const nj=L>52?2:1;for(let j=0;j<nj;j++){const a=j?.25:.42,bq=j?.8:.97,Hh=mt.map((v,i)=>v+(tip[i]-v)*a),T=mt.map((v,i)=>v+(tip[i]-v)*bq),C=[0,0,Math.min(Hh[2]+6,L-12-j*12)],sg2=j?-1:1;C[1]=Math.max(dk+5,H.at(C[2]).t0+3)+j*3;
    for(let z=C[2];z<T[2]-.5;z+=2){const yb=C[1]+(T[1]-C[1])*Math.max(0,(z-C[2])/(T[2]-C[2])),yt=z<Hh[2]?C[1]+(Hh[1]-C[1])*((z-C[2])/Math.max(1,Hh[2]-C[2])):Hh[1]+(T[1]-Hh[1])*((z-Hh[2])/Math.max(1,T[2]-Hh[2]));if(yt-yb<1.2)continue;
     const tt=(z-C[2])/(T[2]-C[2]),bul=Math.sin(Math.PI*tt)*2.2*sg2,bul2=Math.sin(Math.PI*Math.min(1,tt+2/(T[2]-C[2])))*2.2*sg2;SB.push([Math.min(bul,bul2)-.2,yb,z,Math.max(.2,Math.abs(bul-bul2)+.2),yt-yb,2.05,j?'#e4dcc4':'#ece6d0']);if(Math.round(z)%6===0)SB.push([Math.min(bul,bul2)-.55,yb,z+.8,Math.abs(bul-bul2)+1.1,yt-yb,.4,'#c8bc9c'])}
    RP.push([C,T,.22,'#6a5a3c'],[C,[0,H.t0b+1,L-14],.22,'#6a5a3c'])}}
  /* bocianie gniazdo na grotmaszcie */if(main){const y=main.y+main.h*.64,x=main.x,z=main.z;B.push([x-5,y,z-5,10,1,10,'#4a3220']);for(const [a,b,c,d] of [[-5,-5,10,.6],[-5,4.4,10,.6]])B.push([x+a,y+1,z+b,c,1.8,d,'#5a3e26']);B.push([x-5,y+1,z-5,.6,1.8,10,'#5a3e26'],[x+4.4,y+1,z-5,.6,1.8,10,'#5a3e26']);line3(B,[x-4.6,y,z-4.6],[x-1.2,y-6,z-1.2],.8,'#4a3220');line3(B,[x+4.6,y,z+4.6],[x+1.2,y-6,z+1.2],.8,'#4a3220')}
  /* v189: koło sterowe w skali postaci (Ø ~1,9 m) na kolumnie sterowej: obręcz podwójna, 10 szprych z toczonymi uchwytami, mosiężna piasta i okucia, kolumna z daszkiem i kompasem obok */const cs=CST.find(c=>c.stern);const wy=cs?cs.top:dk,wz=cs?cs.z0+7:-L+12,wc=wy+2.5,Rw=1.6;
   B.push([-.55,wy,wz-.55,1.1,2.1,1.1,'#5a3a20'],[-.75,wy,wz-.75,1.5,.35,1.5,'#3a2818'],[-.7,wy+2.1,wz-.7,1.4,.3,1.4,'#c9a24a'],[-.3,wc-.3,wz-.2,.6,.6,.95,'#3a2818']);COL.push([-.8,wy,wz-.8,1.6,2.6,1.6]);
   for(let k=0;k<24;k++){const a0=k/24*6.283,a1=(k+1)/24*6.283;RP.push([[Math.cos(a0)*Rw,wc+Math.sin(a0)*Rw,wz+.75],[Math.cos(a1)*Rw,wc+Math.sin(a1)*Rw,wz+.75],.32,'#6a4426'],[[Math.cos(a0)*(Rw-.32),wc+Math.sin(a0)*(Rw-.32),wz+.75],[Math.cos(a1)*(Rw-.32),wc+Math.sin(a1)*(Rw-.32),wz+.75],.18,'#8a5c34'])}
   for(let k=0;k<12;k++){const a0=k/12*6.283,a1=(k+1)/12*6.283;RP.push([[Math.cos(a0)*.55,wc+Math.sin(a0)*.55,wz+.75],[Math.cos(a1)*.55,wc+Math.sin(a1)*.55,wz+.75],.16,'#c9a24a'])}
   for(let k=0;k<10;k++){const a=k/10*6.283;RP.push([[Math.cos(a)*.3,wc+Math.sin(a)*.3,wz+.75],[Math.cos(a)*(Rw+.05),wc+Math.sin(a)*(Rw+.05),wz+.75],.16,'#9a6a3c'],[[Math.cos(a)*(Rw+.1),wc+Math.sin(a)*(Rw+.1),wz+.75],[Math.cos(a)*(Rw+.42),wc+Math.sin(a)*(Rw+.42),wz+.75],.24,'#7a4a28'],[[Math.cos(a)*(Rw+.42),wc+Math.sin(a)*(Rw+.42),wz+.75],[Math.cos(a)*(Rw+.62),wc+Math.sin(a)*(Rw+.62),wz+.75],.17,'#5a3a20'])}
   B.push([-.22,wc-.22,wz+.62,.44,.44,.4,'#e0c070'],[-.12,wc-.12,wz+1,.24,.24,.12,'#f0d890']);
   /* kompas (nakturz) */B.push([1.6,wy,wz+1.2,.9,1.6,.9,'#5a3a20'],[1.5,wy+1.6,wz+1.1,1.1,.5,1.1,'#c9a24a'],[1.65,wy+2.05,wz+1.25,.8,.08,.8,'#e8e4dc']);COL.push([1.5,wy,wz+1.1,1.1,2.1,1.1]);
  /* kabestan */{const zc=MASTS.length>1?(MASTS[0].z+MASTS[1].z)/2:(main?main.z-12:0),zz=Math.abs(zc-(main?main.z:0))<5?zc-8:zc;if(!(zz>LOW.hz0-3&&zz<LOW.hz1+3)){B.push([-1.6,dk,zz-1.6,3.2,3.4,3.2,'#6a4a2c'],[-2,dk+3.4,zz-2,4,1,4,'#4a3220'],[-5,dk+2.6,zz-.3,10,.6,.6,'#7a5434'],[-.3,dk+2.6,zz-5,.6,.6,10,'#7a5434']);COL.push([-2,dk,zz-2,4,4.4,4]);WORK.push({x:5.6,z:zz,y:dk,a:'kabestan',fx:0,fz:zz},{x:-5.6,z:zz,y:dk,a:'kabestan',fx:0,fz:zz})}}
  /* kratownica drugiego luku */{let zg=Math.round(L*.28);for(const c of [Math.round(L*.28),Math.round(L*.38),-Math.round(L*.12),Math.round(L*.05)])if(!MASTS.some(m=>Math.abs(m.z-c)<7)&&!(c+8>LOW.hz0-3&&c<LOW.hz1+3)&&!CST.some(q=>c+8>q.z0&&c<q.z1)){zg=c;break}if(!MASTS.some(m=>Math.abs(m.z-zg)<7)&&!(zg+8>LOW.hz0-3&&zg<LOW.hz1+3)){B.push([-4,dk,zg,8,.7,8,'#4a3220']);for(let k=0;k<4;k++)B.push([-3.4+k*2,dk+.7,zg+.6,.6,.25,6.8,'#7a5a36'],[-3.4,dk+.7,zg+.6+k*2,6.8,.25,.6,'#7a5a36'])}}
  /* zwoje lin przy masztach */for(const m of MASTS){if(m.y>dk+2)continue;for(const sg of [-1,1])B.push([m.x+sg*4-1.2,dk,m.z+2,2.4,.6,2.4,'#a89870'],[m.x+sg*4-.6,dk+.6,m.z+2.6,1.2,.4,1.2,'#a89870'])}

  /* v188: kajuta kapitana pod kasztelem rufowym — biurko z mapą, krzesło, skrzynia, koja, regał, latarnia */if(cs&&cs.top-dk>7){const z0=cs.z0+3,xh=cs.xh-2.5;
   B.push([-xh,dk,z0,5,3,3.2,'#5a3e26'],[-xh-.2,dk+3,z0-.2,5.4,.4,3.6,'#3a2818'],[-xh+.6,dk+3.4,z0+.4,3.6,.08,2.4,'#e8dcb8'],[-xh+1.4,dk+3.5,z0+1,1.2,.1,.5,'#a8302a'],[-xh+4.2,dk+3.4,z0+.6,.5,1.2,.5,'#f0c860']);COL.push([-xh-.2,dk,z0-.2,5.4,3.4,3.6]);
   B.push([-xh+1.4,dk,z0+4.6,2.4,1.8,2.4,'#6a4a2c'],[-xh+1.4,dk+1.8,z0+6.4,2.4,2.6,.5,'#6a4a2c']);COL.push([-xh+1.4,dk,z0+4.6,2.4,1.8,2.4]);
   B.push([xh-5,dk,z0,5,1.6,7,'#6a4a2c'],[xh-4.8,dk+1.6,z0+.2,4.6,.8,6.6,'#a8302a'],[xh-4.6,dk+2.4,z0+.4,2,.6,2.2,'#e8e0cc']);COL.push([xh-5,dk,z0,5,2.4,7]);
   B.push([xh-4.6,dk,z0+8,3.6,2.6,2.4,'#7a4a2a'],[xh-4.7,dk+2.6,z0+8,3.8,.6,2.4,'#5a3010'],[xh-3.2,dk+1.6,z0+10.4,.8,.8,.2,'#c9a24a']);COL.push([xh-4.7,dk,z0+8,3.8,3.2,2.4]);
   B.push([-xh,dk,z0+9,1.2,6,4,'#4a3220']);for(let k=0;k<3;k++){B.push([-xh+.1,dk+1+k*1.8,z0+9.2,1.1,.25,3.6,'#3a2818']);for(let j=0;j<5;j++)B.push([-xh+.2,dk+1.25+k*1.8,z0+9.4+j*.7,.8,1.2,.5,['#7a2a24','#2a4a6a','#3a6a3a','#8a6a2a','#5a2a5a'][(j+k)%5]])}COL.push([-xh,dk,z0+9,1.2,6,4]);
   B.push([-.6,cs.top-2.6,z0+6,1.2,1.6,1.2,'#f0c860'],[-.15,cs.top-1,z0+6.45,.3,1,.3,'#2a2a2e'])}
  /* v186: dziób — stewa/galion, kluzy kotwiczne, kafary z kotwicami, knechty */{const t0=H.t0b,zst=L-3;for(let k=0;k<=8;k++){const t=k/8,yy=LOW.wl-1+(t0+1-(LOW.wl-1))*t,zz=zst+Math.pow(t,1.6)*7,ww=3-1.3*t;B.push([-ww/2,yy,zz,ww,(t0+1-(LOW.wl-1))/8+.6,2.6,k%3?'#5a3e26':'#4a3220'])}
   B.push([-1.6,t0+1,zst+6,3.2,1.2,3.4,'#c9a24a'],[-.9,t0+2.2,zst+7.4,1.8,2.2,1.8,'#a8302a']);
   const qb=H.at(L-12);for(const sg of [-1,1]){B.push([sg>0?qb.w-.1:-qb.w-.5,dk-2.4,L-12,.6,1.6,1.6,'#141418']);const qc=H.at(L-8);B.push([sg>0?qc.w-1:-qc.w-3,qc.t0-1,L-9,4,1.2,1.4,'#4a3220']);B.push([sg*(qc.w+1.6)-.5,qc.t0-9,L-8.6,1,8,1,'#3a3a3e'],[sg*(qc.w+1.6)-2.4,qc.t0-9.6,L-8.8,4.8,1,1.4,'#3a3a3e']);RP.push([[sg*(qc.w+1.6),qc.t0-1,L-8.2],[sg*(qc.w+1.6),qc.t0-1.4,L-8.2],.3,'#4a4a4e'])}
   for(const sg of [-1,1])B.push([sg*3.2-.7,dk,L-16,1.4,2.2,1.4,'#4a3220'],[sg*3.2-1,dk+1.6,L-16.3,2,.6,2,'#5a3e26'])}
  /* v186: olinowanie — wanty z wyblinkami na każdy maszt, rusztowania want (chainwale), jufersy, brasy rej */
  for(const m of MASTS){if(m.y>dk+4)continue;const top=m.y+m.h*(m===main?.6:.82);for(const sg of [-1,1]){const qa=H.at(m.z-6),qb2=H.at(m.z+6),wq=Math.min(qa.w,qb2.w),ty=Math.min(qa.t0,qb2.t0);
    B.push([sg>0?wq-.4:-wq-2.6,ty-6.8,m.z-9,3,.8,18,'#4a3220']);const pts=[];for(const dz of [-7.5,-3,1.5,6]){const foot=[sg*(wq+1.2),ty-6,m.z+dz];B.push([foot[0]-.5,foot[1],foot[2]-.5,1,1.2,1,'#2a2420']);RP.push([[m.x+sg*1.3,top,m.z],foot,.32,'#4a3e2c']);pts.push(foot)}
    for(let k=1;k<10;k++){const t=k/10,a=pts[0],b=pts[pts.length-1],ya=top+(a[1]-top)*t;RP.push([[m.x+sg*1.3+(a[0]-m.x-sg*1.3)*t,ya,m.z+(a[2]-m.z)*t],[m.x+sg*1.3+(b[0]-m.x-sg*1.3)*t,top+(b[1]-top)*t,m.z+(b[2]-m.z)*t],.2,'#6a5a40'])}}}
  for(const f of FURL){if(f.k!=='sq')continue;for(const sg of [-1,1])RP.push([[sg*f.W/2,f.y1,f.z],[sg*(H.at(-L*.5).w-1),H.at(-L*.5).t0,-L*.5],.22,'#6a5a3c'])}
  {const m=main;if(m)RP.push([[m.x,m.y+m.h,m.z],[0,H.t0s+2,-L+2],.3,'#5a4a34']);}
  /* v186: bandera rufowa */if(!FLAGN)flag(B,0,(cs?cs.top+2:H.t0s),-L+1,vi===4||vi===5?'#2a2626':'#a8302a');
  /* v186: miejsca pracy załogi (ruch, gdy nikt nie atakuje) */
  for(const m of MASTS)if(m.y<=dk+4)for(const sg of [-1,1])WORK.push({x:m.x+sg*4,z:m.z+3,y:dk,a:'lina',fx:m.x,fz:m.z});
  for(const sg of [-1,1])WORK.push({x:sg*(H.at(0).w-5),z:Math.round(L*.1),y:dk,a:'szoruj'},{x:sg*(H.at(-L*.2).w-5),z:-Math.round(L*.2),y:dk,a:'szoruj'});
  WORK.push({x:2,z:L-18,y:dk,a:'patrz',fx:0,fz:L+20},{x:0,z:Math.round(L*.28)-3,y:dk,a:'nosi',fx:0,fz:Math.round(L*.28)},{x:0,z:wz-1.8,y:wy,a:'ster',fx:0,fz:wz,cap:1});
  if(LOW)WORK.push({x:-3,z:LOW.lz0+8,y:LOW.lf,a:'nosi',fx:-6,fz:LOW.lz0+8},{x:3,z:Math.round((LOW.hz1+LOW.lz1)/2),y:LOW.lf,a:'odpoczynek'});
  /* okna rufowe */{const ys=(cs?cs.top-7:dk+3),n=cs?4:2;for(let k=0;k<n;k++){const x=(k-(n-1)/2)*4.6;B.push([x-1.6,ys-.4,-L-1.1,3.2,3.6,.6,'#3a2a1a'],[x-1.1,ys,-L-1.3,2.2,2.6,.6,'#f0c860'])}B.push([-n*2.6,ys+3.6,-L-1.5,n*5.2,.8,.9,'#c9a24a'],[-n*2.6,ys-1.4,-L-1.5,n*5.2,.8,.9,'#c9a24a'])}}
const DY=6,out=[];
const defs=[[N1,58,12,12.2,[[-4,-44],[4,-40],[-4,14],[4,16],[-4,34],[4,46]],[-44,48]],
 [N2,56,15,12.2,[[-5,-38],[5,-34],[-5,12],[5,16],[-5,44],[5,48]],[-40,50]],
 [N3,54,18,15.2,[[-6,-6],[6,0],[-6,4],[6,10],[-7,36],[7,40]],[-8,40]],
 [N4,58,13,13.2,[[-4,-8],[4,-6],[-4,20],[4,28],[-4,40],[4,46]],[-12,48]],
 [N5,44,11,12.2,[[-4,-6],[4,0],[-4,18],[4,22],[-4,30],[4,34]],[-26,36]],
 [N6,62,17,14.2,[[-6,-20],[6,-14],[-6,10],[6,16],[-6,30],[6,36]],[-30,40]]];
for(let [fn,L,wm,dk,cp,wk] of defs){const reset=()=>{SB=[];FURL=[];CST=[];LOW=null;MASK=[];RP=[];DR=0;MASTS=[];HUL=null;WORK=[];FLAGN=0;COL=[]};
 /* v188: luk w miejscu wolnym od ładunku, masztów i kasztelów (pierwszy przebieg tylko zbiera przeszkody) */HZOV=null;HXOV=0;reset();fn();{const dk0=LOW.dk,cols=COL.filter(c=>Math.abs(c[1]-dk0)<1),def=Math.round(-L*0.42);let best=null,bd=1e9,bx=0;const stairs=CST.map(c=>{const x0=c.side>0?c.xh-5.4:-c.xh-.2,x1=x0+5.6;return c.stern?[x0,x1,c.z1,c.z1+15]:[x0,x1,c.z0-15,c.z0]});
  for(const hc of [0,3.6,-3.6])for(let h=-L+14;h<L-30;h++){let sc=Math.abs(hc)*3;if(MASTS.some(m=>m.z>h-8&&m.z<h+20))sc+=1e5;for(const c of CST)if(h+16>c.z0&&h-4<c.z1)sc+=1e4;for(const q of stairs){if(Math.min(hc+4,q[1])-Math.max(hc-4,q[0])>0&&Math.min(h+15,q[3])-Math.max(h-3,q[2])>0)sc+=5e3}
   for(const c of cols){const ox=Math.min(hc+3.8,c[0]+c[3])-Math.max(hc-3.8,c[0]),oz=Math.min(h+14,c[2]+c[5])-Math.max(h-2,c[2]);if(ox>0&&oz>0)sc+=1000+ox*oz;const ox2=Math.min(hc+7.5,c[0]+c[3])-Math.max(hc-7.5,c[0]),oz2=Math.min(h+17,c[2]+c[5])-Math.max(h-4,c[2]);if(ox2>0&&oz2>0)sc+=60+ox2*oz2}
   sc+=Math.abs(h-def)*0.5;if(sc<bd){bd=sc;best=h;bx=hc}}
  HXOV=bx;
  HZOV=best}reset();const B=fn();HZOV=null;HXOV=0;
 {/* v187: żagle (z rejami i masztem) podniesione tak, by nie nachodziły na kadłub i kasztele — bez ucinania */
  const fs=FURL.filter(f=>f.s0!=null).sort((a,b)=>a.s0-b.s0);fs.forEach((f,i)=>{f.e=i+1<fs.length?fs[i+1].s0:SB.length});
  const need=f=>{let n=0;for(let i=f.s0;i<f.e;i++){const b=SB[i],zc=b[2]+b[5]/2,xc=b[0]+b[3]/2;if(zc<=-L||zc>=L)continue;const q=HUL.at(zc);let ymin=-1e9;if(Math.abs(xc)<q.w+3)ymin=q.t0+3.5;for(const c of CST)if(zc>c.z0-2&&zc<c.z1+2&&Math.abs(xc)<c.xh+3)ymin=Math.max(ymin,c.top+5);n=Math.max(n,ymin-b[1])}return n};
  const mOf=f=>{const fz=f.z!=null?f.z:(f.z0+f.z1)/2;let best=null,bd=1e9;for(const m of MASTS){const d=Math.abs(m.z-fz)+Math.abs(m.x-(f.x||0));if(d<bd){bd=d;best=m}}return best};
  const lifts=new Map();for(const f of fs){const n=Math.ceil(need(f)*2)/2;if(n>0){const m=mOf(f);lifts.set(m,Math.max(lifts.get(m)||0,n))}}
  const yardIx=new Set();for(const f of fs)for(let i=f.bb0;i<f.bb1;i++)yardIx.add(i);const moved=new Set();
  for(const [m,lf] of lifts){if(!m)continue;const top0=m.y+m.h*0.5;
    for(let i=m.b0;i<m.b1&&i<B.length;i++){B[i][1]+=lf;moved.add(i)}
    for(let i=0;i<B.length;i++){if(moved.has(i)||yardIx.has(i))continue;const b=B[i],cx=b[0]+b[3]/2,cz=b[2]+b[5]/2;if(b[1]>=top0&&Math.abs(cx-m.x)<4.5&&cz>m.z-32&&cz<m.z+8&&Math.abs(cz-m.z)<=Math.min(...MASTS.map(o=>Math.abs(cz-o.z)))+0.01){b[1]+=lf;moved.add(i)}}
    for(const f of fs)if(mOf(f)===m){for(let i=f.s0;i<f.e;i++)SB[i][1]+=lf;for(let i=f.bb0;i<f.bb1;i++)if(!moved.has(i)){B[i][1]+=lf;moved.add(i)}if(f.y1!=null)f.y1+=lf;if(f.y0!=null)f.y0+=lf}
    B.push([m.x-m.th/2,m.y,m.z-m.th/2,m.th,lf+.1,m.th,WOOD]);m.h+=lf}}
 for(const m of MASTS){if(m.y>LOW.dk+20)continue;const yb=LOW.lf-.5;if(m.y>yb){B.push([m.x-m.th/2,yb,m.z-m.th/2,m.th,m.y-yb+.2,m.th,WOOD]);m.h+=m.y-yb;m.y=yb}COL.push([m.x-m.th/2-.3,LOW.lf,m.z-m.th/2-.3,m.th+.6,LOW.dk+30,m.th+.6])}
 shipDeco(B,out.length);dk=LOW.dk+DY;wk=wk.slice();
 /* v184: schody na kasztele (z pokładu głównego, przy burcie) */const STR=[];for(const c of CST){const rise=c.top-LOW.dk;if(rise<1)continue;const n=Math.ceil(rise/1.25),run=1.5,len=n*run,x0=c.side>0?c.xh-5.2:-c.xh,zs=c.stern?c.z1:c.z0,dir=c.stern?1:-1;
  for(let k=0;k<n;k++){const zz=c.stern?zs+k*run:zs-(k+1)*run,ty=LOW.dk+rise*(n-k)/n;B.push([x0+.6,ty-.55,zz,4,.55,run,k%2?'#8a6440':'#7a5636'])}
  {const zT=c.stern?zs:zs,zB=c.stern?zs+len:zs-len,xi=c.side>0?x0:x0+5.2;for(const xs of [x0,x0+4.6])line3(B,[xs+.3,c.top-.5,zT],[xs+.3,LOW.dk-.4,zB],1.2,'#4a3220');
   const xr=c.side>0?x0+.1:x0+4.7;for(let k=0;k<=n;k+=2){const t=k/n,yy=c.top-(rise)*t,zz=zT+(zB-zT)*t;B.push([xr,yy,zz-.3,.6,2.4,.6,'#5a3e26'])}line3(B,[xr+.3,c.top+2.4,zT],[xr+.3,LOW.dk+2.4,zB],.9,'#6a4a2c')}
  STR.push({x0,x1:x0+5.2,za:c.stern?zs:zs-len,zb:c.stern?zs+len:zs,top:c.top,bot:LOW.dk,dir})}const sh=q=>{const r=q.slice();r[1]+=DY;return r};
 const Bs=B.map(sh),Ss=SB.map(sh).map(q=>{q[6]+='~';return q}),fu=FURL.map(f=>({...f,y1:f.y1!==undefined?f.y1+DY:undefined,y0:f.y0!==undefined?f.y0+DY:undefined}));
 const dd=q=>({...q});/* v191: maszty okrągłe — kwadratowe słupy masztu zamieniane na walce */const CY=[];{const rm=new Set();for(const m of MASTS)for(let i=0;i<B.length;i++){const b=B[i];if(rm.has(i))continue;if(Math.abs(b[3]-b[5])>0.01||b[3]>m.th+1.05||b[3]<0.5)continue;if(Math.abs(b[0]+b[3]/2-m.x)>0.06||Math.abs(b[2]+b[5]/2-m.z)>0.06)continue;CY.push([m.x,b[1]+DY,m.z,b[3]/2,b[4],b[6]]);rm.add(i)}if(rm.size){const keep=B.filter((_,i)=>!rm.has(i));B.length=0;B.push(...keep)}}
 const Bs2=B.map(sh);Bs.length=0;Bs.push(...Bs2);
 const GLC=new Set(['#f0c860','#f0d890','#e0c070']),GL=[],B2=[],FG=[];for(const b of Bs){if(b[7]==='F')FG.push(b);else if(GLC.has(b[6])&&b[3]<4&&b[4]<4&&b[5]<4)GL.push(b);else B2.push(b)}
 out.push({fg:FG,cy:CY,gl:GL,lamps:GL.filter(b=>b[3]<2.6&&b[4]<2.6).map(b=>[b[0]+b[3]/2,b[1]+b[4]/2,b[2]+b[5]/2]),col:COL.map(c=>[c[0],c[1]+DY,c[2],c[3],c[4],c[5]]),topz:Array.from({length:2*L+1},(_,i)=>HUL.at(i-L).t0+DY),work:WORK.map(w=>({...w,y:w.y+DY})),rp:RP.map(([a,b,t,c])=>[[a[0],a[1]+DY,a[2]],[b[0],b[1]+DY,b[2]],t,c]),B:B2,SB:Ss,furl:fu,deckY:dk,len:L,bowz:L+6,bw:wm,crew:cp.map(([x,z])=>[x,z,dk]),walk:wk,
  cst:CST.map(c=>({...c,top:c.top+DY})),str:STR.map(q=>({...q,top:q.top+DY,bot:q.bot+DY})),low:{...LOW,lf:LOW.lf+DY,wl:LOW.wl+DY,dk:LOW.dk+DY},mask:MASK.map(sh),masts:FURL.map(f=>[f.x||0,f.z!==undefined?f.z:((f.z0+f.z1)/2)])})}
return out}

/* ---------- rodzaje statków w świecie ---------- */
const SHIPT=[
 {v:0,crew:'marynarz',n:'Knarr kupiecki'},{v:1,crew:'marynarz',n:'Statek handlowy'},{v:2,crew:'marynarz',n:'Kogga hanzeatycka'},
 {v:3,crew:'korsarz',n:'Karawela korsarzy',sail:['#a8302a','#e8dcc0']},{v:4,crew:'pirat',n:'Feluka piratów',sail:['#2a2626','#3a3030']},
 {v:5,crew:'pirat',n:'Hulk piracki',sail:['#262222','#3a2e2e']},{v:2,crew:'pirat',n:'Kogga piracka',sail:['#2a2626','#4a1e1e']},{v:5,crew:'marynarz',n:'Hulk handlowy'}];
const SHSC=9.6,SHU=SHSC/16;/* 1 woksel statku = SHU m (statki 3× większe) */
let SHIPV=null;
/* v188: drewno i płótno statku — proceduralna tekstura w układzie lokalnym statku (deski, łączenia, słoje), cienie */
/* v208: latarnie statku liczone w shaderze kadłuba, każda tylko w swoim przedziale (ładownia / pokład / kajuta) — światło nie przenika przez pokłady */
const SHLU={uLP:{value:Array.from({length:8},()=>new THREE.Vector3())},uLR:{value:Array.from({length:8},()=>new THREE.Vector4())},uLI:{value:new Array(8).fill(0)},uLE:{value:new Array(8).fill(0)},uCab:{value:[new THREE.Vector3(),new THREE.Vector3()]},uDk:{value:0},uLD:{value:40},uLC:{value:new THREE.Color(0xffc070)}};
const SHL_FRAG='\n{for(int i=0;i<8;i++){if(uLI[i]<=0.0)continue;vec4 r=uLR[i];if(vSP.y<r.x||vSP.y>r.y||vSP.z<r.z||vSP.z>r.w)continue;if(uLE[i]>0.5){bool inC=false;for(int c=0;c<2;c++){vec3 cb=uCab[c];if(cb.z>0.0&&vSP.z>cb.x+0.6&&vSP.z<cb.y-0.6&&vSP.y<cb.z-0.5&&vSP.y>uDk-0.5)inC=true;}if(inC)continue;}vec3 L=uLP[i]-vSP;float d=length(L);float at=clamp(1.0-d/uLD,0.0,1.0);if(at<=0.0)continue;float nl=max(dot(normalize(vSN),L/max(d,0.001)),0.0);reflectedLight.directDiffuse+=diffuseColor.rgb*uLC*(uLI[i]*at*nl);}}\n';
function shipTexMat(cloth,lamps){/* v207: Phong (światło liczone na piksel) */const m=new THREE.MeshPhongMaterial({vertexColors:true,shininess:3,specular:0x0a0806});m.onBeforeCompile=sh=>{sh.uniforms.uShW={value:WATER};
  if(!cloth){Object.assign(sh.uniforms,lamps?SHLU:{});const lfb=THREE.ShaderChunk.lights_fragment_begin.replace('#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )','#if 0');sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_begin>',lfb);if(lamps)sh.fragmentShader='uniform vec3 uLP[8];uniform vec4 uLR[8];uniform float uLI[8];uniform float uLE[8];uniform vec3 uCab[2];uniform float uDk;uniform float uLD;uniform vec3 uLC;\n'+sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>'+SHL_FRAG)}sh.vertexShader='varying vec3 vSP;varying vec3 vSN;varying float vWY;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSP=position*16.0;vSN=normal;vWY=(modelMatrix*vec4(transformed,1.0)).y;');
  sh.fragmentShader='varying vec3 vSP;varying vec3 vSN;varying float vWY;uniform float uShW;\nfloat shH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{'+(cloth?
   'vec3 p=vSP;vec3 an=abs(vSN);float u=an.x>an.z?p.z:p.x;float w=0.96+0.04*sin(u*22.0)*sin(p.y*22.0)+0.02*sin(p.y*3.0+u*0.7);float pf=abs(fract(u/3.0)-0.5)*2.0;float seam=1.0-0.14*smoothstep(0.9,0.98,pf);float rf=abs(fract(p.y/3.0)-0.5)*2.0;seam*=1.0-0.08*smoothstep(0.92,0.99,rf);diffuseColor.rgb*=w*seam;':
   'vec3 p=vSP;vec3 an=abs(vSN);float mx=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));float wood=step(0.22,(mx-mn)/max(mx,0.001))*step(diffuseColor.b+0.02,diffuseColor.r);float m=1.0;'+
   'float u,v;if(an.y>0.5){u=p.z;v=p.x;}else{u=an.x>an.z?p.z:p.x;v=p.y;}'+
   'float row=floor(v*2.0+0.5);float fv=fract(v*2.0+0.5);float seam=mix(0.74,1.0,smoothstep(0.0,0.09,fv)*smoothstep(1.0,0.93,fv));'+
   'float seg=floor(u/11.0+shH(vec2(row,3.0)));float fu=fract(u/11.0+shH(vec2(row,3.0)));float jn=mix(0.7,1.0,smoothstep(0.0,0.008,fu)*smoothstep(1.0,0.992,fu));'+
   'float tone=0.9+0.2*shH(vec2(row,seg));float gr=sin(u*0.85+row*7.3+sin(u*0.21+row*1.7)*3.0+fv*2.0);float fine=sin(u*9.0+fv*25.0+row*3.1);'+
   'float knot=smoothstep(0.35,0.0,length(vec2(fract(u/7.0+shH(vec2(row,9.0)))-0.5,(fv-0.5)*0.5)))*step(0.7,shH(vec2(row,seg+5.0)));'+
   'm=seam*jn*tone*(0.94+0.06*gr)*(0.97+0.03*fine)*(1.0-0.15*knot);'+
   'diffuseColor.rgb*=mix(0.97+0.03*sin(p.x*7.0+p.y*5.0+p.z*3.0),m,wood);'+
   /* v194: zużycie kadłuba — mokry pas, glony pod wodą, osad soli, zacieki */'float sd=wood*step(an.y,0.5);float wet=smoothstep(uShW+1.5,uShW+0.15,vWY),alg=smoothstep(uShW-0.1,uShW-1.4,vWY),salt=smoothstep(uShW+1.3,uShW+1.6,vWY)*smoothstep(uShW+2.2,uShW+1.7,vWY);float nz2=shH(floor(vec2(u*0.9,v*0.25)));float strk=smoothstep(0.55,1.0,shH(vec2(floor(u*1.3),11.0)))*smoothstep(uShW+6.0,uShW+1.0,vWY);'+
   'diffuseColor.rgb*=1.0-sd*(0.36*wet+0.08*strk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.13,0.2,0.09)*(0.7+0.5*nz2),sd*alg*0.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72,0.7,0.62),sd*salt*0.18*(0.5+nz2));')+'}')};m.customProgramCacheKey=()=>'shipmat'+(cloth?1:0)+(lamps?'L':'');return m}
const SHIPMAT=shipTexMat(false),SHIPSAILMAT=shipTexMat(true),SHIPMATL=shipTexMat(false,true);
const SHMASKMAT=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:true,transparent:true});
/* v185: liny jako cienkie, obrócone prostopadłościany (zamiast schodków z kostek) */
const SHROPEMAT=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
function ropeGeo(L){const P=[],N=[],C=[],c=new THREE.Color();const cr=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],nz=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]};
  for(const [A,Bv,t,col] of L){let D=[Bv[0]-A[0],Bv[1]-A[1],Bv[2]-A[2]];if(Math.hypot(D[0],D[1],D[2])<1e-3)continue;D=nz(D);const U=nz(cr(D,Math.abs(D[1])>0.9?[1,0,0]:[0,1,0])),W=nz(cr(D,U));c.set(col);const h=t/2;
    const corner=(p,su,sw)=>[p[0]+(U[0]*su+W[0]*sw)*h,p[1]+(U[1]*su+W[1]*sw)*h,p[2]+(U[2]*su+W[2]*sw)*h];
    for(const [su0,sw0,su1,sw1,nx,ny] of [[1,-1,1,1,1,0],[1,1,-1,1,0,1],[-1,1,-1,-1,-1,0],[-1,-1,1,-1,0,-1]]){const a0=corner(A,su0,sw0),a1=corner(A,su1,sw1),b0=corner(Bv,su0,sw0),b1=corner(Bv,su1,sw1);const n=[U[0]*nx+W[0]*ny,U[1]*nx+W[1]*ny,U[2]*nx+W[2]*ny];
      for(const q of [a0,b0,b1,a0,b1,a1]){P.push(q[0]/16,q[1]/16,q[2]/16);N.push(n[0],n[1],n[2]);C.push(c.r,c.g,c.b)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g}
function cylGeo(L){const P=[],N=[],C=[],c=new THREE.Color();for(const [x,y,z,r,h,col] of L){const g=new THREE.CylinderGeometry(r*0.94,r,h,12,1).toNonIndexed();g.translate(x,y+h/2,z);const pa=g.attributes.position.array,na=g.attributes.normal.array;c.set(String(col).replace('~',''));for(let i=0;i<pa.length;i+=3){P.push(pa[i],pa[i+1],pa[i+2]);N.push(na[i],na[i+1],na[i+2]);C.push(c.r,c.g,c.b)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P.map(v=>v/16),3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g}
function shipModels(){if(SHIPV)return SHIPV;const V0=shipVariants0();SHIPV=V0.map(v=>({...v,hull:voxGeo(v.B,0.05),flags:v.fg&&v.fg.length?shipFlagGeo(v.fg):null,glow:v.gl&&v.gl.length?voxGeo(v.gl,0):null,cyl:v.cy&&v.cy.length?cylGeo(v.cy):null,ropes:v.rp&&v.rp.length?ropeGeo(v.rp):null,maskG:v.mask.length?voxGeo(v.mask,0):null,sails:new Map()}));return SHIPV}
function shipSailGeo(V,ti){const T=SHIPT[ti],k=T.sail?T.sail.join():'std';if(V.sails.has(k))return V.sails.get(k);let L=V.SB;if(T.sail){let i=0;L=V.SB.map(b=>{const c=b.slice();const lum=parseInt((b[6]||'#888888').slice(1,3),16);c[6]=(lum>150?T.sail[(i++>>3)%2]:darker(T.sail[0],0.85))+'~';return c})}
  const g=voxGeo(L,0.03);/* v184: zapamiętaj pozycje wierzchołków do falowania żagli */const P=g.attributes.position.array;g.userData.p0=P.slice();let y0=1e9,y1=-1e9;for(let i=1;i<P.length;i+=3){if(P[i]<y0)y0=P[i];if(P[i]>y1)y1=P[i]}g.userData.yr=[y0,y1];V.sails.set(k,g);return g}
const SHIPS=new Map();let SHIPN=1,SHIPT_=0,SHIPNT=0;
function shipMesh(sh){const V=shipModels()[SHIPT[sh.t].v],g=new THREE.Group();g.rotation.order='YXZ';const hull=new THREE.Mesh(V.hull,SHIPMAT);hull.castShadow=true;hull.receiveShadow=true;g.userData.hullMs=[hull];
  const sg=shipSailClone(shipSailGeo(V,sh.t),V),sail=new THREE.Mesh(sg,SHIPSAILMAT);sail.castShadow=true;sail.receiveShadow=true;g.add(hull);g.add(sail);if(V.glow){const gm=new THREE.Mesh(V.glow,GLOWMAT);g.add(gm)}if(V.cyl){const cm=new THREE.Mesh(V.cyl,SHIPMAT);g.userData.hullMs.push(cm);cm.castShadow=true;cm.receiveShadow=true;g.add(cm)}let rp=null,gm2=null,fl=null;if(V.ropes){rp=new THREE.Mesh(V.ropes,SHROPEMAT);rp.castShadow=true;rp.receiveShadow=true;g.add(rp)}if(V.flags){fl=new THREE.Mesh(V.flags,SHIPSAILMAT);fl.castShadow=true;g.add(fl)}
  if(V.maskG){/* v184: maska — woda nie widać we wnętrzu kadłuba */const mk=new THREE.Mesh(V.maskG,SHMASKMAT);mk.renderOrder=-5;mk.userData.mask=1;g.add(mk)}
  g.scale.setScalar(SHSC);
  const tag=nameTag(SHIPT[sh.t].n,SHIPT[sh.t].crew==='marynarz'?'#d2c29e':'#ff8a7a');tag.position.set(0,(V.deckY+70)/16,0);tag.scale.multiplyScalar(1/SHSC);tag.visible=false;g.add(tag);
  g.userData={sail:sg,tag,rope:rp,flag:fl,hullMs:g.userData.hullMs};try{shipExtrasMesh(sh,V,g)}catch(err){console.warn('statki+',err)}scene.add(g);return g}
const shV=sh=>shipModels()[SHIPT[sh.t].v];
function shipDeckY(sh){return sh.y+shV(sh).deckY*SHU+0.03}
function shipLocal(sh,x,z){const dx=x-sh.x,dz=z-sh.z,c=Math.cos(sh.ry),s=Math.sin(sh.ry);return [(dx*c-dz*s)/SHU,(dx*s+dz*c)/SHU]}
function shipWorld(sh,lx,lz){const c=Math.cos(sh.ry),s=Math.sin(sh.ry),X=lx*SHU,Z=lz*SHU;return [sh.x+X*c+Z*s,sh.z-X*s+Z*c]}
function shipHW(V,lz){const u=(lz+V.len)/(2*V.len),wf=u<0.14?0.62+0.38*(u/0.14):u<0.55?1:0.2+0.8*Math.pow(Math.max(0,(1-u)/0.45),0.75);return V.bw*wf}
function shipOnDeck(sh,x,z,m){const V=shV(sh),[lx,lz]=shipLocal(sh,x,z);m=m??0;return Math.abs(lx)<shipHW(V,lz)-1.2+m&&lz>-V.len+3-m&&lz<V.len-4+m}
/* v184: poziomy statku (lokalnie, w wokselach): dolny pokład, luk ze schodami, pokład główny, schody i kasztele */
const shipTop=(V,lz)=>V.topz?V.topz[Math.max(0,Math.min(V.topz.length-1,Math.round(lz+V.len)))]:V.low.dk+2.4;
function shipSupports(V,lx,lz){const out=[],L=V.low,hw=shipHW(V,lz);if(lz<-V.len+3||lz>V.len-4||Math.abs(lx)>hw-0.2)return out;
  /* v188: można wejść na burtę (nadburcie) od środka */if(Math.abs(lx)>hw-2.8){out.push(shipTop(V,lz));if(Math.abs(lx)>hw-1.2)return out}
  if(V.col)for(const c of V.col)if(lx>c[0]&&lx<c[0]+c[3]&&lz>c[2]&&lz<c[2]+c[5]&&c[4]<12)out.push(c[1]+c[4]);
  for(const c of V.cst)if(Math.abs(lx)<c.xh&&lz>c.z0&&lz<c.z1)out.push(c.top);
  for(const q of V.str)if(lx>q.x0-0.3&&lx<q.x1+0.3&&lz>=q.za&&lz<=q.zb){const t=q.dir>0?(lz-q.za)/(q.zb-q.za):(q.zb-lz)/(q.zb-q.za);out.push(q.top-t*(q.top-q.bot))}
  const inHatch=Math.abs(lx-(L.hxc||0))<L.hx&&lz>=L.hz0&&lz<L.hz1;if(!inHatch)out.push(L.dk);
  if(Math.abs(lx-(L.hxc||0))<2.7&&lz>=L.hz0&&lz<=L.hz1){out.push(L.lf+(lz-L.hz0)/(L.hz1-L.hz0)*(L.dk-L.lf))}
  if(lz>=L.lz0&&lz<L.lz1&&Math.abs(lx)<hw*.82-2.2)out.push(L.lf);return out}
function shipGroundL(V,lx,lz,yl,up){let b=null;for(const g of shipSupports(V,lx,lz))if(g<=yl+(up??2.2)&&(b===null||g>b))b=g;return b}
function shipNear(x,z){let r=null;for(const sh of SHIPS.values()){if(!sh.g||Math.abs(sh.x-x)>110||Math.abs(sh.z-z)>110)continue;r=r||[];r.push(sh)}return r}
const _structGroundS=structGround;
structGround=function(x,z,y){let b=_structGroundS(x,z,y);const N=SHIPS.size&&shipNear(x,z);if(N)for(const sh of N){const V=shV(sh),[lx,lz]=shipLocal(sh,x,z);const g=shipGroundL(V,lx,lz,(y-sh.y)/SHU);if(g===null)continue;const t=sh.y+g*SHU+0.03;if(b===null||t>b)b=t}return b};
const _solidAtS=solidAt;
solidAt=function(x,y,z){const N=SHIPS.size&&!CLIMB&&shipNear(x,z);if(N)for(const sh of N){const V=shV(sh),[lx,lz]=shipLocal(sh,x,z),yl=(y-sh.y)/SHU,hw=shipHW(V,lz);if(lz<-V.len||lz>V.len||Math.abs(lx)>hw+0.5)continue;
  if(Math.abs(lx)>hw-1.4&&yl>V.low.wl-8&&yl<shipTop(V,lz)-0.05)return true;/* burty */if(V.col)for(const c of V.col)if(c[4]>=1.3&&lx>c[0]&&lx<c[0]+c[3]&&lz>c[2]&&lz<c[2]+c[5]&&yl>c[1]-0.05&&yl<c[1]+c[4]-0.05)return true;for(const g of shipSupports(V,lx,lz))if(yl<g-0.05&&yl>g-1.3)return true}return _solidAtS(x,y,z)};
const deepAt=(x,z)=>{const h=colAt(x,z);return h!==null&&h<WATER-4.5&&wlAt(x,z)<=WATER+0.01};
function deepArea(x,z,r){if(!deepAt(x,z))return false;for(let k=0;k<10;k++){const a=k/10*6.283;if(!deepAt(x+Math.cos(a)*r,z+Math.sin(a)*r))return false}return true}
/* ---------- host: pojawianie, żegluga, załogi ---------- */
function shipSpawnTick(){if(!isAuth()||SPC)return;const pl=playersList().filter(p=>!p.dead&&p.p.y<450);if(!pl.length)return;
  for(const sh of [...SHIPS.values()]){if(sh===DEVSH)continue;let md=1e9;for(const p of pl)md=Math.min(md,Math.hypot(p.p.x-sh.x,p.p.z-sh.z));if(md>(sh.own?1500:520))shipRemove(sh.id)}
  if(SHIPS.size>=3||performance.now()<(window.__shspn||0))return;const p=pl[Math.floor(Math.random()*pl.length)];let near=0;for(const sh of SHIPS.values())if(Math.hypot(sh.x-p.p.x,sh.z-p.p.z)<450)near++;if(near>=2)return;
  for(let k=0;k<14;k++){const a=Math.random()*6.283,d=230+Math.random()*140,x=p.p.x+Math.cos(a)*d,z=p.p.z+Math.sin(a)*d;if(!deepArea(x,z,58)||!deepArea(x,z,30))continue;let clash=false;for(const sh of SHIPS.values())if(Math.hypot(sh.x-x,sh.z-z)<420)clash=true;if(clash)continue;
    const sp=spawnPt(),dist=Math.hypot(x-sp[0],z-sp[2]),lvl=Math.max(2,1+Math.floor(dist/260)+(Math.random()<0.4?1:0));
    const roll=Math.random(),t=roll<0.5?[0,1,2,7][Math.floor(Math.random()*4)]:roll<0.68?3:[4,5,6][Math.floor(Math.random()*3)];
    shipAdd({id:'s'+(SHIPN++)+'_'+Math.floor(Math.random()*1e4),t,x,z,ry:Math.random()*6.283,spd:3.5+Math.random()*2.5,lvl,crew:[],kills:0});window.__shspn=performance.now()+(90+Math.random()*90)*1000;break}}
function shipAdd(o){const V=shipModels()[SHIPT[o.t].v];const sh={...o,y:WATER-V.low.wl*SHU,turn:0,vx:0,vz:0,dry:0};sh.g=shipMesh(sh);SHIPS.set(sh.id,sh);return sh}
function shipRemove(id){const sh=SHIPS.get(id);if(!sh)return;if(isAuth())for(const eid of sh.crew||[]){const e=enemies.get(eid);if(e&&e.st!==2)removeEnemy(eid,true)}scene.remove(sh.g);SHIPS.delete(id)}
function shipCrewSpawn(sh){const V=shV(sh),T=SHIPT[sh.t];sh.crew=[];const hostile=T.crew!=='marynarz';const pts=V.crew.slice(0,hostile?(sh.lvl>6?5:4):4).map(([x,z])=>({x,z,y:V.deckY,t:T.crew,el:false}));
  /* kapitan i pierwszy oficer na kasztelu rufowym (albo na rufie) */const cs=V.cst.find(c=>c.stern),cz=cs?(cs.z0+cs.z1)/2:-V.len+12,cy=cs?cs.top:V.deckY;
  pts.push({x:-2.5,z:cz-2,y:cy,t:hostile?'kapitan_p':'kapitan_m',el:hostile,off:1},{x:3,z:cz+3,y:cy,t:hostile?'oficer_p':'oficer_m',el:false,off:1});
  if(V.low)pts.push({x:-2,z:(V.low.lz0+V.low.hz0)/2,y:V.low.lf,t:T.crew,el:false});
  /* v194: łucznicy na kasztelach (statki pirackie i korsarskie) */if(hostile)for(const c of V.cst.slice(0,2)){const z=c.stern?c.z0+4:c.z1-4;pts.push({x:(c.stern?1:-1)*Math.max(0,c.xh-4),z,y:c.top,t:'lucznik_p',el:false,post:1})}
  for(const q of pts){const [x,z]=shipWorld(sh,q.x,q.z);const e=makeE(q.t,sh.lvl,q.el,x,sh.y+q.y*SHU+0.03,z,{ship:sh.id,slx:q.x,slz:q.z,sly:q.y,shx:q.x,shz:q.z,shy:q.y,off:q.off||0});if(q.post)e.post={x:q.x,z:q.z,y:q.y,a:'patrz'};sh.crew.push(e.id)}sh.crewOn=1}
function shipSail(sh,dt){if(shipSailX(sh,dt))return;sh.probe=(sh.probe||0)-dt;
  if(sh.probe<=0){sh.probe=0.5;const ok=a=>{for(const d of [70,120,180,240]){const x=sh.x+Math.sin(a)*d,z=sh.z+Math.cos(a)*d;if(!deepAt(x,z))return false;for(const o of SHIPS.values())if(o!==sh&&Math.hypot(o.x-x,o.z-z)<70)return false}return true};
    if(!ok(sh.ry)){let best=null;for(const da of [0.4,-0.4,0.8,-0.8,1.3,-1.3,2,-2,3.1]){if(ok(sh.ry+da)){best=da;break}}sh.tturn=best===null?0.09:Math.sign(best)*Math.min(0.08,0.03+Math.abs(best)*0.03);sh.slow=best===null?1:0}else{sh.tturn=(sh.tturn||0)*0.5;if(Math.random()<0.03)sh.tturn=(Math.random()-0.5)*0.04;sh.slow=0}}
  /* v191: awaryjnie — kadłub nie może wpłynąć na mieliznę ani pod brzeg (wtedy części statku wisiały nad graczem na lądzie) */if(sh.probe===0.5){const V=shV(sh),Lm=V.len*SHU,Wm=V.bw*SHU,c=Math.cos(sh.ry),s2=Math.sin(sh.ry),pt=(f,r)=>[sh.x+s2*f+c*r,sh.z+c*f-s2*r];let bad=0,side=0;
    for(const [f,r] of [[Lm+25,0],[Lm+10,Wm+6],[Lm+10,-Wm-6],[0,Wm+8],[0,-Wm-8],[-Lm,0]]){const [x,z]=pt(f,r);if(!deepAt(x,z)){bad++;side+=r>0?1:r<0?-1:0}}
    if(bad){sh.slow=1;sh.tturn=(side>0?-1:side<0?1:(sh.tturn>=0?1:-1))*0.12;if(bad>=3)sh.halt=1;else sh.halt=0}else sh.halt=0}
  /* v190: płynne skręcanie (bezwładność steru) */sh.turn=(sh.turn||0)+((sh.tturn||0)-(sh.turn||0))*Math.min(1,dt*(sh.slow?0.8:0.35));
  /* v188: statek płynie tylko, gdy kapitan stoi przy kole sterowym (lub załoga jeszcze się nie pojawiła) */let steer=1;if(sh.crewOn){steer=0;for(const id of sh.crew||[]){const e=enemies.get(id);if(e&&e.st!==2&&/^kapitan/.test(e.t)&&e.work==='ster'){steer=1;break}}}sh.helm=(sh.helm??1)+(steer-(sh.helm??1))*Math.min(1,dt*(steer?0.5:0.25));
  const v=sh.spd*(sh.halt?0:sh.slow?0.25:1)*(sh.board?0.15:1)*sh.helm;const tr=sh.turn*(0.3+0.7*sh.helm);sh.dry=tr*dt;sh.ry+=sh.dry;sh.vx=Math.sin(sh.ry)*v;sh.vz=Math.cos(sh.ry)*v;sh.x+=sh.vx*dt;sh.z+=sh.vz*dt}
/* v184: nawigacja załogi po statku — poziomy (dolny pokład, pokład główny, kasztele) połączone schodami; omijanie masztów i luku */
function shipLevel(V,y,lx,lz){const L=V.low;for(let i=0;i<V.cst.length;i++){const c=V.cst[i];if(Math.abs(y-c.top)<1.3&&Math.abs(lx)<c.xh+0.5&&lz>c.z0-0.5&&lz<c.z1+0.5)return 'C'+i}
  for(const q of V.str)if(lx>q.x0-0.8&&lx<q.x1+0.8&&lz>=q.za-1&&lz<=q.zb+1&&y>q.bot+0.8&&y<q.top-0.8)return 'S';
  if(Math.abs(y-L.lf)<1.2)return 'L';if(Math.abs(y-L.dk)<1.3)return 'D';return 'S'}
/* v188: omijanie otworu luku na pokładzie głównym (punkt pośredni z boku luku, po wolnej stronie) */
function shipHatchAvoid(V,lx,lz,ly,w){const L=V.low;if(Math.abs(ly-L.dk)>1.3)return w;const hc=L.hxc||0,hx=L.hx+0.8,z0=L.hz0-0.6,z1=L.hz1+0.6,[tx,tz]=w;
  const segHit=()=>{for(let k=1;k<=9;k++){const t=k/12,x=lx+(tx-lx)*t,z=lz+(tz-lz)*t;if(Math.abs(x-hc)<hx&&z>z0&&z<z1)return true}return false};if(!segHit())return w;
  const s0=lx>=hc?1:-1;for(const sg of [s0,-s0]){const px=hc+sg*(L.hx+2.4),onSt=(x,z)=>V.str.some(q=>x>q.x0-1.2&&x<q.x1+1.2&&z>q.za-1.5&&z<q.zb+1.5);const ze=tz<z0?z0-1.2:z1+1.2;let bad=onSt(px,lz)||onSt(px,ze);for(let k=0;k<=8&&!bad;k++){const zz=lz+(ze-lz)*k/8;if(shipPen(V,px,zz,ly)>0)bad=true}if(bad)continue;if(Math.abs(lx-px)>1.2&&(lz>z0-1&&lz<z1+1||Math.abs(lx-hc)<hx))return [px,Math.max(z0-1,Math.min(z1+1,lz))];return [px,tz<(z0+z1)/2?z0-1.2:z1+1.2]}
  return [hc+s0*(L.hx+2.4),tz<(z0+z1)/2?z0-1.2:z1+1.2]}
function shipWay(V,lx,lz,ly,tx,tz,ty){const w=shipWay0(V,lx,lz,ly,tx,tz,ty),L=V.low;if(Math.abs(lx-(L.hxc||0))<2.7&&lz>L.hz0-0.8&&lz<L.hz1+2.8&&Math.abs(w[0]-(L.hxc||0))<0.5&&(Math.abs(w[1]-(L.hz0+0.6))<0.5||Math.abs(w[1]-(L.hz1+1.5))<0.5))return w;return shipHatchAvoid(V,lx,lz,ly,w)}
function shipWay0(V,lx,lz,ly,tx,tz,ty){const a=shipLevel(V,ly,lx,lz),b=shipLevel(V,ty,tx,tz),L=V.low;if(a===b&&a!=='S')return [tx,tz];
  const sOf=i=>{const c=V.cst[i];let r=null,bd=1e9;if(c)for(const q of V.str){const d=Math.abs(q.top-c.top)+(Math.min(Math.abs(q.za-c.z1),Math.abs(q.zb-c.z0))<3?0:50);if(d<bd){bd=d;r=q}}return bd<2?r:null};
  const ends=q=>{const cx=(q.x0+q.x1)/2;return q.dir>0?{lo:[cx,q.zb+1.5],hi:[cx,q.za-2]}:{lo:[cx,q.za-1.5],hi:[cx,q.zb+2]}};
  const near=(p)=>Math.hypot(lx-p[0],lz-p[1])<2.6,hTop=[L.hxc||0,L.hz1+1.5],hBot=[L.hxc||0,L.hz0+0.6];
  const hc=L.hxc||0,inH=Math.abs(lx-hc)<2.7&&lz>=L.hz0-0.5&&lz<=L.hz1+2.6&&(ly<L.dk-0.3||Math.abs(lx-hc)<1.6&&lz>L.hz1+0.3),inQ=(q,up)=>lx>q.x0-1&&lx<q.x1+1&&lz>=q.za-1&&lz<=q.zb+1&&(up?ly>q.bot+0.3:ly<q.top-0.3);
  const climb=(e1,e2,z)=>(z||near(e1))?e2:e1;
  if(a==='S'){const onH=Math.abs(lx)<3&&lz>=L.hz0-1&&lz<=L.hz1+1;if(onH)return ty>ly?hTop:hBot;for(const q of V.str)if(lx>q.x0-0.8&&lx<q.x1+0.8&&lz>=q.za-1&&lz<=q.zb+1){const E=ends(q);return ty>ly?E.hi:E.lo}return [tx,tz]}
  if(a==='D'){if(b[0]==='C'){const q=sOf(+b.slice(1));if(!q)return [tx,tz];const E=ends(q);return climb(E.lo,E.hi,inQ(q,1))}if(b==='L')return climb(hTop,hBot,inH);return [tx,tz]}
  if(a[0]==='C'){const q=sOf(+a.slice(1));if(!q)return [tx,tz];const E=ends(q);return climb(E.hi,E.lo,inQ(q,0))}
  if(a==='L')return climb(hBot,hTop,inH);return [tx,tz]}
function shipPen(V,lx,lz,ly){let p=0;if(V.col)for(const c of V.col){if(c[4]<1.3||!(ly+0.5>c[1]&&ly+0.5<c[1]+c[4]))continue;const dx=Math.min(lx-(c[0]-0.9),c[0]+c[3]+0.9-lx),dz=Math.min(lz-(c[2]-0.9),c[2]+c[5]+0.9-lz);if(dx>0&&dz>0)p=Math.max(p,Math.min(dx,dz))}return p}
/* v188: nawigacja załogi po siatce (2×2 woksele) z poziomami (dolny pokład, pokład, kasztele) połączonymi lukiem i schodami — Dijkstra; omija ładunek, maszty, otwór luku */
function shipNav(V){if(V.nav)return V.nav;const L=V.low,C=2,x0=-Math.ceil(V.bw),nx=Math.ceil(2*V.bw/C)+1,z0=-V.len,nz=Math.ceil(2*V.len/C)+1,levs=[L.lf,L.dk,...V.cst.map(c=>c.top)],NN=nx*nz,W=new Uint8Array(levs.length*NN);
  for(let li=0;li<levs.length;li++)for(let ix=0;ix<nx;ix++)for(let iz=0;iz<nz;iz++){const x=x0+ix*C,z=z0+iz*C,y=levs[li];if(Math.abs(x)>shipHW(V,z)-3.2)continue;const g=shipGroundL(V,x,z,y+0.3,0.6);if(g===null||Math.abs(g-y)>0.3)continue;if(shipPen(V,x,z,y)>0)continue;if(Math.abs(y-L.dk)<1.5&&V.masts.some(([mx,mz])=>Math.hypot(x-mx,z-mz)<3.2))continue;
    let ok=true;for(const [dx,dz] of [[0.8,0],[-0.8,0],[0,0.8],[0,-0.8]]){const g2=shipGroundL(V,x+dx,z+dz,y+0.3,0.6);if(g2===null||Math.abs(g2-y)>0.3){ok=false;break}}if(ok)W[li*NN+ix*nz+iz]=1}
  const hc=L.hxc||0,links=[{a:0,ax:hc,az:L.hz0-1.6,b:1,bx:hc,bz:L.hz1+1.8}];
  V.cst.forEach((c,i)=>{let q=null,bd=1e9;for(const s2 of V.str){const d=Math.abs(s2.top-c.top)+(Math.min(Math.abs(s2.za-c.z1),Math.abs(s2.zb-c.z0))<3?0:50);if(d<bd){bd=d;q=s2}}if(!q||bd>2)return;const cx=(q.x0+q.x1)/2;links.push(q.dir>0?{a:1,ax:cx,az:q.zb+1.5,b:2+i,bx:cx,bz:q.za-2}:{a:1,ax:cx,az:q.za-1.5,b:2+i,bx:cx,bz:q.zb+2})});
  const cell=(li,x,z)=>{const ix=Math.round((x-x0)/C),iz=Math.round((z-z0)/C);let best=-1,bd=1e9;for(let r=0;r<=4&&best<0;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const jx=ix+a,jz=iz+b;if(jx<0||jz<0||jx>=nx||jz>=nz)continue;const n=li*NN+jx*nz+jz;if(!W[n])continue;const d=a*a+b*b;if(d<bd){bd=d;best=n}}return best};
  for(const k of links){k.na=cell(k.a,k.ax,k.az);k.nb=cell(k.b,k.bx,k.bz)}
  V.nav={C,x0,z0,nx,nz,NN,levs,W,links,cell};return V.nav}
function shipNavLevel(V,y,x,z){const N=shipNav(V);let best=-1,bd=1e9;for(let li=0;li<N.levs.length;li++){const d=Math.abs(y-N.levs[li]);if(d<0.75&&d<bd&&N.cell(li,x,z)>=0){bd=d;best=li}}return best}
function shipNavPath(V,s,t){const N=shipNav(V),T=N.W.length,dist=new Float64Array(T).fill(1e9),prev=new Int32Array(T).fill(-1),H=[];const push=(n,d)=>{H.push([d,n]);let i=H.length-1;while(i>0){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},pop=()=>{const top=H[0],last=H.pop();if(H.length){H[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<H.length&&H[l][0]<H[m][0])m=l;if(r<H.length&&H[r][0]<H[m][0])m=r;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return top};
  dist[s]=0;push(s,0);const lk=new Map();for(const k of N.links){if(k.na<0||k.nb<0)continue;const c=Math.hypot(k.ax-k.bx,k.az-k.bz)/N.C+2;(lk.get(k.na)||lk.set(k.na,[]).get(k.na)).push([k.nb,c]);(lk.get(k.nb)||lk.set(k.nb,[]).get(k.nb)).push([k.na,c])}
  while(H.length){const [d,n]=pop();if(d>dist[n])continue;if(n===t)break;const li=Math.floor(n/N.NN),r=n%N.NN,ix=Math.floor(r/N.nz),iz=r%N.nz;
    for(const [a,b,c] of [[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.42],[1,-1,1.42],[-1,1,1.42],[-1,-1,1.42]]){const jx=ix+a,jz=iz+b;if(jx<0||jz<0||jx>=N.nx||jz>=N.nz)continue;const m=li*N.NN+jx*N.nz+jz;if(!N.W[m])continue;if(a&&b&&(!N.W[li*N.NN+(ix+a)*N.nz+iz]||!N.W[li*N.NN+ix*N.nz+iz+b]))continue;if(d+c<dist[m]){dist[m]=d+c;prev[m]=n;push(m,d+c)}}
    const L2=lk.get(n);if(L2)for(const [m,c] of L2)if(d+c<dist[m]){dist[m]=d+c;prev[m]=n;push(m,d+c)}}
  if(dist[t]>=1e9)return null;const out=[];for(let n=t;n>=0;n=prev[n]){out.push(n);if(n===s)break}return out.reverse()}
function shipNavPt(V,n){const N=shipNav(V),li=Math.floor(n/N.NN),r=n%N.NN;return [N.x0+Math.floor(r/N.nz)*N.C,N.z0+(r%N.nz)*N.C,N.levs[li],li]}
/* v192: utrzymanie punktu drogi (bez migotania między dwoma węzłami na granicy komórek) */
function shipNavWay(e,V,tx,tz,ty){const w=shipNavWay0(e,V,tx,tz,ty),now=performance.now(),k=e._wp;
  if(k&&now-k.t<700&&Math.hypot(k.x-e.slx,k.z-e.slz)>0.9&&Math.abs(k.y-e.sly)<0.6&&Math.hypot(k.tx-tx,k.tz-tz)<1.5&&(w[0]!==k.x||w[1]!==k.z)){e.navClimb=k.c;return [k.x,k.z]}
  if(!k||w[0]!==k.x||w[1]!==k.z||now-k.t>=700)e._wp={x:w[0],z:w[1],y:e.sly,t:now,tx,tz,c:e.navClimb};return w}
function shipNavWay0(e,V,tx,tz,ty){const N=shipNav(V);const now=performance.now();
  if(e.navLink){const k=e.navLink,sx=k[0],sz=k[1],ex=k[2],ez=k[3],dx=ex-sx,dz=ez-sz,ll=dx*dx+dz*dz||1,tt=((e.slx-sx)*dx+(e.slz-sz)*dz)/ll,pp=Math.abs((e.slx-sx)*dz-(e.slz-sz)*dx)/Math.sqrt(ll);if(tt>-0.35&&tt<0.97&&pp<2.8&&now-k[4]<9000&&Math.hypot(e.slx-ex,e.slz-ez)>1.5){e.navClimb=1;return [ex,ez]}e.navLink=null}let ls=shipNavLevel(V,e.sly,e.slx,e.slz);
  if(ls>=0&&Math.abs(e.sly-N.levs[ls])>0.12){for(const k of N.links){const dx=k.bx-k.ax,dz=k.bz-k.az,ll=dx*dx+dz*dz||1,tt=((e.slx-k.ax)*dx+(e.slz-k.az)*dz)/ll,pp=Math.abs((e.slx-k.ax)*dz-(e.slz-k.az)*dx)/Math.sqrt(ll);if(tt>-0.1&&tt<1.1&&pp<2.4){ls=-1;break}}}
  if(ls<0){/* na schodach/rampie: idź do bliższego końca w stronę celu */for(const k of N.links){const onA=Math.hypot(e.slx-k.ax,e.slz-k.az),onB=Math.hypot(e.slx-k.bx,e.slz-k.bz),len=Math.hypot(k.ax-k.bx,k.az-k.bz);if(onA+onB<len+3){e.navClimb=1;const up=ty>e.sly;return up===(N.levs[k.b]>N.levs[k.a])?[k.bx,k.bz]:[k.ax,k.az]}}e.navClimb=1;return [tx,tz]}
  const lt=shipNavLevel(V,ty,tx,tz);if(lt<0){e.navClimb=0;return [tx,tz]}
  const s=N.cell(ls,e.slx,e.slz),t=N.cell(lt,tx,tz);if(s<0||t<0){e.navClimb=0;return [tx,tz]}
  if(s===t){e.navClimb=0;return [tx,tz]}
  if(!e.nav||e.nav.t!==t||now-e.nav.at>1500||e.nav.s0!==s&&!e.nav.p.includes(s)){const p=shipNavPath(V,s,t);e.nav={t,at:now,s0:s,p:p||[]}}
  const P=e.nav.p;if(!P.length){e.navClimb=0;return [tx,tz]}let i=P.indexOf(s);if(i<0)i=0;
  /* pierwsze przejście (rampa/schody) na ścieżce: jeśli stoimy przy jego początku — wchodzimy */for(let q=0;q+1<P.length;q++){const lv=Math.floor(P[q]/N.NN),lv2=Math.floor(P[q+1]/N.NN);if(lv===lv2)continue;const k=N.links.find(k=>(k.na===P[q]&&k.nb===P[q+1])||(k.nb===P[q]&&k.na===P[q+1]));if(!k)break;const sa=k.na===P[q],sx=sa?k.ax:k.bx,sz=sa?k.az:k.bz,ex=sa?k.bx:k.ax,ez=sa?k.bz:k.az;if(Math.hypot(e.slx-sx,e.slz-sz)<2.2){e.navClimb=1;e.navLink=[sx,sz,ex,ez,now];return [ex,ez]}if(q<=P.indexOf(s)+1&&Math.hypot(e.slx-sx,e.slz-sz)<4){e.navClimb=0;return [sx,sz]}break}
  /* pomijaj punkty, do których mamy prostą drogę (wygładzanie), ale nie przez rampę */let j=i+1;while(j<P.length-1){const a=shipNavPt(V,P[j]),b=shipNavPt(V,P[j+1]);if(a[3]!==b[3]&&a[3]===ls&&Math.hypot(a[0]-e.slx,a[1]-e.slz)>=1.6)break;if(a[3]!==ls)break;if(Math.hypot(a[0]-e.slx,a[1]-e.slz)>=2.6)break;j++}
  if(j>=P.length){e.navClimb=0;return [tx,tz]}const a=shipNavPt(V,P[j]);if(a[3]!==ls){/* następny węzeł na innym poziomie — wejście na rampę/schody */const prevN=shipNavPt(V,P[j-1]||P[i]);for(const k of N.links){if((k.na===P[j-1]&&k.nb===P[j])||(k.nb===P[j-1]&&k.na===P[j])){e.navClimb=1;const startA=k.na===P[j-1];const sx=startA?k.ax:k.bx,sz=startA?k.az:k.bz,ex=startA?k.bx:k.ax,ez=startA?k.bz:k.az,dx=ex-sx,dz=ez-sz,ll=dx*dx+dz*dz||1,tt=((e.slx-sx)*dx+(e.slz-sz)*dz)/ll,pp=Math.abs((e.slx-sx)*dz-(e.slz-sz)*dx)/Math.sqrt(ll);if(!(tt>-0.15&&tt<1.1&&pp<2.2)&&Math.hypot(e.slx-sx,e.slz-sz)>1.3){e.navClimb=0;return [sx,sz]}e.navClimb=1;return [ex,ez]}}}
  e.navClimb=0;return [a[0],a[1]]}
function shipFree(V,lx,lz,ly,ox,oz){for(const [mx,mz] of V.masts)if(Math.abs(ly-V.low.dk)<1.5&&Math.hypot(lx-mx,lz-mz)<3.4&&(ox==null||Math.hypot(lx-mx,lz-mz)<Math.hypot(ox-mx,oz-mz)))return false;const pn=shipPen(V,lx,lz,ly);if(pn>0&&(ox==null||pn>shipPen(V,ox,oz,ly)-1e-3))return false;return true}
function crewAI(e,dt,pl){const sh=SHIPS.get(e.ship),d=EDEF[e.t];if(!sh){removeEnemy(e.id,true);return}
  const V=shV(sh),hostile=!!e.brd||(!e.own&&!sh.own&&(SHIPT[sh.t].crew!=='marynarz'||sh.prov||(e.aggro&&e.aggro.t>0)));if(e.aggro&&e.aggro.t>0&&!sh.prov){sh.prov=1;toast('Załoga statku „'+SHIPT[sh.t].n+'” chwyta za broń!','#ff8a7a')}
  if(e.aggro)e.aggro.t-=dt;if(e.sly==null)e.sly=V.deckY;if(e.jmp){crewJumpTick(e,sh,V,dt);return}if(e.brdX){crewCrossTick(e,dt);return}let tg=null,td=1e9,tl=null;
  if(hostile)for(const p of pl){if(p.stl)continue;const [px,pz]=shipLocal(sh,p.p.x,p.p.z),py=(p.p.y-sh.y)/SHU;if(Math.abs(px)>shipHW(V,pz)+6||Math.abs(pz)>V.len+6||py<V.low.lf-3||py>V.low.dk+30)continue;const dd=Math.hypot(p.p.x-e.p.x,p.p.z-e.p.z)+Math.abs(p.p.y-e.p.y)*0.7;if(dd<td&&dd<70){td=dd;tg=p;tl=[px,pz,py]}}
  /* oficerowie trzymają się kasztelu, dopóki gracz nie wejdzie blisko */if(e.off&&tg&&td>14){tg=null}
  let gx=e.shx,gz=e.shz;
  if(!tg&&hostile&&sh.held&&!e.brd&&crewBoard(e,sh,V,dt))tg=null;else if(e.brdGo){e.brdGo=0;if(e.job&&e.job.dur===99)e.job=null}
  if(crewMorale(e,sh,V,dt,tg,hostile))tg=null;
  if(tg){sh.eng=sh.eng||new Map();for(const [id,t] of sh.eng)if(!enemies.get(id)||enemies.get(id).st===2||performance.now()-t>1500)sh.eng.delete(id);
    let ne=0;for(const id of sh.eng.keys()){const o=enemies.get(id);if(o&&id!==e.id&&Math.hypot(o.p.x-tg.p.x,o.p.z-tg.p.z)<4.5&&Math.abs(o.p.y-tg.p.y)<2)ne++}if(!sh.eng.has(e.id)&&ne>=2&&td<9&&Math.abs(e.p.y-tg.p.y)<2){const a=(e.id*2.4)%6.283;gx=tl[0]+Math.cos(a)*5/SHU;gz=tl[1]+Math.sin(a)*5/SHU;tl=[gx,gz,tl[2]];tg=null}else{if(td<4.5)sh.eng.set(e.id,performance.now());[gx,gz]=shipNavWay(e,V,tl[0],tl[1],tl[2]);e.ry=Math.atan2(tg.p.x-e.p.x,tg.p.z-e.p.z)}}
  else if(d.ranged&&crewArcher(e,sh,V,dt,pl)){gx=e.slx;gz=e.slz;e.work=null}else{/* v186: praca na statku, gdy nikt nie atakuje — każdy marynarz wybiera wolne stanowisko (liny, szorowanie, kabestan, ładunek, ster, obserwacja, odpoczynek) */
    const W=V.work||[],cap=/^kapitan/.test(e.t);sh.jobs=sh.jobs||new Map();
    if(!e.job){let C=W.map((w,i)=>[w,i]).filter(([w,i])=>!sh.jobs.has(i)&&(cap?!!w.cap:!w.cap));if(e.off&&!cap)C=[];
      if(C.length&&Math.random()<0.85){const [w,i]=C[Math.floor(Math.random()*C.length)];e.job={i,w,t:0,age:0,dur:cap?60:7+Math.random()*10};sh.jobs.set(i,e.id)}
      else{let wx2,wz2;if(e.off){const c=V.cst.find(c=>c.stern);if(c){wx2=(Math.random()-0.5)*c.xh*1.4;wz2=c.z0+3+Math.random()*(c.z1-c.z0-6)}else{wx2=e.slx;wz2=e.slz}}else if(Math.abs(e.sly-V.low.lf)<1.2){wx2=(Math.random()-0.5)*6;wz2=V.low.lz0+3+Math.random()*(V.low.hz0-V.low.lz0-4)}else{wx2=(Math.random()-0.5)*(V.bw-6)*1.4;wz2=V.walk[0]+Math.random()*(V.walk[1]-V.walk[0])}
        e.job={i:-1,w:{x:wx2,z:wz2,y:e.sly,a:e.off?'patrz':null},t:0,age:0,dur:2+Math.random()*4}}}
    const j=e.job;j.age+=dt;const arr=Math.hypot(j.w.x-e.slx,j.w.z-e.slz)<1.5&&Math.abs(j.w.y-e.sly)<1.3;
    if(arr){gx=e.slx;gz=e.slz;j.t+=dt;e.work=j.w.a||null;if(j.w.fx!=null){const [fx,fz]=shipWorld(sh,j.w.fx,j.w.fz);e.ry=Math.atan2(fx-e.p.x,fz-e.p.z)}}else{e.work=null;[gx,gz]=shipNavWay(e,V,j.w.x,j.w.z,j.w.y)}
    if(j.t>j.dur||j.age>j.dur+40){if(j.i>=0&&sh.jobs.get(j.i)===e.id)sh.jobs.delete(j.i);e.job=null;e.work=null}}
  if(tg){e.work=null;if(e.job){if(e.job.i>=0&&sh.jobs&&sh.jobs.get(e.job.i)===e.id)sh.jobs.delete(e.job.i);e.job=null}}
  const dx=gx-e.slx,dz=gz-e.slz,l=Math.hypot(dx,dz),reach=tg&&gx===tl[0]&&gz===tl[1]&&Math.abs(tl[2]-e.sly)<2?(eReach(e)+0.2)/SHU:1.2;let mv=0;
  if(l>reach&&!(e.wind>0)){const sp=d.spd*(tg?0.85:0.35)/SHU*dt,base=Math.atan2(dx,dz);
    const tgY=tl?tl[2]:(e.job?e.job.w.y:e.sly),climbOK=!!e.navClimb,st=Math.min(sp,l),tryMv=(nx,nz)=>{const ov=Math.abs(nx)-(shipHW(V,nz)-2.7);if(ov>0&&ov>=Math.abs(e.slx)-(shipHW(V,e.slz)-2.7)-1e-3)return false;const g=shipGroundL(V,nx,nz,e.sly,1.6);if(g===null||g<e.sly-1.6||!shipFree(V,nx,nz,g,e.slx,e.slz))return false;if(!climbOK&&g>e.sly+0.35){const L0=V.low,inR=(x,z)=>(Math.abs(x-(L0.hxc||0))<2.9&&z>=L0.hz0-0.3&&z<=L0.hz1+0.3)||V.str.some(q=>x>q.x0-0.5&&x<q.x1+0.5&&z>=q.za-0.5&&z<=q.zb+0.5);if(inR(nx,nz))return false}e.slx=nx;e.slz=nz;e.sly=g;mv=1;return true};
    /* v188: najpierw kierunek wprost, potem ślizg wzdłuż przeszkody (osobno X/Z), potem obejście po zapamiętanej stronie */
    const ddx=Math.sin(base)*st,ddz=Math.cos(base)*st;if(!tryMv(e.slx+ddx,e.slz+ddz)){const ax=Math.abs(ddx)>Math.abs(ddz);if(!(ax?tryMv(e.slx+Math.sign(ddx)*st,e.slz):tryMv(e.slx,e.slz+Math.sign(ddz)*st))&&!(ax?tryMv(e.slx,e.slz+Math.sign(ddz||1)*st):tryMv(e.slx+Math.sign(ddx||1)*st,e.slz))){
      e.avd=e.avd||(Math.random()<0.5?1:-1);let ok=false;for(const da of [0.6,1.2,1.9,2.6]){const a=base+da*e.avd;if(tryMv(e.slx+Math.sin(a)*st,e.slz+Math.cos(a)*st)){ok=true;break}}if(!ok){e.avd=-e.avd}}}
    if(!tg&&mv){const [wx,wz]=shipWorld(sh,e.slx+dx,e.slz+dz);e.ry=Math.atan2(wx-e.p.x,wz-e.p.z)}}
  const near3=tg&&Math.hypot(tg.p.x-e.p.x,tg.p.z-e.p.z)<eReach(e)+0.7&&Math.abs(tg.p.y-e.p.y)<1.6;
  if(near3){if(e.wind>0){e.wind-=dt;e.st=1;if(e.wind<=0){e.cd=d.cd*rnd(0.85,1.15);if(Math.hypot(tg.p.x-e.p.x,tg.p.z-e.p.z)<eReach(e)+0.9&&Math.abs(tg.p.y-e.p.y)<1.8){hurtPlayer(tg.id,eDmg(e)*0.85,e);crewShove(e,sh,V,tg)}}}else if(e.cd<=0){e.wind=0.45;e.st=1;e.wT=tg.id}else e.st=0}else{e.wind=0;e.st=0}
  const [wx,wz]=shipWorld(sh,e.slx,e.slz);e.vx=(wx-e.p.x)/Math.max(dt,1e-3);e.vz=(wz-e.p.z)/Math.max(dt,1e-3);e.p.x=wx;e.p.z=wz;e.p.y=sh.y+e.sly*SHU+0.03;e.tgId=tg?tg.id:null;e.mvSp=mv?d.spd*(tg?0.85:0.35):0;e.speed=e.mvSp}
/* v186: pozy pracy załogi (wywoływane po zwykłej animacji postaci) */
const WKC=['','lina','szoruj','nosi','kabestan','ster','patrz','odpoczynek'];
function crewPose(e){const ch=e.m&&e.m.userData&&e.m.userData.ch,u=ch&&ch.userData;if(!u||!u.la||!u.ra)return;const t=performance.now()/1000+e.id%7,S=Math.sin;const L=u.la.rotation,Rr=u.ra.rotation,T=u.torso&&u.torso.rotation,Hd=u.head&&u.head.rotation;
  switch(e.work){case 'lina':{const k=S(t*2.4);L.set(-2.3+0.9*k,0,-0.1);Rr.set(-2.1+0.9*k,0,0.1);if(T)T.x=-0.12+0.15*k;break}
   case 'szoruj':{const k=S(t*5);if(T)T.x=0.75;if(Hd)Hd.x=-0.45;L.set(-1.0+0.35*k,0,-0.1);Rr.set(-1.0-0.35*k,0,0.1);if(u.ll)u.ll.rotation.x=-0.35;if(u.rl)u.rl.rotation.x=-0.35;break}
   case 'nosi':L.set(-1.3,0,0.3);Rr.set(-1.3,0,-0.3);if(T)T.x=0.1+0.06*S(t*3);break;
   case 'kabestan':{const k=S(t*3);if(T)T.x=0.45;L.set(-1.5,0,-0.1);Rr.set(-1.5,0,0.1);if(u.ll)u.ll.rotation.x=-0.5*k;if(u.rl)u.rl.rotation.x=0.5*k;break}
   case 'ster':L.set(-1.3+0.15*S(t*.8),0,0);Rr.set(-1.3-0.15*S(t*.8),0,0);break;
   case 'patrz':Rr.set(-2.25,0,0.55);if(Hd)Hd.y=S(t*0.5)*0.6;break;
   case 'odpoczynek':if(u.ll)u.ll.rotation.x=-1.4;if(u.rl)u.rl.rotation.x=-1.4;L.set(-0.3,0,0);Rr.set(-0.3,0,0);e.m.position.y-=0.5;break}}
/* v186: abordaż — wspinaczka po burcie i przejście przez reling */
let CLIMB=null;
function shipClimbTick(dt){const c=CLIMB;if(!c)return;const sh=SHIPS.get(c.id);if(!sh||P2.dead){CLIMB=null;return}const V=shV(sh);c.t+=dt/c.T;const t=Math.min(1,c.t),hw=shipHW(V,c.lz),out=c.side*(hw+1.4),inn=c.side*(hw-4.6),yTop=V.low.dk+1.4;
  let lx,yl;if(t<0.72){const k=t/0.72;lx=out;yl=c.ly0+(yTop+1.2-c.ly0)*k}else{const k=(t-0.72)/0.28;lx=out+(inn-out)*k;yl=yTop+1.2-(1.2-0.2)*k+Math.sin(k*Math.PI)*1.2}
  const [x,z]=shipWorld(sh,lx,c.lz);player.p.set(x,sh.y+yl*SHU,z);player.v.set(0,0,0);player.swim=false;P2.climbing=t<0.85?0.25:0;const [ix,iz]=shipWorld(sh,-c.side*10,c.lz);player.ry=Math.atan2(ix-x,iz-z);
  if(t>=1){CLIMB=null;player.p.y=shipDeckY(sh)+0.2;if(SHIPT[sh.t].crew!=='marynarz')toast('Abordaż! Pokonaj załogę „'+SHIPT[sh.t].n+'”, a łup jest twój.','#ff8a7a');else toast('Jesteś na pokładzie „'+SHIPT[sh.t].n+'”. Marynarze nie zaatakują, dopóki ich nie sprowokujesz.','#d2c29e')}}
function shipLoot(sh){const lvl=sh.lvl,T=SHIPT[sh.t];for(const p of playersList()){if(p.dead||Math.hypot(p.p.x-sh.x,p.p.z-sh.z)>120)continue;const L={gold:Math.round(lvl*(T.crew==='korsarz'?55:40)*(0.8+Math.random()*0.5)),items:[genItem(lvl,30),genItem(lvl,15),...(Math.random()<0.5?[genItem(lvl+1,45)]:[])],xp:lvl*40,pot:1,n:T.n};
  if(p.id===NET.id)shipHoldStash(sh.id,L);else sendFx({k:'shiploot',to:p.id,L,id:sh.id})}}
function shipLootGive(L){gainXp(L.xp);INV.gold+=L.gold;INV.pot=(INV.pot||0)+L.pot;let lost=0;for(const it of L.items){if(INV.bag.length<bagN())INV.bag.push(it);else lost++}saveInv();updHud();sfx('coin');toast('Abordaż udany! Łup z „'+L.n+'”: '+L.gold+' zł, '+(L.items.length-lost)+' przedmioty'+(lost?' ('+lost+' nie zmieściły się w plecaku)':''),'#ffd34d')}
FXH.shiploot=m=>{if(m.to===NET.id){if(m.id)shipHoldStash(m.id,m.L);else shipLootGive(m.L)}};
FXH.ships=m=>{if(isAuth())return;const seen=new Set();for(const [id,t,x,z,ry,sp,dry,X] of m.L){seen.add(id);let sh=SHIPS.get(id);if(!sh){sh=shipAdd({id,t,x,z,ry,spd:sp,crew:[]})}sh.nx=x;sh.nz=z;sh.nry=ry;sh.vx=Math.sin(ry)*sp;sh.vz=Math.cos(ry)*sp;sh.dry2=dry;if(X)try{shipNetApply(sh,X)}catch(_){}}for(const id of [...SHIPS.keys()])if(!seen.has(id))shipRemove(id)};
/* żagle: fala biegnąca po płótnie, mocniej w środku żagla, słabiej przy rejach */
const SAILT=new Map();function shipSailAnim(g,T,amp){if(!g.userData.p0||SAILT.get(g)===T)return;SAILT.set(g,T);const P=g.attributes.position.array,P0=g.userData.p0,[y0,y1]=g.userData.yr,H=Math.max(0.01,y1-y0);
  for(let i=0;i<P.length;i+=3){const x=P0[i],y=P0[i+1],z=P0[i+2],v=(y-y0)/H,w=Math.sin(Math.PI*Math.min(1,Math.max(0,v*1.05)))*(0.45+0.55*Math.min(1,Math.abs(x)*0.6));P[i+2]=z+(Math.sin(T*1.7+y*3.1+x*1.9)*0.045+Math.sin(T*0.9+x*1.1)*0.03)*w*amp;P[i]=x+Math.sin(T*1.3+y*2.2)*0.012*w*amp}g.attributes.position.needsUpdate=true}
/* ---------- tik: ruch, kołysanie, żagle, wożenie gracza, abordaż ---------- */
let SHIPB=null,shipLastN=0;
function shipClampP(sh,V){if(CLIMB)return;const p=player.p;let [lx,lz]=shipLocal(sh,p.x,p.z);const yl=(p.y-sh.y)/SHU,g=shipGroundL(V,lx,lz,yl,2.2);const lev=g===null?V.low.dk:g;if(yl>lev+4.3)return;let ch=false;const z0=-V.len+4.5,z1=V.len-5.5;
  if(lz<z0){lz=z0;ch=true}if(lz>z1){lz=z1;ch=true}const top=shipTop(V,lz),onRail=yl>=top-0.4;const hw=shipHW(V,lz)-(onRail?-4:2.2);if(Math.abs(lx)>hw){lx=Math.sign(lx)*hw;ch=true;/* v190: napieranie na burtę od środka = wejście na nadburcie */if(!onRail&&yl>top-5){sh.railT=(sh.railT||0)+1/60;if(sh.railT>0.3){sh.railT=0;lx=Math.sign(lx)*(shipHW(V,lz)-1.4);player.p.y=sh.y+(top+0.05)*SHU;if(player.v)player.v.set(0,0,0);P2.climbing=0.3}}}else sh.railT=Math.max(0,(sh.railT||0)-1/60)
  /* krawędź kasztelu działa jak reling */for(const c of V.cst){if(Math.abs(yl-c.top)<1.5){const inS=V.str.some(q=>lx>q.x0-0.6&&lx<q.x1+0.6&&lz>=q.za-1&&lz<=q.zb+1);if(!inS){if(lz<c.z0+0.8&&lz>c.z0-2.5){lz=c.z0+0.8;ch=true}if(lz>c.z1-0.8&&lz<c.z1+2.5){lz=c.z1-0.8;ch=true}if(Math.abs(lx)>c.xh-0.6&&lz>c.z0&&lz<c.z1){lx=Math.sign(lx)*(c.xh-0.6);ch=true}}}}
  if(ch){const [x,z]=shipWorld(sh,lx,lz);p.x=x;p.z=z;if(player.v){player.v.x*=0.3;player.v.z*=0.3}}}
/* v190/v208: oświetlenie statków — kadłub najbliższego statku: latarnie w shaderze z przedziałami; światła punktowe dla postaci */
const SHLIGHTS=[0,1,2,3,4,5].map(()=>{const l=new THREE.PointLight(0xffc070,0,22,1.0);l.castShadow=false;scene.add(l);return l});
let SHL_BEST=null;
function shipLightsTick(){let best=null,bd=90;for(const sh of SHIPS.values()){const d=Math.hypot(sh.x-player.p.x,sh.z-player.p.z);if(d<bd){bd=d;best=sh}}
  if(SHL_BEST!==best){if(SHL_BEST&&SHL_BEST.g&&SHL_BEST.g.userData.hullMs)for(const m of SHL_BEST.g.userData.hullMs)m.material=SHIPMAT;SHL_BEST=best}if(best&&best.g&&best.g.userData.hullMs)for(const m of best.g.userData.hullMs)if(m.material!==SHIPMATL)m.material=SHIPMATL;
  if(!best){for(const l of SHLIGHTS)l.intensity=0;SHLU.uLI.value.fill(0);return}const V=shV(best),Lm=V.lamps||[];const night=(typeof hour==='number')?((hour>19.5||hour<6)?1:(hour>18||hour<7.5)?0.5:0.12):0.5;
  const fl=1+Math.sin(performance.now()*0.011)*0.05,lo=V.low,dk=lo.dk,cab=(V.cst||[]).slice(0,2);
  /* przedziały w układzie statku: ładownia pod pokładem, kajuty pod kasztelami, otwarty pokład (bez wnętrz kajut) */
  const my=(player.p.y-best.y)/SHU,[mx,mz]=shipLocal(best,player.p.x,player.p.z);
  const L=Lm.map(q=>{let r,e=0;if(q[1]<dk-0.2)r=[lo.lf-3,dk-0.45,-1e4,1e4];else{const c=cab.find(c=>q[2]>c.z0&&q[2]<c.z1&&q[1]<c.top-0.3);if(c)r=[dk-0.6,c.top-0.45,c.z0-0.3,c.z1+0.3];else{r=[dk-0.6,1e4,-1e4,1e4];e=1}}return {q,r,e,d:Math.hypot(q[0]-mx,q[1]-my,q[2]-mz)}}).sort((a,b)=>a.d-b.d).slice(0,8);
  const U=SHLU;U.uDk.value=dk;U.uLD.value=(16+10*night)/SHU;for(let c=0;c<2;c++){const C=cab[c];U.uCab.value[c].set(C?C.z0:0,C?C.z1:0,C?C.top:0)}
  for(let i=0;i<8;i++){const o=L[i];if(!o){U.uLI.value[i]=0;continue}U.uLP.value[i].set(o.q[0],o.q[1],o.q[2]);U.uLR.value[i].set(o.r[0],o.r[1],o.r[2],o.r[3]);U.uLE.value[i]=o.e;U.uLI.value[i]=(1.3+3.0*night)*fl*(i<4?1:0.8)}
  /* światła punktowe zostają dla postaci i załogi (kadłub ich nie używa) — tylko latarnie z tego samego poziomu co gracz */
  const same=L.filter(o=>(o.q[1]<dk-0.2)===(my<dk-0.5));SHLIGHTS.forEach((l,i)=>{const o=same[i];if(!o){l.intensity=0;return}const [x,z]=shipWorld(best,o.q[0],o.q[2]);l.position.set(x,best.y+o.q[1]*SHU+(best.bob||0),z);l.intensity=(1.0+2.2*night)*fl;l.distance=12+8*night})}
/* v189: kolizje gracza ze statkiem — burty z zewnątrz (dotknięcie burty z wody = wspinaczka), ładunek/meble/ściany kasztelu, sufity pokładów */
function shipCollideP(sh,V,dt){if(CLIMB||VH.mode===1)return;const p=player.p;let [lx,lz]=shipLocal(sh,p.x,p.z);let yl=(p.y-sh.y)/SHU;if(Math.abs(lz)>V.len+2||yl<V.low.wl-16||yl>V.low.dk+45)return;
  const hw=shipHW(V,lz),top=shipTop(V,lz),inZ=lz>-V.len+2&&lz<V.len-3;
  if(Math.abs(lx)<hw-1.6&&yl>V.low.lf-1.2&&inZ)sh.pin=1;else if(Math.abs(lx)>hw+0.4||yl<V.low.wl-3||!inZ&&Math.abs(lz)>V.len)sh.pin=0;
  let ch=false;
  if(!sh.pin){if(yl<top-0.3&&Math.abs(lx)<hw+0.7&&inZ){lx=Math.sign(lx||1)*(hw+0.7);ch=true;sh.bump=(sh.bump||0)+dt;if(sh.bump>0.3&&!P2.dead&&!dlg){sh.bump=0;shipBoard(sh)}}else sh.bump=0}
  else{const r=0.6;if(V.col)for(const c of V.col){if(c[4]<1.3||yl+0.2>=c[1]+c[4]||yl+2.9<=c[1])continue;const x0=c[0]-r,x1=c[0]+c[3]+r,z0=c[2]-r,z1=c[2]+c[5]+r;if(lx>x0&&lx<x1&&lz>z0&&lz<z1){const d=[lx-x0,x1-lx,lz-z0,z1-lz],m=Math.min(...d);if(m===d[0])lx=x0;else if(m===d[1])lx=x1;else if(m===d[2])lz=z0;else lz=z1;ch=true}}
    /* v192: nadburcie (pełna ściana przy burcie) nie jest sufitem */if(Math.abs(lx)<hw-3.0)for(const g of shipSupports(V,lx,lz)){if(g>yl+0.6&&yl+3.0>g-1.2){yl=g-1.2-3.0;p.y=sh.y+yl*SHU;if(player.v&&player.v.y>0)player.v.y=0}}
    /* nie da się wpaść pod podłogę dolnego pokładu (ani pływać we wnętrzu kadłuba) */if(yl<V.low.lf-0.25&&Math.abs(lx)<hw-1){const gg=shipGroundL(V,lx,lz,V.low.lf+0.5,1);yl=(gg??V.low.lf)+0.05;p.y=sh.y+yl*SHU;player.swim=false;if(player.v)player.v.y=Math.max(0,player.v.y)}}
  if(ch){const [x,z]=shipWorld(sh,lx,lz);p.x=x;p.z=z;if(player.v){player.v.x*=0.2;player.v.z*=0.2}}}
/* v193: piana i kilwater przy ruchu statku — fala dziobowa rozchodząca się na boki, piana wzdłuż burt i ślad za rufą (cząstki w świecie, zanikające) */
const WAKE=(()=>{const N=700;const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d');
  for(let i=0;i<34;i++){const a=Math.random()*6.283,r=Math.random()*22,x=32+Math.cos(a)*r,y=32+Math.sin(a)*r,rr=3+Math.random()*7*(1-r/26),gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,'rgba(255,255,255,'+(0.35+Math.random()*0.4)+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,rr,0,6.283);g.fill()}
  const im=g.getImageData(0,0,64,64),d=im.data;for(let y=0;y<64;y++)for(let x=0;x<64;x++){const r=Math.hypot(x-31.5,y-31.5)/32,f=Math.max(0,1-r*r);d[(y*64+x)*4+3]*=f}g.putImageData(im,0,0);
  const tex=new THREE.CanvasTexture(cv);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,-.5,-.5,0,.5,.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0,-.5],3));geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,0,1,1,1,0,0,1,1,1,0],2));
  const mat=new THREE.MeshBasicMaterial({map:tex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
  const M=new THREE.InstancedMesh(geo,mat,N);M.frustumCulled=false;M.count=0;M.renderOrder=2;if(!M.instanceMatrix.array)M.instanceMatrix.array=new Float32Array(N*16);M.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);scene.add(M);
  return {N,M,P:[],last:new Map()}})();
function wakeEmit(x,z,y,vx,vz,life,s0,s1,b){const W=WAKE;if(W.P.length>=W.N)W.P.shift();W.P.push({x,z,y,vx,vz,a:0,l:life,s0,s1,b,r:Math.random()*6.283,w:(Math.random()-0.5)*0.4})}
function wakeTick(dt){const W=WAKE;if(!W)return;
  for(const sh of SHIPS.values()){const L=W.last.get(sh.id);W.last.set(sh.id,[sh.x,sh.z,sh.ry]);if(!L||dt<=0)continue;if(Math.hypot(sh.x-player.p.x,sh.z-player.p.z)>170)continue;
    const vx=(sh.x-L[0])/dt,vz=(sh.z-L[1])/dt,sp=Math.hypot(vx,vz);if(sp<0.35||sp>40)continue;const V=shV(sh),k=Math.min(1,sp/6),fx=Math.sin(sh.ry),fz=Math.cos(sh.ry),rx=fz,rz=-fx,yw=(typeof wlAt==='function'?wlAt(sh.x,sh.z):WATER)+0.06;
    sh.wkA=(sh.wkA||0)+dt*(10+34*k);while(sh.wkA>1){sh.wkA-=1;const r=Math.random();
      if(r<0.38){/* fala dziobowa */const sd=Math.random()<0.5?-1:1,lz=V.len-3-Math.random()*5,hw=shipHW(V,lz)*0.8,[x,z]=shipWorld(sh,sd*hw,lz),o=sp*(0.32+Math.random()*0.15);wakeEmit(x,z,yw,rx*sd*o+fx*sp*0.1,rz*sd*o+fz*sp*0.1,2.6+Math.random()*1.6,0.9+k,2.6+3*k,0.7)}
      else if(r<0.66){/* piana przy burtach */const sd=Math.random()<0.5?-1:1,lz=(Math.random()*1.6-0.8)*V.len*0.75,hw=shipHW(V,lz)*0.86,[x,z]=shipWorld(sh,sd*hw,lz),o=sp*0.12;wakeEmit(x,z,yw,rx*sd*o,rz*sd*o,1.8+Math.random(),0.6+0.6*k,1.6+1.6*k,0.45)}
      else{/* kilwater za rufą */const lz=-V.len+2+Math.random()*3,lx=(Math.random()-0.5)*shipHW(V,lz)*0.9,[x,z]=shipWorld(sh,lx,lz);wakeEmit(x,z,yw,-fx*sp*0.08+(Math.random()-0.5)*0.5,-fz*sp*0.08+(Math.random()-0.5)*0.5,4+Math.random()*2.5,1.4+k,4+4*k,0.6)}}}
  const P=W.P,A=W.M.instanceMatrix.array,C=W.M.instanceColor.array;let n=0;
  for(let i=0;i<P.length;i++){const q=P[i];q.a+=dt;if(q.a>=q.l)continue;const t=q.a/q.l,dm=Math.exp(-dt*0.9);q.vx*=dm;q.vz*=dm;q.x+=q.vx*dt;q.z+=q.vz*dt;q.r+=q.w*dt;
    const s=q.s0+(q.s1-q.s0)*Math.sqrt(t),al=q.b*Math.min(1,q.a/0.25)*(1-t)*(1-t),c=Math.cos(q.r)*s,sn=Math.sin(q.r)*s,o=n*16;
    A[o]=c;A[o+1]=0;A[o+2]=-sn;A[o+3]=0;A[o+4]=0;A[o+5]=1;A[o+6]=0;A[o+7]=0;A[o+8]=sn;A[o+9]=0;A[o+10]=c;A[o+11]=0;A[o+12]=q.x;A[o+13]=q.y+n*0.0004;A[o+14]=q.z;A[o+15]=1;
    C[n*3]=C[n*3+1]=C[n*3+2]=al*0.55;P[n]=q;n++}
  P.length=n;W.M.count=n;W.M.visible=n>0;W.M.instanceMatrix.needsUpdate=true;W.M.instanceColor.needsUpdate=true;
  for(const id of W.last.keys())if(!SHIPS.has(id))W.last.delete(id)}
TICKS.push(dt=>{if(SPC)return;try{shipLightsTick()}catch(_){}try{wakeTick(dt)}catch(_){}if(CLIMB)try{shipClimbTick(dt)}catch(err){CLIMB=null}SHIPT_-=dt;if(SHIPT_<=0){SHIPT_=4;try{shipSpawnTick()}catch(e){console.warn('statki',e)}}
  const auth=isAuth(),T=performance.now()/1000;
  for(const sh of SHIPS.values()){const ox=sh.x,oz=sh.z,ory=sh.ry,V=shV(sh);
    if(auth){if(!sh.dev)shipSail(sh,dt);let md=1e9;for(const p of playersList())if(!p.dead)md=Math.min(md,Math.hypot(p.p.x-sh.x,p.p.z-sh.z));
      if(!sh.crewOn&&md<190&&!sh.cleared)shipCrewSpawn(sh);
      if(sh.crewOn&&!sh.own){let alive=0,dead=0;for(const id of sh.crew){const e=enemies.get(id);if(e&&e.st!==2)alive++;else if(e&&e.st===2)dead++}if(dead)sh.killed=1;if(!alive){if(sh.killed&&(SHIPT[sh.t].crew!=='marynarz'||sh.prov)&&!sh.cleared){sh.cleared=1;shipLoot(sh)}else if(!sh.killed&&md>230)sh.crewOn=0}}
      sh.board=0;for(const p of playersList()){if(p.dead)continue;const [lx,lz]=shipLocal(sh,p.p.x,p.p.z),yl=(p.p.y-sh.y)/SHU;if(Math.abs(lx)<V.bw&&Math.abs(lz)<V.len&&yl>V.low.lf-2&&yl<V.low.dk+30)sh.board=1}}
    else if(sh.nx!=null){sh.x+=sh.vx*dt;sh.z+=sh.vz*dt;sh.ry+=(sh.dry2||0)*dt*2;const ex=sh.nx-sh.x,ez=sh.nz-sh.z;if(Math.hypot(ex,ez)>25){sh.x=sh.nx;sh.z=sh.nz}else{sh.x+=ex*Math.min(1,dt*2);sh.z+=ez*Math.min(1,dt*2)}let dr=sh.nry-sh.ry;dr=Math.atan2(Math.sin(dr),Math.cos(dr));sh.ry+=dr*Math.min(1,dt*2);sh.nx+=sh.vx*dt;sh.nz+=sh.vz*dt}
    /* gracz na statku (każdy poziom) płynie razem z nim */
    const p=player.p;if(Math.abs(p.x-ox)<110&&Math.abs(p.z-oz)<110){const c0=Math.cos(ory),s0=Math.sin(ory);const dx=p.x-ox,dz=p.z-oz,lx=dx*c0-dz*s0,lz=dx*s0+dz*c0,yl=(p.y-sh.y)/SHU;
      if(yl>V.low.lf-1.5&&yl<V.low.dk+30&&Math.abs(lx/SHU)<V.bw&&Math.abs(lz/SHU)<V.len&&!player.swim&&VH.mode!==1&&shipGroundL(V,lx/SHU,lz/SHU,yl,40)!==null){const c=Math.cos(sh.ry),s=Math.sin(sh.ry);p.x=sh.x+lx*c+lz*s;p.z=sh.z-lx*s+lz*c;player.ry+=sh.ry-ory;shipClampP(sh,V)}}
    if(Math.abs(player.p.x-sh.x)<110&&Math.abs(player.p.z-sh.z)<110)try{shipCollideP(sh,V,dt)}catch(_){}
    const g=sh.g;if(g){shipPoseApply(sh,V,g,T,dt);
      const dd=Math.hypot(sh.x-player.p.x,sh.z-player.p.z);g.userData.tag.visible=dd<150;g.visible=dd<560;try{shipExtrasTick(sh,V,g,T,dt,dd)}catch(err){if(!window.__sxw){window.__sxw=1;console.warn('statki+',err)}}}}
  if(auth){SHIPNT-=dt;if(SHIPNT<=0){SHIPNT=0.4;if(NET.tr&&(SHIPS.size||shipLastN)){shipLastN=SHIPS.size;sendFx({k:'ships',L:[...SHIPS.values()].map(sh=>[sh.id,sh.t,+sh.x.toFixed(2),+sh.z.toFixed(2),+sh.ry.toFixed(3),+(Math.hypot(sh.vx,sh.vz)).toFixed(2),+((sh.dry||0)/Math.max(dt,1e-3)).toFixed(3),shipNetX(sh)])})}}}
  SHIPB=null;if(!P2.dead&&!dlg&&!CLIMB){for(const sh of SHIPS.values()){const dd=Math.hypot(sh.x-player.p.x,sh.z-player.p.z);if(dd>110)continue;const [lx,lz]=shipLocal(sh,player.p.x,player.p.z),V=shV(sh);if(Math.abs(lz)<V.len-4&&Math.abs(lx)<V.bw+4/SHU&&player.p.y<shipDeckY(sh)-0.5&&player.p.y>sh.y+(V.low.wl-4)*SHU&&!(Math.abs(lx)<V.bw&&player.p.y>sh.y+(V.low.lf-1)*SHU)){SHIPB=sh;break}}}
  if(SHIPB){const pr=$('prompt');if(pr.hidden){pr.hidden=false;pr.innerHTML='<kbd>F</kbd> '+(SHIPT[SHIPB.t].crew==='marynarz'?'Wejdź na pokład: ':'Abordaż: ')+'<b></b>';pr.querySelector('b').textContent=SHIPT[SHIPB.t].n;pr.dataset.ship=1}}
  else{const pr=$('prompt');if(pr.dataset.ship){pr.hidden=true;delete pr.dataset.ship}}});
function shipBoard(sh){if(CLIMB)return;const V=shV(sh),[lx,lz]=shipLocal(sh,player.p.x,player.p.z),bz=Math.max(V.walk[0],Math.min(V.walk[1],lz));
  if(VH.mode===1||VH.mode===4)try{toggleBoat()}catch(_){}CLIMB={id:sh.id,side:Math.sign(lx||1),lz:bz,ly0:Math.max(V.low.wl-1,(player.p.y-sh.y)/SHU),t:0,T:2.2};sfx('jump')}
addEventListener('keydown',e=>{if(e.code==='KeyF'&&SHIPB&&!e.repeat&&!uiOpen()&&!dlg){e.stopImmediatePropagation();e.preventDefault();shipBoard(SHIPB)}},true);

/* ---------- załogi: piraci, korsarze, marynarze ---------- */
Object.assign(EDEF,{
  pirat:{...EDEF.bandyta,n:'Pirat',hp:68,dmg:12,spd:5.4,aggro:16,rng:2.1,cd:1.1},
  korsarz:{...EDEF.bandyta,n:'Korsarz',hp:90,dmg:15,spd:5.6,aggro:18,rng:2.2,cd:1.0,armor:0.88},
  marynarz:{...EDEF.bandyta,n:'Marynarz',hp:60,dmg:9,spd:5.0,aggro:0,rng:2.0,cd:1.2},
  kapitan_p:{...EDEF.bandyta,n:'Kapitan piratów',hp:230,dmg:21,spd:5.6,aggro:20,rng:2.4,cd:1.0,armor:0.8},
  oficer_p:{...EDEF.bandyta,n:'Pierwszy oficer',hp:150,dmg:17,spd:5.6,aggro:18,rng:2.3,cd:1.0,armor:0.86},
  kapitan_m:{...EDEF.bandyta,n:'Kapitan statku',hp:150,dmg:14,spd:5.0,aggro:0,rng:2.2,cd:1.1,armor:0.88},
  oficer_m:{...EDEF.bandyta,n:'Pierwszy oficer',hp:110,dmg:12,spd:5.0,aggro:0,rng:2.1,cd:1.1}});
HUM.pirat={...HUM.bandyta,look:{...HUM.bandyta.look,tunic:'#e8e0cc',pants:'#3a3a50',boots:'#2a1c12',cape:0,hair:'dlugie',beard:'dluga'},ex:{hat:'chusta',gloves:'#5a3a22'},w:'szabla'};
HUM.korsarz={...HUM.bandyta,look:{...HUM.bandyta.look,skin:'#c8946a',tunic:'#a8302a',pants:'#e8dcc0',boots:'#3a2a1a',cape:1,capeC:'#2a2a3a',hair:'krotkie',beard:'zarost'},ex:{hat:'chusta',gloves:'#3a2a1a'},w:'szabla'};
HUM.marynarz={...HUM.bandyta,look:{...HUM.bandyta.look,tunic:'#d8ccaa',pants:'#3f5f8f',boots:'#4a3a2a',cape:0,hair:'krotkie',beard:'zarost'},ex:{hat:'kaptur',gloves:'#8a6a4a'},w:'sztylet'};
HUM.kapitan_p={...HUM.bandyta,sc:1.08,look:{...HUM.bandyta.look,tunic:'#2a2a30',pants:'#5a1e1e',boots:'#1a1410',cape:1,capeC:'#7a1f1f',hair:'dlugie',beard:'dluga',hairC:'#1a1410'},ex:{hat:'kupiec',gloves:'#1a1410'},w:'szabla'};
HUM.oficer_p={...HUM.kapitan_p,sc:1.02,look:{...HUM.kapitan_p.look,tunic:'#5a1e1e',pants:'#2a2a30',capeC:'#2a2a30',beard:'zarost'},ex:{hat:'chusta',gloves:'#1a1410'}};
HUM.kapitan_m={...HUM.marynarz,sc:1.05,look:{...HUM.marynarz.look,tunic:'#2f4a6a',pants:'#3a3028',cape:1,capeC:'#1f2f4a',beard:'dluga'},ex:{hat:'kupiec',gloves:'#4a3a2a'},w:'miecz'};
HUM.oficer_m={...HUM.marynarz,look:{...HUM.marynarz.look,tunic:'#5a6a7a',pants:'#3a3028',beard:'zarost'},ex:{hat:'kaptur',gloves:'#4a3a2a'},w:'miecz'};
for(const k of ['pirat','korsarz','marynarz','kapitan_p','oficer_p','kapitan_m','oficer_m'])HDECO[k]=HDECO.bandyta;
Object.assign(CRS,{pirat:[null,'grunt','whoosh'],korsarz:[null,'grunt','whoosh'],marynarz:[null,'grunt','whoosh'],kapitan_p:[null,'roar','whoosh'],oficer_p:[null,'grunt','whoosh'],kapitan_m:[null,'grunt','whoosh'],oficer_m:[null,'grunt','whoosh']});
/* v185: skróty deweloperskie do oglądania statków ([ statek obok, ] widok z boku, ; obrót) */
let DEVSH=null,DEVT=0;function devShip(kc){try{devShip0(kc)}catch(err){toast('DEV błąd: '+(err&&err.message||err),'#ff6060');console.error(err)}}
function devShip0(kc){if(!isAuth())return;
  if(kc==='F8'){if(DEVSH)shipRemove(DEVSH.id);let W0=null;for(let r=40;r<700&&!W0;r+=30)for(let a=0;a<6.28&&!W0;a+=0.3){const x=player.p.x+Math.cos(a)*r,z=player.p.z+Math.sin(a)*r;if(deepArea(x,z,26))W0=[x,z]}let dry=0;if(!W0){W0=[player.p.x+60,player.p.z];dry=1}
    const t=[0,1,2,3,4,5][DEVT++%6];DEVSH=shipAdd({id:'dev'+DEVT,t,x:W0[0],z:W0[1],ry:0,spd:0,lvl:1,crew:[],kills:0,cleared:1});DEVSH.spd=0;if(dry){const g=colAt(W0[0],W0[1]);DEVSH.y=Math.max(WATER,(g==null?WATER:g)+8)-shV(DEVSH).low.wl*SHU*0.3;DEVSH.dev=1}const [x,z]=shipWorld(DEVSH,-4,-shV(DEVSH).len*0.35);player.p.set(x,shipDeckY(DEVSH)+0.3,z);player.v.set(0,0,0);player.swim=false;player.ry=Math.PI;try{yaw=DEVSH.ry+Math.PI;pitch=0.42;dist=12}catch(_){}toast(SHIPT[t].n,'#d2c29e')}
  else if(kc==='F9'&&DEVSH){const [x,z]=shipWorld(DEVSH,shV(DEVSH).bw+80,0);const g0=colAt(x,z);player.p.set(x,Math.max(WATER+0.2,(g0==null?WATER:g0)+1),z);player.v.set(0,0,0);player.ry=-Math.PI/2;try{yaw=DEVSH.ry-Math.PI/2;pitch=0.12;dist=12}catch(_){}}
  else if(kc==='F10'){try{yaw+=Math.PI/2}catch(_){}}else if(kc==='F11'){try{pitch=pitch>0.9?0.1:pitch+0.3}catch(_){}}}
let DEVL=[],DEVLT=0;addEventListener('keydown',e=>{const kc=e.shiftKey&&e.altKey?{BracketLeft:'F8',BracketRight:'F9',Semicolon:'F10',F8:'F8',F9:'F9',F10:'F10'}[e.code]:null;if(kc&&!e.repeat){e.preventDefault();devShip(kc);return}},true);
