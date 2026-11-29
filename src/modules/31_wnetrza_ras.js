/* =================== v196: WNĘTRZA ZALEŻNE OD RASY =================== */
/* sala tronowa zamku, katedra/świątynia, kaplica i izby mieszkalne mają wystrój właściwy dla rasy:
   ludzie – gotyk; elfy – żywy gaj; krasnoludy – kamienna hala z runami; orkowie – drewno, skóry i kości;
   niziołki – przytulnie i gospodarnie; drowy – czarny kamień, pajęczyny, fioletowe kryształy; saurianie – piaskowiec, nefryt i słońce */
const RIN={
  elfy:{n:'gaj',col:'elf',car:['#3f7a4a','#d8d0a0'],win:['#7ac86a','#d8e870','#a8e8c8','#5aa04a','#e8f0a0'],light:[0.82,1,0.72],ban:['#2f6e46','#d8dce0']},
  krasnoludy:{n:'hala',col:'dwarf',car:['#2a3a6a','#c9a24a'],win:null,light:[1,0.62,0.32],ban:['#2a3a6a','#d9b23a']},
  orkowie:{n:'szaman',col:'orc',car:null,win:['#c8502a','#a83a1a','#e8a03a','#7a2a1a','#d8782a'],light:[1,0.55,0.25],ban:['#6a2a1a','#1a1410']},
  niziolki:{n:'zniwa',col:'half',car:null,win:['#e8c040','#7aba50','#f0e080','#c8e870','#e8a040'],light:[1,0.82,0.55],ban:['#3f7a3a','#e8c040']},
  drowy:{n:'pajak',col:'drow',car:['#3a1a4a','#c8c0d8'],win:null,light:[0.72,0.45,1],ban:['#5a2a7a','#c8c0d8']},
  saurianie:{n:'slonce',col:'saur',car:['#c8a050','#2a8a70'],win:['#2aa8a0','#e8c84a','#3ac8b0','#d9902a','#2a8a70'],light:[1,0.78,0.45],ban:['#2a8a70','#d9b23a']}};
function rinP(L){return (...b)=>{b.sec='race';L.push(b)}}
function rinStrip(L,secs){for(let k=L.length-1;k>=0;k--)if(L[k].sec&&secs.includes(L[k].sec))L.splice(k,1)}
function rinRing(P,cx,y,cz,r,n,sz,c,ax){for(let q=0;q<n;q++){const a=q/n*Math.PI*2;if(ax==='z')P(cx+Math.cos(a)*r,y+Math.sin(a)*r,cz,sz,sz,sz*0.5,c);else if(ax==='x')P(cx,y+Math.sin(a)*r,cz+Math.cos(a)*r,sz*0.5,sz,sz,c);else P(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r,sz,sz*0.5,sz,c)}}
function rinLight(s,x,y,z,d,i,c){s.lights.push([s.x0+s.W*s.cs/2+x,s.fy+y,s.z0+s.D*s.cs/2+z,d,i,c])}
function rinRnd(seed){let s=seed%2147483647||7;return ()=>(s=(s*16807)%2147483647)/2147483647}

/* ---------- kolumny ---------- */
function rinColumn(P,race,x,z,C,sx,S){const W2=S||{w:'#8e8994',wd:'#6e6a72',wl:'#a8a4ac'};
  if(race==='elfy'){P(x,C/2,z,0.9,C,0.9,'#7a5a3a');for(const [a,b] of [[0.42,0.2],[-0.42,-0.15],[0.1,0.42],[-0.2,-0.42]])P(x+a,C/2,z+b,0.18,C,0.18,'#5e4428');
    for(const [a,b] of [[0.7,0],[-0.7,0],[0,0.7],[0,-0.7]])P(x+a,0.25,z+b,Math.abs(a)?0.7:0.35,0.5,Math.abs(b)?0.7:0.35,'#6a4e30');
    P(x,C-2.2,z,3.4,0.32,0.32,'#6a4e30');P(x,C-2.0,z,0.32,0.32,3.4,'#6a4e30');P(x,C-0.9,z,3.8,1.1,3.8,'#4f8a3e');P(x+1.3,C-1.7,z+0.9,1.4,0.9,1.4,'#6aa84f');P(x-1.2,C-1.6,z-1.0,1.3,0.8,1.3,'#5a9a46');P(x+0.4,C-1.9,z-1.3,1.0,0.7,1.0,'#6aa84f');
    for(const [a,b] of [[1.5,0.4],[-1.4,0.6],[0.5,-1.5],[-0.6,1.4]]){P(x+a,C-2.5,z+b,0.03,0.6,0.03,'#5aa04a');P(x+a,C-2.85,z+b,0.2,0.2,0.2,'!#e8ffb0')}
    P(x+0.47,C*0.5,z+0.25,0.04,C*0.75,0.12,'#5aa04a');P(x-0.47,C*0.4,z-0.2,0.04,C*0.6,0.12,'#4f8a3e');P(x,2.6,z+0.52,0.22,0.3,0.2,'#c8ccd0');
    if(sx){P(x+sx*0.62,6.6,z,0.06,3.0,0.8,'#2f6e46');P(x+sx*0.65,6.8,z,0.05,1.0,0.36,'#d8dce0');P(x+sx*0.65,6.2,z,0.05,0.5,0.14,'#d8dce0')}}
  else if(race==='krasnoludy'){P(x,C/2,z,1.5,C,1.5,W2.w);P(x,0.4,z,1.95,0.8,1.95,W2.wd);P(x,C-0.9,z,2.0,0.6,2.0,W2.wd);P(x,C-0.35,z,2.5,0.5,2.5,W2.wl);for(const y of [1.25,C-1.8])P(x,y,z,1.6,0.25,1.6,'#c9a24a');
    for(let k=0;k<3;k++){const y=3.2+k*1.6;P(x+0.76,y,z,0.04,0.7,0.24,'!#ff9a3a');P(x-0.76,y,z,0.04,0.7,0.24,'!#ff9a3a');P(x,y,z+0.76,0.24,0.7,0.04,'!#ff9a3a');P(x,y,z-0.76,0.24,0.7,0.04,'!#ff9a3a')}
    P(x,2.6,z+0.85,0.3,0.4,0.2,'#2a2a30');if(sx){P(x+sx*0.85,6.4,z,0.06,3.2,0.9,'#2a3a6a');P(x+sx*0.88,6.8,z,0.05,0.9,0.18,'#d9b23a');P(x+sx*0.88,7.2,z,0.05,0.24,0.6,'#d9b23a');P(x+sx*0.85,4.7,z,0.06,0.25,0.9,'#d9b23a')}}
  else if(race==='orkowie'){P(x,C/2,z,1.0,C,1.0,'#5a3a22');const cs=['#8a3a2a','#3a5a3a','#c8a050','#2a3a5a'];for(let k=0;k<4;k++){const y=1.4+k*2.1,c=cs[k%4];for(const d of [-1,1]){P(x,y,z+d*0.52,0.84,1.3,0.06,c);P(x-0.2,y+0.28,z+d*0.56,0.18,0.18,0.04,'#e8e0c0');P(x+0.2,y+0.28,z+d*0.56,0.18,0.18,0.04,'#e8e0c0');P(x,y-0.32,z+d*0.56,0.5,0.12,0.04,'#1a1410')}P(x,y+0.8,z,1.12,0.12,1.12,'#3a2414')}
    P(x,C-0.9,z,0.55,0.5,0.55,'#e8dcc0');P(x,C-0.85,z+0.28,0.4,0.14,0.04,'#1a1410');for(const d of [-1,1]){P(x+d*0.55,C-0.75,z,0.6,0.14,0.14,'#e8dcc0');P(x+d*0.85,C-0.55,z,0.14,0.4,0.14,'#e8dcc0')}P(x,2.6,z+0.55,0.2,0.3,0.2,'#2a2a30');
    if(sx){P(x+sx*0.6,6.4,z,0.06,3.0,1.0,'#6a4a2a');P(x+sx*0.63,6.6,z,0.05,0.6,0.5,'#a8302a');P(x+sx*0.63,6.1,z+0.15,0.05,0.4,0.16,'#a8302a')}}
  else if(race==='niziolki'){P(x,C/2,z,0.75,C,0.75,'#8a5a32');P(x,C/2,z,0.9,C,0.5,'#8a5a32');P(x,C/2,z,0.5,C,0.9,'#8a5a32');const fc=['#e84a5a','#f0d040','#f4f0f0','#c86ae0','#ff9a3a'];
    for(let k=0;k<14;k++){const a=k*0.9,y=0.8+k*(C-2)/14;P(x+Math.cos(a)*0.5,y,z+Math.sin(a)*0.5,0.22,0.18,0.22,k%2?'#5a8a3a':fc[k%5])}P(x,C-0.4,z,2.6,0.3,0.3,'#6a4428');P(x,C-0.4,z,0.3,0.3,2.6,'#6a4428');P(x,2.6,z+0.5,0.2,0.3,0.2,'#6a4428');
    if(sx){P(x+sx*0.5,6.4,z,0.06,2.4,0.9,'#3f7a3a');P(x+sx*0.53,6.6,z,0.05,0.5,0.5,'#e8c040')}}
  else if(race==='drowy'){P(x,C/2,z,1.1,C,1.1,'#2a2630');for(const [a,b] of [[0.56,0],[-0.56,0],[0,0.56],[0,-0.56]])P(x+a,C*0.5,z+b,Math.abs(a)?0.03:0.08,C*0.8,Math.abs(b)?0.03:0.08,'!#b06aff');P(x,0.3,z,1.5,0.6,1.5,'#1e1a24');P(x,C-0.5,z,1.5,0.6,1.5,'#1e1a24');
    for(const d of [-1,1])for(const e of [-1,1]){P(x+d*0.95,C-1.25,z+e*0.5,0.9,0.14,0.14,'#1e1a24');P(x+d*1.4,C-1.75,z+e*0.5,0.14,1.0,0.14,'#1e1a24')}P(x,2.6,z+0.6,0.2,0.3,0.2,'#5a2a7a');
    if(sx){P(x+sx*0.62,6.4,z,0.06,3.2,0.9,'#5a2a7a');rinRing((a,b,c,w,h,d,col)=>P(a+sx*0.03,b,c,0.04,h,d,col),x+sx*0.62,6.8,z,0.3,8,0.12,'#c8c0d8','x')}}
  else if(race==='saurianie'){P(x,C/2,z,1.1,C,1.1,'#c8a870');P(x,0.3,z,1.9,0.6,1.9,'#b09060');P(x,0.8,z,1.5,0.4,1.5,'#b89868');for(const y of [2.0,C-2.6])P(x,y,z,1.2,0.3,1.2,'#2a8a70');
    for(let k=0;k<4;k++)for(const d of [-1,1])P(x+(k%2?0.2:-0.2),3+k*1.1,z+d*0.56,0.5,0.25,0.04,'#8a6a40');P(x,C-1.2,z,1.7,0.6,1.7,'#b09060');P(x,C-0.5,z,2.1,0.5,2.1,'#c8a870');
    const fc=['#b8402a','#3aa88a','#d9b23a'];for(let q=0;q<8;q++){const a=q/8*Math.PI*2;P(x+Math.cos(a)*0.9,C-1.65,z+Math.sin(a)*0.9,0.18,0.7,0.18,fc[q%3])}P(x,2.6,z+0.6,0.22,0.3,0.2,'#8a6a3a');
    if(sx){P(x+sx*0.62,6.4,z,0.06,3.0,0.9,'#2a8a70');rinRing((a,b,c,w,h,d,col)=>P(a+sx*0.03,b,c,0.04,h,d,col),x+sx*0.62,6.8,z,0.28,10,0.14,'#d9b23a','x')}}}

/* ---------- posągi strażnicze (zamiast lwów) ---------- */
function rinStatue(P,race,x,y0,z,S){const st=S||{w:'#8e8994',wd:'#6e6a72',wl:'#a8a4ac'};
  if(race==='elfy'){P(x,y0,z,1.4,0.5,2.0,'#d8d4c8');P(x,y0+0.85,z,0.7,0.7,1.5,'#e8e4da');for(const a of [-0.25,0.25])for(const b of [-0.55,0.55])P(x+a,y0+0.45,z+b,0.16,0.6,0.16,'#e8e4da');P(x,y0+1.4,z+0.7,0.32,0.7,0.32,'#e8e4da');P(x,y0+1.8,z+0.95,0.32,0.32,0.6,'#e8e4da');
    for(const d of [-1,1]){P(x+d*0.22,y0+2.2,z+0.85,0.06,0.5,0.06,'#f0ece4');P(x+d*0.38,y0+2.45,z+0.85,0.3,0.06,0.06,'#f0ece4');P(x+d*0.22,y0+2.4,z+0.65,0.06,0.06,0.3,'#f0ece4')}}
  else if(race==='krasnoludy'){P(x,y0,z,1.6,0.5,1.6,st.wd);P(x,y0+0.65,z,0.9,0.8,0.6,st.wl);P(x,y0+1.45,z,1.2,1.0,0.8,st.wl);P(x,y0+2.2,z,0.6,0.55,0.55,st.wl);P(x,y0+1.8,z+0.32,0.55,0.75,0.18,st.w);P(x,y0+2.55,z,0.72,0.2,0.66,st.wd);
    P(x+0.75,y0+1.5,z+0.2,0.1,2.0,0.1,st.wd);P(x+0.75,y0+2.3,z+0.38,0.08,0.6,0.5,st.wl)}
  else if(race==='orkowie'){P(x,y0+0.25,z,1.2,1.0,1.2,'#7a5030');P(x,y0+0.78,z,1.25,0.06,1.25,'#d8c8a0');for(const y of [y0-0.05,y0+0.55])P(x,y,z,1.26,0.08,1.26,'#a8302a');
    for(const d of [-1,1]){P(x+d*0.85,y0+1.1,z-0.6,0.1,3.0,0.1,'#4a3020');P(x+d*0.85,y0+2.75,z-0.6,0.42,0.42,0.42,'#e8dcc0');P(x+d*0.85,y0+2.75,z-0.38,0.3,0.1,0.04,'#1a1410')}}
  else if(race==='niziolki'){P(x,y0+0.15,z,1.1,0.8,1.1,'#8a5a32');for(const y of [y0-0.1,y0+0.4])P(x,y,z,1.14,0.08,1.14,'#3a3a40');P(x,y0+1.15,z,1.3,1.2,1.3,'#5a8a3a');P(x,y0+1.95,z,0.8,0.6,0.8,'#6aa04a');for(const [a,b,c] of [[0.5,0.3,'#e84a5a'],[-0.4,0.5,'#f0d040'],[0.2,-0.55,'#f4f0f0']])P(x+a,y0+1.4,z+b,0.18,0.18,0.18,c)}
  else if(race==='drowy'){P(x,y0,z,1.2,0.4,1.6,'#1e1a24');P(x,y0+0.55,z+0.3,0.8,0.5,0.8,'#2a2630');P(x,y0+0.75,z-0.5,1.1,0.8,1.1,'#2a2630');for(const a of [-0.18,0.18])P(x+a,y0+0.7,z+0.72,0.1,0.1,0.06,'!#ff4a6a');
    for(const d of [-1,1])for(let k=0;k<4;k++){const zz=z+0.6-k*0.35;P(x+d*0.75,y0+0.7,zz,0.7,0.12,0.12,'#1e1a24');P(x+d*1.1,y0+0.4,zz,0.12,0.6,0.12,'#1e1a24')}}
  else if(race==='saurianie'){for(let k=0;k<4;k++)P(x,y0+k*0.35,z,1.3-k*0.2,0.35,1.3-k*0.2,k%2?'#3aa88a':'#2a8a70');P(x,y0+1.7,z+0.3,0.35,1.0,0.35,'#2a8a70');P(x,y0+2.25,z+0.55,0.5,0.35,0.7,'#3aa88a');
    for(const a of [-0.18,0.18])P(x+a,y0+2.35,z+0.85,0.08,0.08,0.06,'!#ffd34d');const fc=['#b8402a','#d9b23a','#3aa88a'];for(let q=0;q<3;q++)P(x+(q-1)*0.22,y0+2.6,z+0.35,0.12,0.5,0.1,fc[q])}}

/* ---------- lampy wiszące (zamiast żyrandoli) ---------- */
function rinHang(P,race,x,z,C,big){const y=C-(big?2.6:1.6),r=big?1:0.6;
  if(race==='elfy'){P(x,(y+C)/2,z,0.05,C-y,0.05,'#5aa04a');P(x,y+0.4,z,1.6*r,0.12,1.6*r,'#4f8a3e');for(let q=0;q<6;q++){const a=q/6*Math.PI*2;P(x+Math.cos(a)*0.7*r,y-0.1-(q%2)*0.3,z+Math.sin(a)*0.7*r,0.26,0.26,0.26,q%2?'!#b8f0ff':'!#e8ffb0')}P(x,y-0.2,z,0.36,0.36,0.36,'!#f0ffe0')}
  else if(race==='krasnoludy'||race==='orkowie'||race==='saurianie'){const met=race==='saurianie'?'#8a6a3a':race==='orkowie'?'#3a3030':'#3a3a40';P(x,(y+C)/2,z,0.06,C-y,0.06,'#2a2a30');for(const d of [-1,1])P(x+d*0.5*r,y+0.6,z,0.04,1.0,0.04,'#2a2a30');
    P(x,y,z,1.3*r,0.4,1.3*r,met);P(x,y+0.3,z,0.9*r,0.35,0.9*r,'!#ff8a2a');P(x,y+0.5,z,0.45*r,0.3,0.45*r,'!#ffd27a');if(race==='orkowie')for(const d of [-0.5,0.5])P(x+d,y-0.4,z,0.08,0.5,0.08,'#e8dcc0')}
  else if(race==='niziolki'){P(x,(y+C)/2,z,0.06,C-y,0.06,'#6a4428');P(x,y,z,2.4*r,0.12,0.28,'#6a4428');P(x,y,z,0.28,0.12,2.4*r,'#6a4428');rinRing(P,x,y,z,1.1*r,12,0.22,'#6a4428');for(let q=0;q<6;q++){const a=q/6*Math.PI*2;P(x+Math.cos(a)*1.1*r,y+0.2,z+Math.sin(a)*1.1*r,0.1,0.25,0.1,'#e8c870');P(x+Math.cos(a)*1.1*r,y+0.38,z+Math.sin(a)*1.1*r,0.06,0.1,0.06,'!#ffd27a')}}
  else if(race==='drowy'){P(x,(y+C)/2,z,0.04,C-y,0.04,'#c8c0d8');P(x,y,z,0.4,1.1,0.4,'!#b06aff');for(const [a,b,h] of [[0.35,0,0.7],[-0.35,0.1,0.6],[0,0.35,0.8],[0.1,-0.35,0.5]])P(x+a,y+0.1,z+b,0.22,h,0.22,'!#d08aff')}}

/* ---------- ołtarze ---------- */
function rinAltar(P,race,x,z,k,s,S){const st=S||{w:'#8e8994',wd:'#6e6a72',wl:'#a8a4ac'};k=k||1;
  if(race==='elfy'){rinRing(P,x,0.2,z,1.5*k,16,0.45*k,'#d8d4c8');P(x,0.12,z,2.4*k,0.1,2.4*k,'#d8d4c8');P(x,0.24,z,2.2*k,0.06,2.2*k,'!#8ad8ff');P(x,1.4*k,z-0.9*k,0.22*k,2.4*k,0.22*k,'#e8ecf0');P(x,2.7*k,z-0.9*k,2.0*k,0.9*k,1.4*k,'#c8e8d0');P(x+0.6*k,2.3*k,z-0.6*k,0.9*k,0.6*k,0.9*k,'#b8e0c8');for(const [a,b] of [[0.7,0],[-0.6,0.3],[0.2,-0.5]])P(x+a*k,2.2*k,z-0.9*k+b*k,0.16,0.16,0.16,'!#f0fff0');if(s)rinLight(s,x,1,z,6*k,0.9,[0.6,0.85,1])}
  else if(race==='krasnoludy'){P(x,0.45*k,z,1.8*k,0.9*k,1.1*k,st.wd);P(x,1.0*k,z,1.5*k,0.25*k,0.55*k,'#3a3a40');P(x+0.85*k,1.0*k,z,0.4*k,0.18*k,0.3*k,'#3a3a40');P(x,0.75*k,z-1.0*k,2.6*k,1.5*k,0.9*k,'#55525a');P(x,0.75*k,z-0.6*k,1.6*k,0.8*k,0.2*k,'#1a1612');P(x,0.6*k,z-0.55*k,1.2*k,0.4*k,0.2*k,'!#ff8a2a');P(x,0.85*k,z-0.55*k,0.6*k,0.3*k,0.2*k,'!#ffd27a');if(s)rinLight(s,x,1,z,7*k,1.1,[1,0.55,0.25])}
  else if(race==='orkowie'){rinRing(P,x,0.2,z,1.2*k,12,0.45*k,'#5a5048');P(x,0.15,z,1.6*k,0.1,1.6*k,'#2a1a10');P(x,0.4,z,1.0*k,0.4,1.0*k,'!#ff8a2e');P(x,0.7,z,0.5*k,0.4,0.5*k,'!#ffd34d');for(const [a,b] of [[1.6,0.4],[-1.6,0.3],[1.3,-0.9]])P(x+a*k,0.22,z+b*k,0.42*k,0.4*k,0.42*k,'#e8dcc0');if(s)rinLight(s,x,1,z,7*k,1.2,[1,0.5,0.22])}
  else if(race==='niziolki'){P(x,0.8*k,z,3.0*k,0.12,1.3*k,'#8a5a32');for(const a of [-1.3,1.3])for(const b of [-0.5,0.5])P(x+a*k,0.4*k,z+b*k,0.14,0.8*k,0.14,'#6a4428');P(x,0.82*k,z,2.6*k,0.02,1.0*k,'#f0ece0');
    for(const [a,b,c,w,h] of [[-1.0,0,'#d8b24a',0.3,0.9],[-0.7,0.1,'#d8b24a',0.3,0.8],[-0.2,0.2,'#d8782a',0.5,0.4],[0.4,-0.1,'#c8902a',0.6,0.25],[0.9,0.2,'#c8402a',0.16,0.16],[1.05,0,'#c8402a',0.16,0.16],[0.7,-0.3,'#e8e0d0',0.2,0.4]])P(x+a*k,0.88*k+h/2,z+b*k,w,h,w,c)}
  else if(race==='drowy'){P(x,0.5*k,z,2.0*k,1.0*k,1.2*k,'#1e1a24');P(x,1.02*k,z,2.1*k,0.06,1.3*k,'#5a2a7a');P(x,1.2*k,z,0.6*k,0.3*k,0.6*k,'!#b06aff');P(x,1.5*k,z,0.3*k,0.4*k,0.3*k,'!#e0b0ff');P(x,2.4*k,z-0.9*k,1.2*k,0.8*k,1.0*k,'#2a2630');P(x,2.6*k,z-1.6*k,1.6*k,1.2*k,1.4*k,'#2a2630');
    for(const d of [-1,1])for(let q=0;q<4;q++){const zz=z-0.5*k-q*0.4*k;P(x+d*1.1*k,2.5*k,zz,1.2*k,0.16,0.16,'#1e1a24');P(x+d*1.7*k,1.6*k,zz,0.16,1.8*k,0.16,'#1e1a24')}for(const a of [-0.2,0.2])P(x+a*k,2.5*k,z-0.38*k,0.12,0.12,0.06,'!#ff4a6a');if(s)rinLight(s,x,1.6,z,6*k,0.9,[0.7,0.4,1])}
  else if(race==='saurianie'){for(let q=0;q<3;q++)P(x,0.2+q*0.4,z-q*0.2*k,(3.0-q*0.8)*k,0.4,(2.2-q*0.5)*k,q%2?'#c8a870':'#b09060');P(x,1.45,z-0.4*k,1.0*k,0.5,0.8*k,'#2a8a70');rinRing(P,x,3.4*k,z-1.0*k,1.3*k,16,0.32*k,'#d9b23a','z');P(x,3.4*k,z-1.02*k,1.4*k,1.4*k,0.08,'#e8c84a');
    for(const d of [-1,1]){P(x+d*1.6*k,0.6,z+0.4*k,0.5,1.2,0.5,'#b09060');P(x+d*1.6*k,1.3,z+0.4*k,0.7,0.2,0.7,'#8a6a3a');P(x+d*1.6*k,1.5,z+0.4*k,0.45,0.3,0.45,'!#ff8a2a')}if(s)rinLight(s,x,1.6,z,7*k,1,[1,0.7,0.35])}}

/* ---------- symbol wiary na ścianie (zamiast krzyża) ---------- */
function rinSymbol(P,race,x,y,z,k){k=k||1;
  if(race==='elfy'){P(x,y,z,0.9*k,1.8*k,0.08,'#d8dce0');P(x,y,z+0.03,0.08,1.6*k,0.08,'#a8b0b8');for(let q=0;q<3;q++)for(const d of [-1,1])P(x+d*0.22*k,y+0.4*k-q*0.4*k,z+0.03,0.36*k,0.06,0.08,'#a8b0b8')}
  else if(race==='krasnoludy'){P(x,y,z,0.2*k,2.0*k,0.1,'#d9b23a');P(x,y+0.8*k,z,1.2*k,0.6*k,0.1,'#d9b23a');rinRing(P,x,y+0.2*k,z,1.2*k,16,0.2*k,'!#ff9a3a','z')}
  else if(race==='orkowie'){P(x,y,z,0.9*k,0.9*k,0.3,'#e8dcc0');for(const a of [-0.22,0.22])P(x+a*k,y+0.08*k,z+0.16,0.22*k,0.22*k,0.04,'#1a1410');P(x,y-0.3*k,z+0.16,0.5*k,0.1,0.04,'#1a1410');for(const d of [-1,1]){P(x+d*0.75*k,y+0.3*k,z,0.7*k,0.2*k,0.2,'#e8dcc0');P(x+d*1.1*k,y+0.7*k,z,0.2*k,0.7*k,0.2,'#e8dcc0')}P(x,y,z-0.05,2.6*k,2.6*k,0.04,'#7a2a1a')}
  else if(race==='niziolki'){rinRing(P,x,y,z,0.9*k,14,0.28*k,'#d8b24a','z');for(let q=0;q<8;q++){const a=q/8*Math.PI*2;P(x+Math.cos(a)*0.45*k,y+Math.sin(a)*0.45*k,z,0.12,0.12,0.06,'#c8902a')}P(x,y,z,0.4*k,0.4*k,0.08,'#e8c040')}
  else if(race==='drowy'){rinRing(P,x,y,z,0.9*k,16,0.1,'#d8d0e8','z');rinRing(P,x,y,z,0.5*k,12,0.08,'#d8d0e8','z');for(let q=0;q<4;q++){const a=q/4*Math.PI;P(x,y,z,Math.abs(Math.cos(a))*1.8*k+0.05,Math.abs(Math.sin(a))*1.8*k+0.05,0.04,'#d8d0e8')}P(x,y,z+0.03,0.4*k,0.3*k,0.06,'#5a2a7a');P(x,y-0.3*k,z+0.03,0.5*k,0.4*k,0.06,'#5a2a7a')}
  else if(race==='saurianie'){rinRing(P,x,y,z,0.9*k,16,0.26*k,'#d9b23a','z');P(x,y,z,1.2*k,1.2*k,0.06,'#e8c84a');for(let q=0;q<8;q++){const a=q/8*Math.PI*2;P(x+Math.cos(a)*1.35*k,y+Math.sin(a)*1.35*k,z,0.2*k,0.2*k,0.06,'#d9902a')}}}

/* ---------- SALA TRONOWA ---------- */
function raceThroneDress(L,s,race,G){if(!race||race==='ludzie'||!RIN[race])return;const R=RIN[race],{X,Z,C,W,D,ty,TZ,ZB,ZF,HX,S}=G,P=rinP(L),under=race==='krasnoludy'||race==='drowy';
  rinStrip(L,['cols','throne','lions','chand','candel','armor','carpet','shields','windows','portal'].concat(race==='elfy'||race==='niziolki'?['chests']:[]));s.winL=[];s.winC=[];
  for(const l of s.lights)l[5]=R.light.slice();
  for(let j=6;j<D-4;j+=6)for(const i of [6,W-7]){const x=X(i+0.5);rinColumn(P,race,x,Z(j+0.5),C,x<0?1:-1,S)}
  /* chodnik przez nawę */const cz=Z(D/2)+3,cl=D-10,rr=rinRnd(W*31+D);
  if(R.car){P(0,0.02,cz,4,0.04,cl,R.car[0]);for(const sx of [-1,1])P(sx*1.85,0.03,cz,0.22,0.04,cl,R.car[1]);for(let z=cz-cl/2+1.5;z<cz+cl/2-1;z+=3)P(0,0.035,z,0.7,0.035,0.7,R.car[1])}
  else if(race==='orkowie'){for(let z=cz-cl/2+1.2;z<cz+cl/2;z+=2.3)P((rr()-0.5)*0.8,0.03,z,2.6+rr()*0.8,0.05,2.0+rr()*0.5,['#7a6448','#5a5048','#8a7a60','#4a4038'][Math.floor(rr()*4)]);for(let k=0;k<40;k++)P(X(2+rr()*(W-4)),0.012,Z(2+rr()*(D-4)),0.5,0.015,0.06,'#c8a85a')}
  else if(race==='niziolki'){const pc=['#c8402a','#e8c040','#3f7a3a','#3a6a9a','#a87a3a'];let q=0;for(let z=cz-cl/2+0.67;z<cz+cl/2;z+=1.33){for(const x of [-1.33,0,1.33])P(x,0.03,z,1.3,0.04,1.3,pc[(q++)%5])}}
  if(race==='elfy'||race==='saurianie'){const wc=race==='elfy'?'#4a8ac8':'#2a9a9a';for(const sx of [-1,1]){P(sx*4.2,0.012,1,1.0,0.02,27,'#d8d4c8');P(sx*4.2,0.02,1,0.7,0.02,26.6,wc);for(let z=-12;z<14;z+=2.6+rr()*2)P(sx*4.2+(rr()-0.5)*0.3,0.03,z,0.34,0.02,0.34,race==='elfy'?'#5aa04a':'#e86a8a')}}
  /* tron */const T=TZ,y=ty;
  if(race==='elfy'){P(0,y+0.6,T,1.8,0.5,1.3,'#c8b080');P(0,y+0.88,T+0.05,1.6,0.1,1.1,'#3f8a5a');P(0,y+2.6,T-0.7,1.6,3.2,0.12,'#b8a070');for(let k=0;k<8;k++){const xx=1.0+Math.sin(k/7*Math.PI)*0.45;for(const d of [-1,1])P(d*xx,y+1.0+k*0.62,T-0.6,0.34,0.66,0.34,'#8a6a44')}
    P(0,y+5.8,T-0.4,3.4,1.2,2.2,'#4f9a3e');P(0,y+6.5,T-0.4,2.2,0.8,1.6,'#6ab84f');P(0,y+4.6,T-0.62,0.4,0.4,0.1,'!#c8f0ff');for(const d of [-1,1])P(d*0.95,y+1.1,T+0.05,0.28,0.6,1.2,'#c8b080');
    P(3.2,y+0.55,T+0.1,1.2,0.5,1.0,'#c8b080');P(3.2,y+1.8,T-0.4,1.1,2.2,0.12,'#b8a070');P(3.2,y+3.2,T-0.35,1.6,0.8,1.0,'#5aa04a')}
  else if(race==='krasnoludy'){P(0,y+0.5,T,2.4,0.8,1.6,S.wd);P(0,y+0.95,T+0.1,1.8,0.12,1.2,'#7a1f1f');P(0,y+2.2,T-0.6,2.4,2.8,0.4,S.w);P(0,y+3.9,T-0.6,1.8,0.6,0.4,S.w);P(0,y+4.4,T-0.6,1.0,0.5,0.4,S.w);P(0,y+3.62,T-0.38,2.5,0.1,0.06,'#d9b23a');P(0,y+3.0,T-0.37,0.8,0.5,0.06,'#d9b23a');P(0,y+3.0,T-0.33,0.25,0.25,0.06,'!#ff6a3a');
    for(const d of [-1,1]){P(d*1.25,y+1.3,T,0.5,0.9,1.5,S.wl);P(d*1.25,y+1.8,T+0.5,0.55,0.12,0.55,'#d9b23a');P(d*2.6,y+0.6,T+0.3,0.9,1.2,0.9,S.wd);P(d*2.6,y+1.35,T+0.3,0.6,0.4,0.6,'!#ff8a2a');P(d*2.6,y+1.6,T+0.3,0.3,0.3,0.3,'!#ffd27a');rinLight(s,d*2.6,y+1.6,T+0.8,6,0.9,[1,0.6,0.3])}
    P(4.2,y+0.45,T+0.1,1.4,0.6,1.1,S.wd);P(4.2,y+1.6,T-0.4,1.4,1.8,0.3,S.w);P(4.2,y+2.55,T-0.4,1.0,0.3,0.3,'#d9b23a')}
  else if(race==='orkowie'){P(0,y+0.45,T,2.6,0.7,1.8,'#4a3020');P(0,y+0.85,T+0.1,2.2,0.15,1.5,'#8a7a60');P(0,y+2.2,T-0.7,1.8,2.6,0.1,'#6a5040');for(let k=0;k<7;k++){const xx=0.95+k*0.12-(k>4?(k-4)*0.35:0);for(const d of [-1,1])P(d*xx,y+1.2+k*0.65,T-0.6,0.3,0.7,0.3,'#e8dcc0')}
    P(0,y+3.7,T-0.65,0.7,0.7,0.6,'#e8dcc0');for(const a of [-0.17,0.17])P(a,y+3.8,T-0.33,0.18,0.18,0.04,'#1a1410');for(const d of [-1,1]){P(d*1.25,y+1.2,T+0.1,0.45,0.8,1.5,'#4a3020');P(d*1.25,y+1.7,T+0.6,0.4,0.4,0.4,'#e8dcc0')}
    P(3.4,y+0.4,T+0.1,1.4,0.6,1.1,'#4a3020');P(3.4,y+0.75,T+0.15,1.2,0.1,0.9,'#8a7a60');P(3.4,y+1.6,T-0.4,1.2,1.8,0.1,'#6a5040')}
  else if(race==='niziolki'){P(0,y+0.45,T,2.2,0.7,1.6,'#6a4428');P(0,y+0.9,T+0.05,1.9,0.3,1.4,'#3f7a3a');P(0,y+2.0,T-0.6,2.0,2.2,0.4,'#3f7a3a');P(0,y+3.2,T-0.6,1.6,0.3,0.45,'#6a4428');for(const d of [-1,1])P(d*1.05,y+1.25,T,0.4,0.6,1.5,'#3f7a3a');for(const a of [-0.5,0,0.5])P(a,y+2.2,T-0.38,0.08,0.08,0.04,'#e8c040');
    P(0,y+0.35,T+1.3,0.9,0.4,0.6,'#3f7a3a');P(1.7,y+0.6,T+0.6,0.7,0.06,0.7,'#8a5a32');P(1.7,y+0.3,T+0.6,0.1,0.6,0.1,'#6a4428');P(1.6,y+0.72,T+0.5,0.2,0.18,0.2,'#e8e0d0');P(1.85,y+0.68,T+0.75,0.3,0.1,0.3,'#d8a43a');
    P(3.4,y+0.4,T+0.1,1.4,0.6,1.1,'#6a4428');P(3.4,y+0.75,T+0.15,1.2,0.25,1.0,'#a8402a');P(3.4,y+1.6,T-0.4,1.3,1.6,0.35,'#a8402a')}
  else if(race==='drowy'){P(0,y+0.5,T,2.0,0.8,1.5,'#1e1a24');P(0,y+0.95,T+0.05,1.7,0.1,1.2,'#5a2a7a');P(0,y+2.8,T-0.6,1.4,3.8,0.3,'#2a2630');P(0,y+4.4,T-0.43,0.45,0.45,0.1,'!#c890ff');P(0,y+5.0,T-0.5,1.0,0.6,0.8,'#2a2630');P(0,y+5.1,T-1.1,1.2,0.9,1.0,'#2a2630');
    for(const d of [-1,1])for(let k=0;k<4;k++){P(d*1.5,y+3.2+k*0.45,T-0.4+k*0.12,1.2,0.16,0.16,'#1e1a24');P(d*2.1,y+2.4+k*0.45,T-0.4+k*0.12,0.16,1.6,0.16,'#1e1a24')}
    P(3.4,y+0.45,T+0.1,1.3,0.6,1.1,'#1e1a24');P(3.4,y+1.8,T-0.4,1.0,2.4,0.25,'#2a2630');P(3.4,y+3.1,T-0.35,0.3,0.3,0.1,'!#c890ff');rinLight(s,0,y+4.4,T+0.5,6,0.8,[0.7,0.4,1])}
  else if(race==='saurianie'){P(0,y+0.3,T,3.2,0.6,2.4,'#b09060');P(0,y+0.8,T-0.1,2.4,0.4,1.8,'#c8a870');P(0,y+1.3,T,1.6,0.6,1.1,'#c8a870');P(0,y+1.65,T+0.05,1.4,0.1,0.9,'#2a8a70');P(0,y+2.4,T-0.5,1.4,2.0,0.3,'#c8a870');
    rinRing(P,0,y+3.9,T-0.7,1.6,18,0.34,'#d9b23a','z');P(0,y+3.9,T-0.74,1.8,1.8,0.08,'#e8c84a');for(let q=0;q<7;q++){const a=Math.PI*(0.15+q*0.7/6);P(Math.cos(a)*2.3,y+3.9+Math.sin(a)*2.3,T-0.75,0.22,0.7,0.1,['#b8402a','#3aa88a','#d9b23a'][q%3])}
    P(3.4,y+0.45,T+0.1,1.3,0.6,1.1,'#b09060');P(3.4,y+1.6,T-0.4,1.1,1.8,0.25,'#c8a870');rinRing(P,3.4,y+2.8,T-0.42,0.5,10,0.16,'#d9b23a','z')}
  /* tło za tronem: kotara w barwach rasy i symbol */{const bh=Math.min(7.6,C-1.4);P(0,1.2+bh/2,ZB+0.06,6.4,bh,0.08,R.ban[0]);P(0,1.2+bh/2,ZB+0.09,5.6,bh-0.6,0.06,darker(R.ban[0],0.8));rinSymbol(P,race,0,Math.min(7.6,C-2.0),ZB+0.16,1.3)}raceThroneShape(L,s,race,G,P);
  /* posągi przy podeście */for(const sx of [-1,1])rinStatue(P,race,sx*5.6,1.15,Z(5.6),S);
  /* lampy wiszące */for(let j=9;j<D-4;j+=6)rinHang(P,race,0,Z(j+0.5),C,1);
  /* kandelabry wzdłuż chodnika */for(let j=11;j<D-6;j+=6)for(const sx of [-1,1]){const x=sx*2.9,z=Z(j)+0.5;
    if(race==='elfy'){P(x,0.3,z,0.7,0.6,0.7,'#d8d4c8');P(x,1.0,z,0.12,1.2,0.12,'#7a5a3a');P(x,1.8,z,0.8,0.6,0.8,'#5aa04a');P(x+0.2,1.95,z,0.12,0.12,0.12,'!#f0e8ff');P(x-0.2,1.85,z+0.2,0.12,0.12,0.12,'!#f0e8ff')}
    else if(race==='krasnoludy'){P(x,0.4,z,0.7,0.8,0.7,S.wd);P(x,0.9,z,0.85,0.2,0.85,S.wl);P(x,1.1,z,0.5,0.3,0.5,'!#ff8a2a');rinLight(s,x,1.3,z,5,0.6,[1,0.6,0.3])}
    else if(race==='orkowie'){P(x,1.0,z,0.15,2.0,0.15,'#4a3020');P(x,2.0,z,0.26,0.3,0.26,'#6a4a2a');P(x,2.3,z,0.3,0.4,0.3,'!#ff8a2a');P(x,2.55,z,0.16,0.2,0.16,'!#ffd27a')}
    else if(race==='niziolki'){P(x,0.5,z,0.4,1.0,0.4,'#8a5a32');P(x,1.1,z,0.8,0.3,0.8,'#c8a060');for(const [a,b,c] of [[0.2,0.1,'#e84a5a'],[-0.2,0,'#f0d040'],[0,-0.2,'#c86ae0'],[0.1,0.25,'#f4f0f0']])P(x+a,1.35,z+b,0.18,0.18,0.18,c)}
    else if(race==='drowy'){P(x,0.5,z,0.18,1.0,0.18,'#d8d0e8');P(x,1.05,z,0.8,0.2,0.8,'!#7af0e0');P(x+0.3,0.25,z+0.25,0.1,0.5,0.1,'#d8d0e8');P(x+0.3,0.5,z+0.25,0.35,0.1,0.35,'!#7af0e0')}
    else if(race==='saurianie'){P(x,0.5,z,0.4,1.0,0.4,'#b09060');P(x,1.1,z,0.8,0.25,0.8,'#8a6a3a');P(x,1.3,z,0.5,0.3,0.5,'!#ff8a2a')}}
  /* wnęki przy ścianach (zamiast zbroi) i ozdoby ścienne (zamiast tarcz) */for(const sx of [-1,1]){for(const j of [8,18,27]){const z=Z(j+0.5),x2=sx*(HX-0.6);
      if(race==='elfy'){P(x2,0.3,z,0.9,0.6,0.9,'#d8d4c8');P(x2,1.4,z-0.3,0.12,1.6,0.12,'#d9b23a');P(x2,2.2,z,0.12,0.12,0.7,'#d9b23a');P(x2,1.3,z+0.3,0.1,1.4,0.1,'#d9b23a');for(let k=0;k<4;k++)P(x2,1.5,z-0.18+k*0.12,0.02,1.2,0.02,'#f0f0f0')}
      else if(race==='krasnoludy'){P(x2,0.3,z,0.9,0.6,0.9,S.wd);P(x2,1.3,z,0.8,1.1,0.55,'#8a8f98');P(x2,2.15,z,0.55,0.45,0.55,'#a0a6ae');P(x2,1.95,z+0.3,0.4,0.4,0.1,'#8a5a30');P(x2-sx*0.35,1.5,z+0.6,0.08,2.4,0.08,'#6b4528');P(x2-sx*0.35,2.5,z+0.75,0.08,0.6,0.4,'#b4bac2')}
      else if(race==='orkowie'){P(x2,0.6,z,0.3,1.2,1.4,'#4a3020');for(const q of [-0.4,0,0.4]){P(x2-sx*0.1,1.4,z+q,0.08,1.8,0.08,'#5a3a22');P(x2-sx*0.1,2.2,z+q,0.08,0.4,0.35,'#6a6a70')}}
      else if(race==='niziolki'){P(x2,1.0,z,0.6,2.0,0.95,'#8a5a32');for(const yy of [0.6,1.2,1.8]){P(x2,yy,z,0.62,0.06,0.95,'#6a4428');for(let q=0;q<3;q++)P(x2-sx*0.05,yy+0.15,z-0.3+q*0.3,0.22,0.24,0.22,['#d8a43a','#c8402a','#e8e0c8','#7aba50'][(q+Math.round(yy*5))%4])}P(x2-sx*0.2,2.4,z,0.2,0.5,0.3,'#a8603a')}
      else if(race==='drowy'){P(x2,0.5,z,0.8,1.0,0.8,'#2e2a38');P(x2,0.9,z,0.86,0.3,0.86,'#e0dce8');P(x2,1.4,z,0.35,0.8,0.35,'!#b06aff');P(x2+0.15,1.25,z+0.15,0.2,0.5,0.2,'!#d08aff')}
      else if(race==='saurianie'){P(x2,0.35,z,0.7,0.7,0.7,'#2a8a70');P(x2,0.75,z,0.5,0.1,0.5,'#3aa88a');P(x2-sx*0.3,1.4,z+0.3,0.08,2.8,0.08,'#6a4a2a');for(let q=0;q<3;q++)P(x2-sx*0.3,2.7+q*0.12,z+0.3+(q-1)*0.12,0.1,0.5,0.06,['#b8402a','#d9b23a','#3aa88a'][q])}}
    for(const j of [15,24.5]){const z=Z(j+0.5),x2=sx*(HX-0.1);
      if(race==='elfy'){P(x2,3.2,z,0.08,1.6,0.8,'#2f6e46');P(x2-sx*0.05,3.2,z,0.06,1.0,0.4,'#d8dce0')}
      else if(race==='krasnoludy'){P(x2,3.2,z,0.1,1.3,1.3,'#5a4a3a');rinRing((a,b,c,w,h,d,col)=>P(x2-sx*0.03,b,c,0.06,h,d,col),x2,3.2,z,0.62,12,0.2,'#c9a24a','x');P(x2-sx*0.06,3.2,z,0.08,0.4,0.4,'#c9a24a')}
      else if(race==='orkowie'){P(x2,3.2,z,0.1,1.4,1.1,'#7a5a3a');P(x2-sx*0.04,3.2,z,0.06,1.4,0.25,'#a8302a');P(x2-sx*0.07,3.3,z,0.08,0.4,0.4,'#e8dcc0')}
      else if(race==='niziolki'){P(x2,3.0,z,0.08,1.3,1.7,'#8a5a32');P(x2-sx*0.04,3.0,z,0.06,1.1,1.5,'#a8d8f0');P(x2-sx*0.06,2.65,z,0.05,0.4,1.5,'#6aa04a');P(x2-sx*0.06,3.2,z+0.3,0.05,0.3,0.3,'#f0e060')}
      else if(race==='drowy'){rinRing((a,b,c,w,h,d,col)=>P(x2,b,c,0.05,h,d,col),x2,3.2,z,0.65,10,0.16,'#d8d0e8','x');P(x2,3.2,z,0.05,1.4,0.04,'#d8d0e8');P(x2,3.2,z,0.05,0.04,1.4,'#d8d0e8');P(x2-sx*0.03,3.2,z,0.06,0.35,0.35,'#5a2a7a')}
      else if(race==='saurianie'){P(x2,3.2,z,0.05,1.8,1.4,'#d4bc8c');for(let q=0;q<6;q++)P(x2-sx*0.03,2.6+Math.floor(q/2)*0.6,z-0.3+(q%2)*0.6,0.04,0.35,0.35,['#b8402a','#2a8a70','#d9b23a'][q%3])}}}
  /* ściany: pnącza / runy / skóry / girlandy / kryształy */const wr=rinRnd(D*17+W);for(const sx of [-1,1]){const xw=sx*(HX-0.05);
    if(race==='elfy'){P(xw,C-0.6,0,0.06,0.5,D-2,'#4f8a3e');for(let z=ZB+1;z<ZF;z+=1.3+wr()*1.5)P(xw-sx*0.02,C-1.4-wr()*1.2,z,0.04,1.2+wr()*1.6,0.14,'#5aa04a')}
    else if(race==='krasnoludy'){for(let z=ZB+2;z<ZF-1;z+=3){P(xw,3.0,z,0.04,0.3,1.2,'!#ff9a3a');P(xw,7.2,z+1.5,0.04,0.2,0.9,'!#ff9a3a')}for(let z=ZB+4;z<ZF;z+=8)rinLight(s,xw-sx*1.2,3.2,z,7,0.6,R.light)}
    else if(race==='orkowie'){for(let z=ZB+3;z<ZF-2;z+=4.3+wr()*2){P(xw,2.8+wr()*2,z,0.04,0.4,0.3,'#a8302a');P(xw,2.9+wr()*2,z+0.5,0.04,0.35,0.25,'#a8302a')}for(let z=ZB+6;z<ZF-4;z+=9){P(xw,4.8,z,0.05,2.2,1.6,'#7a6448');for(const d of [-1,1])P(xw-sx*0.3,6.2,z+d*0.5,0.5,0.12,0.12,'#e8dcc0')}}
    else if(race==='niziolki'){for(let z=ZB+1.5;z<ZF;z+=1.1)P(xw,C-0.9+Math.sin(z)*0.15,z,0.12,0.2,0.4,['#e84a5a','#f0d040','#5a8a3a','#f4f0f0'][Math.abs(Math.round(z))%4])}
    else if(race==='drowy'){for(let z=ZB+3;z<ZF-1;z+=4+wr()*3){P(xw-sx*0.3,0.5,z,0.5,1.0,0.5,'!#b06aff');P(xw-sx*0.45,0.3,z+0.4,0.3,0.6,0.3,'!#d08aff')}for(let z=ZB+4;z<ZF;z+=8)rinLight(s,xw-sx*1.4,1.2,z,7,0.6,R.light);for(const zc of [ZB+0.6,ZF-0.6])for(let q=0;q<4;q++)P(xw-sx*(0.3+q*0.5),C-0.6-q*0.5,zc,0.04,0.04,0.9+q*0.4,'#d8d0e8')}
    else if(race==='saurianie'){P(xw,2.8,0,0.05,0.3,D-2,'#2a8a70');for(let z=ZB+1;z<ZF;z+=1.2)P(xw-sx*0.01,2.8,z,0.05,0.16,0.4,z%2.4<1.2?'#d9b23a':'#b8402a')}}
  if(race==='krasnoludy'){for(const sx of [-1,1]){P(sx*10,0.25,ZB+2.6,1.6,0.5,1.2,'#d9b23a');P(sx*10,0.6,ZB+2.6,0.9,0.3,0.7,'#e8c84a');P(sx*3.4,0.02,1,0.12,0.02,28,'!#ff8a2a')}}}

/* ---------- KATEDRA → świątynia rasy ---------- */
function raceCathedralDress(L,s,race,G){if(!race||race==='ludzie'||!RIN[race])return;const R=RIN[race],{X,Z,W,D}=G,ce=s.ceil,P=rinP(L),S=s.v?kcStyle(s.v.race,s.v.sty):null,under=race==='krasnoludy'||race==='drowy';
  rinStrip(L,['pillars','pews','carpet','altar','cross','vit','rose','organ','chand','fonts','candles']);for(const l of s.lights)l[5]=R.light.slice();
  for(let j=3;j<D-3;j+=4)for(const i of [3,W-4])rinColumn(P,race,X(i+0.5),Z(j+0.5),ce,0,S);
  /* ławy */const bc={elfy:['#d8d4c8','#5a8a3a'],krasnoludy:['#6f6a73','#55525a'],orkowie:['#5a3a22','#8a7a60'],niziolki:['#a8784a','#c8402a'],drowy:['#28242f','#5a2a7a'],saurianie:['#b09060','#c8a050']}[race];
  for(let j=7;j<D-3;j+=2)for(const a of [4,W-6]){const x=X(a+1),z=Z(j+0.5);if(race==='orkowie'){P(x,0.25,z,2,0.5,0.5,bc[0]);P(x,0.52,z,1.8,0.06,0.5,bc[1])}else{P(x,0.4,z,2,0.14,0.6,bc[0]);for(const d of [-0.8,0.8])P(x+d,0.18,z,0.25,0.36,0.5,bc[0]);P(x,0.49,z,1.8,0.04,0.5,bc[1])}}
  /* chodnik */const rr=rinRnd(W*13+D*7);for(let q=0;q<D-6;q++){const z=Z(4+q+0.5);const c=race==='orkowie'?['#7a6448','#5a5048','#8a7a60'][q%3]:race==='niziolki'?['#c8402a','#e8c040','#3f7a3a','#3a6a9a'][q%4]:race==='elfy'?(q%2?'#4f8a3e':'#5a9a46'):(R.car?(q%2?R.car[0]:darker(R.car[0],1.15)):'#7a6a5a');P(0,0.015,z,2,0.02,1,c)}
  if(race==='elfy')for(let k=0;k<14;k++)P((rr()-0.5)*1.6,0.03,Z(4+rr()*(D-7)),0.14,0.03,0.14,['#e8e0f0','#f0d070','#f4a0c0'][k%3]);
  /* ołtarz, symbol i rozeta */rinAltar(P,race,0,Z(2.5),1,s,S);rinSymbol(P,race,0,4.6,Z(1)+0.12,1.1);
  if(!under&&R.win){for(let q=0;q<5;q++){P(X(1)+0.06,ce-2.6,Z(4+q*4),0.06,3.4,1,R.win[q%5]);P(X(W-1)-0.06,ce-2.6,Z(4+q*4),0.06,3.4,1,R.win[(q+2)%5])}for(let q=0;q<7;q++){const a=q/7*Math.PI;P(Math.cos(a)*1.6,ce-2.0+Math.sin(a)*0.9,Z(1)+0.06,0.6,0.6,0.06,R.win[q%5])}}
  else for(let q=0;q<5;q++)for(const sd of [-1,1]){const x=sd<0?X(1)+0.08:X(W-1)-0.08,z=Z(4+q*4);if(race==='krasnoludy'){P(x,ce-2.6,z,0.05,2.6,0.2,'!#ff9a3a');P(x,ce-2.0,z,0.05,0.2,0.8,'!#ff9a3a')}else{P(x,1.2,z,0.4,0.9,0.4,'!#b06aff');P(x,0.8,z+0.35,0.3,0.6,0.3,'!#d08aff')}rinLight(s,x-sd*1.0,2,z,6,0.5,R.light)}
  /* instrument / wyposażenie w miejscu organów */const ox=X(2),oz=Z(2);
  if(race==='elfy'){P(ox,0.3,oz,1.2,0.6,1.2,'#d8d4c8');P(ox,2.0,oz-0.8,0.18,2.8,0.18,'#d9b23a');P(ox,3.3,oz,0.18,0.18,1.8,'#d9b23a');P(ox,2.2,oz+0.8,0.16,2.2,0.16,'#d9b23a');for(let k=0;k<8;k++)P(ox,2.0,oz-0.6+k*0.17,0.02,2.2-Math.abs(k-4)*0.15,0.02,'#f0f0f0')}
  else if(race==='krasnoludy'){P(ox,1.0,oz,0.5,0.5,2.4,'#c9a24a');P(ox,1.0,oz+1.3,0.8,0.8,0.3,'#c9a24a');P(ox,0.4,oz,0.9,0.8,0.9,S?S.wd:'#55525a');for(const d of [-0.5,0.5]){P(ox,2.8,oz+d,0.5,0.6,0.5,'#c9a24a');P(ox,3.4,oz+d,0.05,0.6,0.05,'#2a2a30')}P(ox,3.7,oz,0.12,0.12,1.4,'#3a3a40')}
  else if(race==='orkowie'){for(const [a,b,sz] of [[0,-0.6,1.1],[0,0.6,0.9],[0.3,0,0.7]]){P(ox+a,sz*0.5,oz+b,sz,sz,sz,'#7a5030');P(ox+a,sz+0.02,oz+b,sz+0.04,0.05,sz+0.04,'#d8c8a0');P(ox+a,sz*0.5,oz+b,sz+0.06,0.08,sz+0.06,'#a8302a')}}
  else if(race==='niziolki'){P(ox,1.0,oz,1.0,2.0,2.2,'#8a5a32');for(let q=0;q<7;q++)P(ox+0.3,2.4+Math.abs(q-3)*-0.15+0.5,oz-0.9+q*0.3,0.14,1.0+(3-Math.abs(q-3))*0.25,0.14,'#c9b070');P(ox-0.2,1.1,oz,0.5,0.08,1.6,'#e8e0d0')}
  else if(race==='drowy'){P(ox,1.6,oz-1.0,0.12,3.2,0.12,'#1e1a24');P(ox,1.6,oz+1.0,0.12,3.2,0.12,'#1e1a24');P(ox,3.2,oz,0.12,0.12,2.1,'#1e1a24');P(ox,0.1,oz,0.12,0.12,2.1,'#1e1a24');for(let q=0;q<9;q++)P(ox,1.6,oz-0.8+q*0.2,0.02,3.0,0.02,'#e0dce8');P(ox,1.4,oz,0.03,1.6,1.6,'#c8c0d8')}
  else if(race==='saurianie'){for(const b of [-0.6,0.6]){P(ox,0.45,oz+b,0.8,0.9,0.8,'#8a6a3a');P(ox,0.92,oz+b,0.84,0.04,0.84,'#d8c8a0')}P(ox+0.3,1.6,oz,0.08,3.2,0.08,'#6a4a2a');for(let q=0;q<5;q++)P(ox+0.3,3.0+q*0.14,oz+(q-2)*0.14,0.1,0.6,0.06,['#b8402a','#d9b23a','#3aa88a'][q%3])}
  /* lampy */for(let j=6;j<D-3;j+=6)rinHang(P,race,0,Z(j),ce,1);
  /* misy (zamiast kropielnic) */for(const [i,j] of [[W-3,D-4],[2,D-4]]){const x=X(i+0.5),z=Z(j+0.5);const wc={elfy:'!#8ad8ff',krasnoludy:'#c8902a',orkowie:'#6a1a1a',niziolki:'#5a8a3a',drowy:'!#7af0a0',saurianie:'#2a9a9a'}[race];
    P(x,0.6,z,0.6,1.2,0.6,race==='drowy'?'#1e1a24':race==='orkowie'?'#5a5048':race==='saurianie'?'#2a8a70':race==='elfy'?'#d8d4c8':race==='niziolki'?'#8a5a32':(S?S.wd:'#6e6a72'));P(x,1.25,z,0.8,0.1,0.8,wc);if(race==='niziolki')for(let q=0;q<4;q++)P(x+(q%2-0.5)*0.3,1.4,z+(q>1?0.2:-0.2),0.16,0.16,0.16,['#e84a5a','#f0d040','#f4f0f0','#c86ae0'][q])}
  /* świece / ogniki przy ołtarzu */for(let k=0;k<6;k++){const x=X(W-2.5)+(k%3)*0.3,z=Z(4)+Math.floor(k/3)*0.3;if(race==='drowy')P(x,0.3,z,0.14,0.3,0.14,'!#7af0e0');else if(race==='orkowie'){P(x,0.15,z,0.24,0.24,0.24,'#e8dcc0');P(x,0.35,z,0.06,0.14,0.06,'!#ffd27a')}else{P(x,0.3,z,0.08,0.6,0.08,race==='niziolki'?'#e8c870':'#f0e8d0');P(x,0.65,z,0.05,0.08,0.05,'!#ffd27a')}}
  rinLight(s,0,2.5,Z(4),8,0.6,R.light)}

/* ---------- KAPLICA i izby mieszkalne ---------- */
function raceRoomDress(L,s,race,G){if(!race||!RIN[race])return;/* posadzka: drowy – czarny kamień zamiast jasnych desek elfów, saurianie – piaskowiec zamiast ubitej ziemi orków */{const FM={drowy:{'#c8a878':'#2e2a36','#bc9c6c':'#26222e','#8a6a44':'#16141c'},saurianie:{'#7a6448':'#c8a870','#6e5a40':'#bc9c66','#3a2a1a':'#8a6a40','#c8a85a':'#d8bc80'}}[race];if(FM)for(const b of L)if(b[1]<0.02&&b[4]<=0.21&&FM[b[6]])b[6]=FM[b[6]]}if(s.func==='katedra')return raceCathedralDress(L,s,race,G);if(LMK[s.func]){if(['ratusz','gildia','koszary','zajazd','wiezamaga','wiezienie'].includes(s.func))raceLandmarkDress(L,s,race,G,rinP(L));return}const {X,Z,W,D}=G,P=rinP(L),R=RIN[race],ce=s.ceil;
  if(s.func==='kaplica'){rinStrip(L,['altar','banners']);rinAltar(P,race,0,Z(2),0.7,s,s.v?kcStyle(s.v.race,s.v.sty):null);rinSymbol(P,race,0,2.9,Z(1)+0.08,0.7);for(const x of [X(1)+0.02,X(W-1)-0.02])for(const z of [Z(4),Z(8)])P(x,2.4,z,0.06,1.4,0.8,R.ban[Math.abs(Math.round(z))%2]);for(const l of s.lights)l[5]=R.light.slice();return}
  if(race==='niziolki'||race==='drowy'||race==='saurianie')return;/* te rasy mają już własny wystrój izb (raceInterior2) */
  const rr=rinRnd(Math.abs(Math.round(s.x0*7+s.z0*13))+5);
  if(race==='elfy'){for(const sx of [-1,1]){const xw=sx*(W/2-1.04);P(xw,ce-0.45,0,0.05,0.35,D-2,'#4f8a3e');for(let z=-D/2+1.6;z<D/2-1;z+=1.2+rr()*1.4)P(xw,ce-1.0-rr()*0.6,z,0.04,0.8+rr()*1.0,0.12,'#5aa04a')}P(0,ce-0.4,Z(1)+0.06,W-2,0.3,0.05,'#4f8a3e');
    for(let q=0;q<3;q++){const x=(q-1)*W/4,z=(rr()-0.5)*(D-4);P(x,ce-0.5,z,0.03,0.9,0.03,'#5aa04a');P(x,ce-1.05,z,0.28,0.28,0.28,'!#e8ffb0')}rinLight(s,0,ce-1.1,0,6,0.5,[0.8,1,0.7]);for(let k=0;k<6;k++)P(X(1.5+rr()*(W-3)),0.012,Z(1.5+rr()*(D-3)),0.6+rr()*0.6,0.012,0.4+rr()*0.5,'#5a8a46')}
  else if(race==='krasnoludy'){for(const sx of [-1,1]){const xw=sx*(W/2-1.03);for(let z=-D/2+2;z<D/2-1.5;z+=2.6)P(xw,2.75,z,0.04,0.18,1.0,'!#ff9a3a')}P(0,ce-0.4,Z(D-1)-0.05,W-2,0.18,0.04,'!#ff9a3a');
    const dz=Z(D-1)-0.08;P(0,3.2,dz,0.1,1.6,0.06,'#6b4528');P(0,3.2,dz,1.6,0.1,0.06,'#6b4528');for(const d of [-1,1])P(d*0.7,3.85,dz,0.5,0.4,0.06,'#b4bac2');P(0,3.2,dz-0.02,0.7,0.7,0.05,'#5a4a3a');P(0,3.2,dz-0.04,0.25,0.25,0.05,'#c9a24a');
    P(0,ce-0.6,0,0.06,0.6,0.06,'#2a2a30');P(0,ce-1.0,0,0.5,0.3,0.5,'#3a3a40');P(0,ce-0.95,0,0.3,0.2,0.3,'!#ffb050');rinLight(s,0,ce-1.0,0,6,0.5,[1,0.62,0.32])}
  else if(race==='orkowie'){for(let k=0;k<4;k++)P(X(1.6+rr()*(W-3.2)),0.025,Z(1.6+rr()*(D-3.2)),1.4+rr()*0.8,0.04,1.0+rr()*0.6,['#7a6448','#5a5048','#8a7a60'][k%3]);
    for(const sx of [-1,1]){const xw=sx*(W/2-1.04);for(let q=0;q<3;q++){const z=-D/2+2+rr()*(D-4),y=1.6+rr()*1.4;P(xw,y,z,0.04,0.36,0.28,'#a8302a');P(xw,y+0.1,z+0.4,0.04,0.3,0.22,'#a8302a')}const z=(rr()-0.5)*(D-5);P(xw,3.0,z,0.05,0.5,0.6,'#e8dcc0');for(const d of [-1,1])P(xw-sx*0.25,3.2,z+d*0.4,0.45,0.1,0.1,'#e8dcc0')}
    for(let q=0;q<3;q++){const x=(q-1)*2.2,z=(rr()-0.5)*(D-4);P(x,ce-0.45,z,0.03,0.5,0.03,'#4a3020');P(x,ce-0.85,z,0.22,0.4,0.14,'#8a3a2a')}}}

/* =================== v197: kształt sal, okna i drzwi, dwór, inne budowle, dźwięki, zlecenia =================== */
/* kształt sali tronowej, okna, drzwi i dwór właściwy dla rasy */
function raceThroneShape(L,s,race,G,P){const {X,Z,C,W,D,ZB,ZF,HX,S}=G,R=RIN[race],rr=rinRnd(W*7+D*3+race.length),sol=(i,j)=>{if(i>0&&j>0&&i<W-1&&j<D-1)s.solid[j*W+i]=1};
  /* --- kształt --- */
  if(race==='elfy'||race==='niziolki'){/* zaokrąglone narożniki: okrągła sala pod koroną drzewa / nora niziołków */const rad=4.2,wc=race==='elfy'?'#e8e2c8':'#e8dcc0';
    for(const cx of [-HX+rad,HX-rad])for(const cz of [ZB+rad,ZF-rad]){const a0=Math.atan2(Math.sign(cz),Math.sign(cx));for(let q=-5;q<=5;q++){const a=a0+q/5*Math.PI/4,x=cx+Math.cos(a)*rad,z=cz+Math.sin(a)*rad;P(x,C/2,z,1.3,C,1.3,wc);if(race==='elfy'&&q%2===0)P(x-Math.cos(a)*0.66,C*0.55,z-Math.sin(a)*0.66,0.05,C*0.7,0.2,'#5aa04a')}
      for(let j=1;j<D-1;j++)for(let i=1;i<W-1;i++){const x=X(i+0.5),z=Z(j+0.5);if(Math.sign(x)===Math.sign(cx)&&Math.sign(z)===Math.sign(cz)&&Math.abs(x)>Math.abs(cx)&&Math.abs(z)>Math.abs(cz)&&Math.hypot(x-cx,z-cz)>rad-0.6)sol(i,j)}}
    if(race==='niziolki')for(let z=ZB+2;z<ZF;z+=2.5)P(0,C-0.35,z,W-2,0.4,0.4,'#6a4428')}
  else if(race==='krasnoludy'){/* sala wykuta w skale: niski strop, łuki nad wnękami, nierówna skała przy ścianach */for(const sx of [-1,1]){for(let z=ZB+4;z<ZF-2;z+=6){P(sx*(HX-0.3),C-1.0,z,0.6,0.6,4.2,S.wd);for(const dz of [-2.2,2.2])P(sx*(HX-0.3),C/2-0.5,z+dz,0.7,C-1,0.7,S.wd)}
      for(let z=ZB+1;z<ZF;z+=0.9+rr()*1.2)P(sx*(HX-0.15-rr()*0.2),0.3+rr()*0.6,z,0.35+rr()*0.3,0.6+rr()*1.2,0.6+rr()*0.8,rr()<0.5?S.wd:S.w)}for(let k=0;k<26;k++)P(X(2+rr()*(W-4)),C-0.3-rr()*0.3,Z(2+rr()*(D-4)),0.5+rr()*0.6,0.5+rr()*0.5,0.5+rr()*0.6,S.wd)}
  else if(race==='orkowie'){/* wielki namiot: skośne płachty skór przy ścianach, żerdzie pod dachem, liny */const hc=['#8a7050','#7a6040','#6a5038'];for(const sx of [-1,1])for(let k=0;k<7;k++){const x=sx*(HX-0.25-k*0.42),y=C-0.4-k*0.62;P(x,y,0,0.5,0.16,D-2,hc[k%3])}
    for(let z=ZB+2;z<ZF;z+=4){P(0,C-0.15,z,W-2,0.22,0.25,'#5a3a22');for(const sx of [-1,1])P(sx*(HX-3.1),4.9,z,0.06,0.06,0.06,'#c8b080')}P(0,C-0.05,0,W-2,0.1,D-2,'#7a6040');for(let k=0;k<12;k++)P(X(2+rr()*(W-4)),C-0.6,Z(2+rr()*(D-4)),0.04,0.8,0.04,'#c8b080')}
  else if(race==='drowy'){/* grota: stalaktyty, stalagmity i nawisy skalne */for(let k=0;k<44;k++){const x=X(1.5+rr()*(W-3)),z=Z(1.5+rr()*(D-3)),h=0.6+rr()*2.2;if(Math.abs(x)<2.6&&h>1.2)continue;P(x,C-h/2,z,0.35+rr()*0.4,h,0.35+rr()*0.4,rr()<0.3?'#3a3446':'#2a2630');if(rr()<0.25)P(x,C-h-0.1,z,0.12,0.12,0.12,'!#b06aff')}
    for(const sx of [-1,1])for(let z=ZB+1.5;z<ZF-1;z+=1.4+rr()*1.6){const h=0.8+rr()*3;P(sx*(HX-0.3),h/2,z,0.5+rr()*0.4,h,0.6+rr()*0.8,'#2a2630');P(sx*(HX-0.25),C-1-rr()*2,z+0.5,0.5,1.2+rr(),1.0,'#221e28')}}
  else if(race==='saurianie'){/* wnętrze zigguratu: schodkowe gzymsy i świetlik w stropie */for(const sx of [-1,1])for(let k=0;k<3;k++)P(sx*(HX-0.4-k*0.55),C-0.5-k*0.9,0,0.8,0.9,D-2,k%2?'#c8a870':'#b09060');for(const sz of [-1,1])for(let k=0;k<3;k++)P(0,C-0.5-k*0.9,sz>0?ZF-0.4-k*0.55:ZB+0.4+k*0.55,W-2,0.9,0.8,k%2?'#c8a870':'#b09060');
    P(0,C+0.32,0,3.2,0.12,3.2,'!#fff6d0');for(const [a,b] of [[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]])P(a,C-0.1,b,Math.abs(a)?0.3:3.6,0.4,Math.abs(b)?0.3:3.6,'#8a6a40');s.winL.push([0,0.045,0,2.8,0.01,2.8,1]);s.lights.push([s.x0+W/2,s.fy+C-1.5,s.z0+D/2,14,1.2,[1,0.92,0.7]])}
  /* --- okna --- */const bays=[];for(let j=9;j<D-6;j+=6)bays.push(Z(j+0.5));
  for(const z of bays)for(const sx of [-1,1]){const x=sx*(HX-0.05),xi=x-sx*0.06,fl=dx=>s.winL.push([x-sx*dx,0.045,z,1.4,0.01,1.6,1]);
    if(race==='elfy'){const prof=[0.6,1.2,1.6,1.8,1.8,1.7,1.4,1.0,0.5];prof.forEach((w,k)=>{const y=2.6+k*0.8;s.winL.push([x-sx*0.01,y,z,0.02,0.8,w]);P(xi,y,z+w/2+0.08,0.18,0.82,0.16,'#d8dce0');P(xi,y,z-w/2-0.08,0.18,0.82,0.16,'#d8dce0')});P(xi,6.2,z,0.12,7.2,0.1,'#d8dce0');for(let k=0;k<4;k++){P(xi,3.4+k*1.6,z+0.45,0.1,0.06,0.9,'#d8dce0');s.winC.push([x-sx*0.03,3.0+k*1.6,z+0.5,0.04,0.5,0.4,R.win[k%5]],[x-sx*0.03,3.8+k*1.6,z-0.5,0.04,0.5,0.4,R.win[(k+2)%5]])}fl(2);fl(3.6)}
    else if(race==='niziolki'){const yc=3.4,rad=1.05;for(const [dy,w] of [[-0.75,1.0],[-0.25,1.9],[0.25,1.9],[0.75,1.0]])s.winL.push([x-sx*0.01,yc+dy,z,0.02,0.5,w]);rinRing((a,b,c,w,h,d,col)=>P(xi,b,c,0.2,h,d,col),xi,yc,z,rad,16,0.34,'#6a4428','x');P(xi,yc,z,0.1,2.1,0.1,'#6a4428');P(xi,yc,z,0.1,0.1,2.1,'#6a4428');P(x-sx*0.2,yc-1.2,z,0.4,0.1,1.6,'#6a4428');for(const dz of [-0.4,0,0.4])P(x-sx*0.3,yc-1.05,z+dz,0.2,0.2,0.2,['#e84a5a','#f0d040','#c86ae0'][Math.abs(Math.round(dz*5))%3]);fl(1.8)}
    else if(race==='orkowie'){const y=3.6;s.winL.push([x-sx*0.01,y,z,0.02,1.4,1.4]);P(xi,y+0.78,z,0.2,0.16,1.7,'#4a3020');P(xi,y-0.78,z,0.2,0.16,1.7,'#4a3020');for(const d of [-1,1]){P(xi,y,z+d*0.78,0.2,1.7,0.16,'#4a3020');P(x-sx*0.45,y,z+d*1.25,0.7,1.4,0.1,'#6a4a2a')}P(x-sx*0.08,y+0.35,z+0.35,0.04,0.7,0.7,'#8a7050');P(xi,y+1.1,z,0.3,0.36,0.36,'#e8dcc0');fl(1.6)}
    else if(race==='saurianie'){const y=4.2;s.winL.push([x-sx*0.01,y,z,0.02,3.0,1.2]);for(const d of [-1,1])P(xi,y,z+d*0.72,0.24,3.2,0.24,'#b09060');for(let k=0;k<3;k++)P(xi,y+1.7+k*0.3,z,0.26,0.3,2.0-k*0.5,'#b09060');P(xi,y-1.62,z,0.3,0.2,1.8,'#b09060');for(let k=0;k<3;k++)s.winC.push([x-sx*0.03,y-0.9+k*0.9,z,0.04,0.3,0.3,R.win[k%5]]);fl(2)}}
  /* --- drzwi wyjściowe --- */const dz=ZF-0.04;
  if(race==='elfy'){P(0,2.0,dz,2.8,4.0,0.1,'#c8b080');for(const d of [-1,1]){for(let k=0;k<7;k++)P(d*(1.6-Math.max(0,k-4)*0.35),0.4+k*0.7,dz-0.1,0.4,0.75,0.4,'#7a5a3a');P(d*0.5,2.4,dz-0.07,0.08,1.6,0.04,'#a89060')}P(0,5.0,dz-0.2,2.2,0.8,0.6,'#4f9a3e');P(0,2.6,dz-0.08,0.3,0.6,0.04,'#5aa04a')}
  else if(race==='krasnoludy'){P(0,2.3,dz,3.4,4.6,0.16,'#55525a');for(const d of [-1,1])P(d*2.0,2.5,dz-0.15,0.8,5.0,0.5,S.wd);P(0,5.2,dz-0.15,4.8,0.8,0.5,S.wd);rinRing((a,b,c,w,h,d2,col)=>P(a,b,dz-0.1,w,h,0.05,col),0,2.6,dz,0.9,16,0.2,'!#ff9a3a','z');P(0,2.6,dz-0.11,0.4,0.4,0.05,'#d9b23a');P(0,0.08,dz,0.04,4.4,0.18,'#2a2a30')}
  else if(race==='orkowie'){P(0,2.0,dz,2.6,4.0,0.08,'#7a6448');P(0.65,2.0,dz-0.05,1.3,4.0,0.06,'#6a5440');for(const d of [-1,1])P(d*1.5,2.2,dz-0.1,0.3,4.4,0.3,'#e8dcc0');P(0,4.4,dz-0.1,3.3,0.3,0.3,'#e8dcc0');P(0,4.8,dz-0.15,0.6,0.6,0.5,'#e8dcc0');for(const d of [-1,1])P(d*0.55,4.9,dz-0.15,0.5,0.15,0.15,'#e8dcc0');P(-0.5,2.6,dz-0.06,0.5,0.6,0.04,'#a8302a')}
  else if(race==='niziolki'){for(const [y,w] of [[0.3,2.0],[0.9,2.6],[1.5,2.8],[2.1,2.8],[2.7,2.4],[3.2,1.6]])P(0,y,dz,w,0.62,0.1,'#3f7a3a');rinRing((a,b,c,w,h,d2,col)=>P(a,b,dz-0.06,w,h,0.06,col),0,1.75,dz,1.55,18,0.3,'#6a4428','z');P(0,1.6,dz-0.1,0.28,0.28,0.08,'#c9a24a')}
  else if(race==='drowy'){P(0,2.2,dz,2.8,4.4,0.12,'#1e1a24');for(let k=0;k<6;k++)for(const d of [-1,1])P(d*(1.6-k*0.22),0.5+k*0.8,dz-0.1,0.3,0.85,0.3,'#2a2630');P(0,5.0,dz-0.1,0.3,0.6,0.3,'#2a2630');P(0,2.6,dz-0.08,0.5,0.4,0.05,'#5a2a7a');P(0,2.2,dz-0.08,0.6,0.5,0.05,'#5a2a7a');for(const d of [-1,1])for(const e of [-1,1])P(d*0.5,2.4+e*0.3,dz-0.08,0.5,0.06,0.05,'#c8c0d8')}
  else if(race==='saurianie'){P(0,2.0,dz,2.6,4.0,0.1,'#6a4a2a');for(let k=0;k<4;k++){P(-1.5+k*0.18,2.2+k*0.6,dz-0.15,0.5,4.4-k*1.2,0.4,'#b09060');P(1.5-k*0.18,2.2+k*0.6,dz-0.15,0.5,4.4-k*1.2,0.4,'#b09060')}P(0,4.9,dz-0.15,1.4,0.5,0.4,'#b09060');P(0,5.5,dz-0.2,0.8,0.8,0.3,'#2a8a70');for(const d of [-1,1])P(d*0.18,5.6,dz-0.36,0.12,0.12,0.04,'!#ffd34d')}
  /* --- dwór --- */const KR={elfy:'Władca Gaju',krasnoludy:'Król pod Górą',orkowie:'Wódz',niziolki:'Thain',drowy:'Matrona',saurianie:'Kapłan-Król'}[race],
    DW={elfy:['Druidka','Strażnik gaju','Bard elfi','Tkaczka pieśni','Łowczy','Mędrzec','Kapłanka księżyca','Zwiadowca'],krasnoludy:['Mistrz run','Kowal-kapłan','Strażnik skarbca','Kronikarz klanu','Górnik-starszy','Piwowar królewski','Tan klanu','Inżynier'],
      orkowie:['Szaman','Wojownik-strażnik','Łowca','Wiedźma','Herold wodza','Kowal wojenny','Zwiadowca','Bębniarz'],niziolki:['Kucharz','Ogrodniczka','Burmistrz','Pszczelarz','Gawędziarz','Piekarka','Młynarz','Ciocia Petunia'],
      drowy:['Kapłanka Pajęczycy','Mistrz trucizn','Szpieg','Akolitka','Strażnik cieni','Czarownica','Handlarz jedwabiem','Pani domu'],saurianie:['Kapłan Słońca','Strażnik ognia','Astronom','Tkaczka piór','Wróżbita','Łowca','Opiekun węży','Kronikarz glifów']}[race]||[];
  let k=0;for(const n of s.npcs){if(n.role==='krol')n.roleN=KR;else if(n.role==='dworzanin'&&n.roleN!=='Królowa'&&n.roleN!=='Królewicz')n.roleN=DW[(k++)%DW.length];else if(n.role==='straz')n.roleN={elfy:'Strażnik gaju',krasnoludy:'Gwardzista klanu',orkowie:'Wojownik wodza',niziolki:'Szeryf',drowy:'Strażniczka Matrony',saurianie:'Strażnik słońca'}[race];else if(n.role==='blazen')n.roleN={orkowie:'Bębniarz',drowy:'Pajęczy mim',saurianie:'Tancerz ognia'}[race]||n.roleN}
  if(race==='drowy'){const q=s.npcs.find(n=>n.role==='krol');if(q)q.fem=true}}

/* inne budowle (ratusz, gildia, koszary, zajazd, wieża maga, więzienie): lampy, chorągwie, symbol, ozdoby ścian i światło rasy */
function raceLandmarkDress(L,s,race,G,P){const R=RIN[race],{X,Z,W,D}=G,ce=s.ceil,rr=rinRnd(Math.abs(Math.round(s.x0*3+s.z0*5))+11);
  rinStrip(L,['chand']);for(const [x,z,big] of (s.chandPos||[]))rinHang(P,race,x,z,ce,big);for(const l of s.lights)l[5]=R.light.slice();
  for(const b of L)if(b[6]==='#7a1f1f'||b[6]==='#2f6e46')b[6]=R.ban[0];rinSymbol(P,race,0,ce-1.6,Z(1)+0.1,0.7);raceWallDecor(P,race,s,W,D,ce,rr)}
function raceWallDecor(P,race,s,W,D,ce,rr){
  if(race==='elfy'){for(const sx of [-1,1]){const xw=sx*(W/2-1.04);P(xw,ce-0.45,0,0.05,0.35,D-2,'#4f8a3e');for(let z=-D/2+1.6;z<D/2-1;z+=1.2+rr()*1.4)P(xw,ce-1.0-rr()*0.6,z,0.04,0.8+rr()*1.0,0.12,'#5aa04a')}for(let q=0;q<3;q++){const x=(q-1)*W/4,z=(rr()-0.5)*(D-4);P(x,ce-0.5,z,0.03,0.9,0.03,'#5aa04a');P(x,ce-1.05,z,0.28,0.28,0.28,'!#e8ffb0')}}
  else if(race==='krasnoludy'){for(const sx of [-1,1]){const xw=sx*(W/2-1.03);for(let z=-D/2+2;z<D/2-1.5;z+=2.6)P(xw,2.75,z,0.04,0.18,1.0,'!#ff9a3a')}}
  else if(race==='orkowie'){for(const sx of [-1,1]){const xw=sx*(W/2-1.04);for(let q=0;q<3;q++){const z=-D/2+2+rr()*(D-4),y=1.6+rr()*1.4;P(xw,y,z,0.04,0.36,0.28,'#a8302a');P(xw,y+0.1,z+0.4,0.04,0.3,0.22,'#a8302a')}const z=(rr()-0.5)*(D-5);P(xw,3.0,z,0.05,0.5,0.6,'#e8dcc0');for(const d of [-1,1])P(xw-sx*0.25,3.2,z+d*0.4,0.45,0.1,0.1,'#e8dcc0')}}
  else if(race==='niziolki'){for(const sx of [-1,1])for(let z=-D/2+1.5;z<D/2-1;z+=1.1)P(sx*(W/2-1.06),ce-0.7+Math.sin(z)*0.12,z,0.1,0.18,0.36,['#e84a5a','#f0d040','#5a8a3a','#f4f0f0'][Math.abs(Math.round(z))%4])}
  else if(race==='drowy'){for(const sx of [-1,1])for(let z=-D/2+2;z<D/2-1.5;z+=3+rr()*2){P(sx*(W/2-1.3),0.4,z,0.4,0.8,0.4,'!#b06aff');P(sx*(W/2-1.2),ce-0.6,z+0.6,0.04,0.04,1.4,'#d8d0e8')}}
  else if(race==='saurianie'){for(const sx of [-1,1]){const xw=sx*(W/2-1.04);P(xw,2.6,0,0.05,0.26,D-2,'#2a8a70');for(let z=-D/2+1.2;z<D/2-1;z+=1.0)P(xw-sx*0.01,2.6,z,0.05,0.14,0.36,Math.round(z)%2?'#d9b23a':'#b8402a')}}}

/* dźwięki wnętrz zależne od rasy */
const RSND={t:0,k:0};
function raceInteriorSound(dt){const s=SPC;if(!s||s.kind!=='interior'||!AUD.on||!AUD.ctx)return;const race=s.v&&s.v.race;if(!RIN[race])return;RSND.t-=dt;if(RSND.t>0)return;const C=AUD.ctx,t=C.currentTime,dst=AUD.amb||AUD.fx,big=s.func==='zamek'||s.func==='katedra'?1.3:1;
  try{if(race==='elfy'){const N=[523,587,659,784,880,1047,1175];const n=2+Math.floor(Math.random()*3);for(let i=0;i<n;i++){const f=N[Math.floor(Math.random()*N.length)];tn(t+i*0.2,1.4,f,f*0.998,'sine',0.018*big,dst,0.01)}RSND.t=2.2+Math.random()*2.5}
    else if(race==='krasnoludy'){const f=1700+Math.random()*300;tn(t,0.14,f,f*0.96,'square',0.012,dst,0.003);tn(t+0.28,0.12,f,f*0.96,'square',0.005,dst,0.003);tn(t,1.2,70,68,'sine',0.02,dst,0.2);RSND.t=2.8+Math.random()*3}
    else if(race==='orkowie'){for(const [o,v] of [[0,0.07],[0.32,0.05],[0.64,0.06],[1.1,0.08]])nz(t+o,0.28,140,55,1,v*big*0.7,'lowpass',dst);RSND.t=2.4+Math.random()*1.2}
    else if(race==='niziolki'){const N=[523,587,659,698,784,880];let i0=Math.floor(Math.random()*3);for(let i=0;i<5;i++){const f=N[Math.min(N.length-1,i0+((i*2)%4))];tn(t+i*0.32,0.3,f,f,'triangle',0.014,dst,0.02)}RSND.t=4.5+Math.random()*3}
    else if(race==='drowy'){tn(t,4.2,110,107,'sine',0.012*big,dst,1.2);if(Math.random()<0.7)tn(t+1+Math.random()*2,0.09,1500,900,'sine',0.016,dst,0.002);RSND.t=3.6+Math.random()*1.5}
    else if(race==='saurianie'){nz(t,0.8,2200,1500,3,0.012,'bandpass',dst);if(Math.random()<0.5)for(let i=0;i<4;i++)nz(t+0.9+i*0.12,0.1,5000,4000,2,0.018,'highpass',dst);RSND.t=1.6+Math.random()*1.4}}catch(_){RSND.t=5}}

/* zlecenia: audiencja u władcy, ofiara w świątyni, usługi kapitana portu dla własnego statku */
function myShip(){for(const sh of SHIPS.values())if(sh.own===NET.id&&!(sh.sink>0))return sh;return null}
function raceDlgOpts(n){const o=[],R=RIN[n.race];W.aud=W.aud||{};W.offer=W.offer||{};
  if(n.role==='krol'){const v=villages.get(n.vid);if(v){const left=(W.aud[n.vid]||0)+15*60000-Date.now();o.push(['🗡 Czy korona ma dla mnie zadanie?',()=>{if(left>0)return dlgRoot('Korona nie zapomniała o tobie. Wróć za '+Math.ceil(left/60000)+' min.');if(W.quests.length>=QMAX)return dlgRoot('Masz już pełne ręce roboty. Ukończ któreś zadanie.');
      const q=genQuest(n);q.rw.gold=Math.round(q.rw.gold*1.5);q.rw.xp=Math.round(q.rw.xp*1.5);q.rw.rep=(q.rw.rep||0)+6;q.title='Zlecenie władcy: '+q.title;
      const pre={ludzie:'Korona potrzebuje kogoś zaufanego.',elfy:'Gaj szepcze o niepokoju, a ja słucham.',krasnoludy:'Klan ma dług do spłacenia, a my zawsze spłacamy.',orkowie:'Wódz mówi: siła się liczy. Pokaż swoją.',niziolki:'Nie lubimy kłopotów, ale kłopoty nas lubią.',drowy:'Matrona nie prosi. Matrona wyznacza.',saurianie:'Słońce widzi wszystko. Ty będziesz jego ręką.'}[n.race]||'';
      dlgShow(pre+' '+q.desc+` Nagroda: ${q.rw.gold} złota, ${q.rw.xp} PD.`,[['Przyjmuję.',()=>{W.aud[n.vid]=Date.now();W.quests.push(q);try{qNet({k:'qadd',q,nm:S.name})}catch(_){}saveW();toast('Nowe zadanie: '+q.title,'#ffd34d');dlgRoot('Nie zawiedź nas.')}],['Może później.',()=>dlgRoot()]])}])}}
  if(n.role==='starszy'&&SPC&&(SPC.func==='katedra'||SPC.func==='kaplica')){const cost=20+HERO.lvl*5,left=(W.offer[SPC.id]||0)+10*60000-Date.now();
    o.push([`🕯 Złóż ofiarę (${cost} zł)`,()=>{if(left>0)return dlgRoot('Ofiara już płonie. Wróć za '+Math.ceil(left/60000)+' min.');if((INV.gold||0)<cost)return dlgRoot('Nie masz tyle złota.');INV.gold-=cost;saveInv();updHud();W.offer[SPC.id]=Date.now();P2.hp=ST.hp;addRep(n.race,4);gainXp(15+HERO.lvl*4);saveW();sfx('cheer',0.3);
      dlgRoot({ludzie:'Niech światło cię prowadzi.',elfy:'Gaj przyjmuje twój dar. Liście szumią przychylnie.',krasnoludy:'Przodkowie patrzą. Twoje imię wyryjemy w kamieniu.',orkowie:'Duchy są syte. Idź i walcz.',niziolki:'Dziękujemy! Plony będą obfite, a spiżarnie pełne.',drowy:'Pajęczyca zauważyła cię. Ciesz się… na razie.',saurianie:'Słońce przyjęło ofiarę. Jego ciepło jest z tobą.'}[n.race]+' (pełne zdrowie, reputacja, doświadczenie)')}])}
  if(n.role==='portowy'){const sh=myShip(),near=sh&&Math.hypot(sh.x-player.p.x,sh.z-player.p.z)<260,J=W.shipjob;
    if(sh&&near&&sh.hp<sh.hpMax){const cost=Math.ceil((sh.hpMax-sh.hp)*3);o.push([`🔨 Napraw kadłub statku (${cost} zł)`,()=>{if((INV.gold||0)<cost)return dlgRoot('Szkutnicy chcą '+cost+' złota.');INV.gold-=cost;saveInv();updHud();if(isAuth()){sh.hp=sh.hpMax;try{sh.g.userData.x.dmg.clear();sh.g.userData.x.spar=null}catch(_){}}else sendFx({k:'shiprepair',id:sh.id});dlgRoot('Kadłub jak nowy. Szczelny i mocny.')}])}
    if(J&&J.to===n.vid){o.push([J.ill?'🏴 Mam ten… szczególny ładunek.':'📦 Dostarczam ładunek.',()=>{if(!near)return dlgRoot('Gdzie twój statek? Ładunek musi przypłynąć morzem — zacumuj w porcie.');let g=J.rw;W.shipjob=null;
        if(J.ill&&Math.random()<0.3){g=Math.round(g*0.35);addRep(n.race,-6);toast('Straż portowa przyłapała przemyt! Grzywna zjadła większość zysku.','#ff8a7a')}else addRep(n.race,J.ill?-1:3);INV.gold=(INV.gold||0)+g;gainXp(Math.round(g/3));saveInv();updHud();saveW();sfx('coin');dlgRoot('Interes ubity. Twoja zapłata: '+g+' złota.')}])}
    else if(!J&&sh){o.push(['📦 Masz ładunek do przewiezienia?',()=>{const me=villages.get(n.vid),L=portList().filter(v=>v!==me&&Math.hypot(v.x-player.p.x,v.z-player.p.z)>400);if(!L.length)return dlgRoot('Nie znam portów, do których mógłbyś popłynąć. Odkryj więcej wybrzeża.');const v=L[Math.floor(Math.random()*L.length)],d=Math.hypot(v.x-player.p.x,v.z-player.p.z),rw=Math.round(90+d/5);
        dlgShow(`Skrzynie z towarem do portu ${v.name} (${Math.round(d)} kroków). Zapłacą ${rw} złota. A jeśli nie boisz się straży… mam też ładunek, o który nikt nie pyta: ${Math.round(rw*2.3)} złota.`,[['Biorę uczciwy ładunek.',()=>{W.shipjob={to:v.id,name:v.name,rw,ill:0};saveW();toast('Kontrakt: ładunek do '+v.name,'#ffd34d');dlgRoot('Dopłyń statkiem i pogadaj z tamtejszym kapitanem portu.')}],['Biorę przemyt.',()=>{W.shipjob={to:v.id,name:v.name,rw:Math.round(rw*2.3),ill:1};addKarma&&addKarma(-1);saveW();toast('Przemyt do '+v.name+' — uważaj na straż!','#ff8a7a');dlgRoot('Nie znasz mnie. Nigdy się nie widzieliśmy.')}],['Nie teraz.',()=>dlgRoot()]])}])}
    else if(J)o.push(['O moim ładunku…',()=>dlgRoot('Masz ładunek do portu '+J.name+'. Dopłyń statkiem i pogadaj z tamtejszym kapitanem portu.')])}
  return o}
FXH.shiprepair=m=>{if(!isAuth())return;const sh=SHIPS.get(m.id);if(sh&&sh.own===m.from){sh.hp=sh.hpMax;try{sh.g.userData.x.dmg.clear();sh.g.userData.x.spar=null}catch(_){}}};
TICKS.push(dt=>{try{raceInteriorSound(dt)}catch(_){}});
