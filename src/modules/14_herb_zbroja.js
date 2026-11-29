// ===== HERB: własny herb gracza (tarcza, tunika i wapenrok na zbroi) =====
const HTIN=[['Złoto','#d9b23a'],['Srebro','#e8e6e0'],['Czerwień','#b8302a'],['Błękit','#2f5f9f'],['Zieleń','#3a7a3a'],['Czerń','#1e1e22'],['Purpura','#6a3a8a'],['Pomarańcz','#d86a1a'],['Lazur','#5a9ad8'],['Brąz','#7a4a2a']];
const HDIV=['Jednolite','W słup','W pas','W krzyż','W skos','Krokiew','Pas','Słup','Szachownica'];
const HCH=[["Brak", ""], ["Krzyż", "0000001111000000000000111100000000000001100000000000000110000000110000011000001111100011110001111111111111111111111111111111111111100011110001111100000110000011000000011000000000000001100000000000000110000000000000111100000000000111111000000000000000000000"], ["Gwiazda", "0000000000000000000000011000000000000001100000000000001111000000000000111100000000111011110111000111111111111110001111111111110000011111111110000000011111100000000011111111000000001111111100000001111001111000000111000011100000000000000000000000000000000000"], ["Korona", "0000000000000000000000000000000001000001100000101110001111000111010000011000001001100011110001100111011111101110011111111111111001111111111111100110111001110110011111111111111001111111111111100000000000000000000000000000000000000000000000000000000000000000"], ["Wieża", "0000000000000000011001100110011001100110011001100111111111111110011111111111111000111111111111000011110110111100001110000001110000111000000111000011111111111100001111111111110000111110011111000011110000111100001111000011110001111111111111100111111111111110"], ["Miecz", "0000000110000000000000111100000000000011110000000000001111000000000000111100000000000011110000000000001111000000000000111100000000000011110000000011111111111100001111111111110000000001100000000000000110000000000000111100000000000011110000000000000000000000"], ["Księżyc", "0000000000000000000011111000000000011110000000000011110000000000011110000000000001111000000000001111000000000000111100000000000011111000000000001111100000000000011110000000000001111100000000000011111100000000000111111111000000001111110000000000000000000000"], ["Drzewo", "0000011111100000000111111111100000111111111111000111111001111110011111111111111001111101110111100011111111111100000111111111100000000111111000000000000110000000000000011000000000000001100000000000001111000000000011111111000000000000000000000000000000000000"], ["Orzeł", "0000000110000000000000111100000000000001110000001000001111000001110001111110001111101111111101111111111111111111011111111111111000111111111111000000111111110000000001111110000000000110011000000000110000110000000111000011100000000000000000000000000000000000"], ["Lew", "0000111000000000000111110000000000110111100000000111111110000000001111111001100000011111101110000000111111111000000011111111000000011111111100000001111111111000000011111111010000001110111001000001110001100110000110000111011000111000001101000000000000000000"], ["Róża", "0000000110000000000000111100000000000111111000000000011111100000011110111101111001111100001111100111100110011110011110111101111001111011110111100000100110010000000111000011100000111111111111000011111111111100000111111111100000001100001100000000000000000000"], ["Kotwica", "0000001111000000000000100100000000000011110000000000000110000000000011111111000000000001100000000000000110000000000000011000000000000001100000000100000110000010011000011000011001110001100011100011110110111100000111111111100000000111111000000000000000000000"], ["Topór", "0000000000110000000111110011000000111111001100000111111101110000011111111111000001111111111100000111111101110000001111110011000000011111001100000000000000110000000000000011000000000000001100000000000000110000000000000011000000000000011110000000000000000000"], ["Smok", "0011000000001100011110000001110001111100001111000011111001111000000111101111000000001111111100000001111111111000001111011110110001110001111001000110000111110000000000011111100000000011100110000000011100011100000011100000110000011000000000000000000000000000"]];/* v150: godła 16×16 rysowane ręcznie */
function herbOf(h){h=h||{};return{d:h.d|0,c1:h.c1??3,c2:h.c2??0,ch:h.ch??1,cc:h.cc??0,sh:h.sh??1,tu:h.tu??1}}
const herbStr=h=>{h=herbOf(h);return [h.d,h.c1,h.c2,h.ch,h.cc,h.sh,h.tu].join('.')};
const herbParse=s=>{if(!s)return null;const a=String(s).split('.').map(Number);return herbOf({d:a[0],c1:a[1],c2:a[2],ch:a[3],cc:a[4],sh:a[5],tu:a[6]})};
const hLum=c=>{const n=parseInt(c.slice(1),16);return(0.3*(n>>16)+0.59*((n>>8)&255)+0.11*(n&255))/255};
const HGW=24,HGH=28;/* v150: herb 24×28, godło 16×16 z ciemnym obrysem */
// o: {W,H,oy} — inny format (np. cała peleryna); domyślnie tarcza
function herbGrid(h,o){h=herbOf(h);const W=(o&&o.W)||HGW,H=(o&&o.H)||HGH,A=HTIN[h.c1][1],B=HTIN[h.c2][1],C=HTIN[h.cc][1],g=[],ck=Math.max(3,Math.round(W/6));
  for(let j=0;j<H;j++){const row=[];for(let i=0;i<W;i++){const u=(i+0.5)/W,v=(j+0.5)/H;let s=0;
    switch(h.d){case 1:s=u>0.5;break;case 2:s=v>0.5;break;case 3:s=(u>0.5)!==(v>0.5);break;case 4:s=u>v;break;case 5:s=v>0.34+Math.abs(u-0.5)*1.1&&v<0.6+Math.abs(u-0.5)*1.1;break;case 6:s=v>0.36&&v<0.62;break;case 7:s=u>0.34&&u<0.66;break;case 8:s=(Math.floor(i/ck)+Math.floor(j/ck))%2===1;break}
    row.push(s?B:A)}g.push(row)}
  const M=HCH[h.ch]&&HCH[h.ch][1];if(M){const cc=(h.cc===h.c1&&h.d===0)?HTIN[(h.c1+1)%HTIN.length][1]:C,ol=darker(cc,0.38),ox=Math.floor((W-16)/2),oy=o&&o.oy!=null?o.oy:Math.round((H-16)*0.42),on=(x,y)=>x>=0&&y>=0&&x<16&&y<16&&M[y*16+x]==='1';
    for(let y=-1;y<17;y++)for(let x=-1;x<17;x++){const gy=y+oy,gx=x+ox;if(gy<0||gx<0||gy>=H||gx>=W)continue;if(on(x,y))g[gy][gx]=cc;else if((on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1))&&hLum(g[gy][gx])>0.22)g[gy][gx]=ol}}
  return g}
// panel herbu z kostek: oś normalna 'x' lub 'z', środek (cx,cy,cz), rozmiar w,h; mask(u,v) -> false = poza kształtem
function herbBoxes(h,ax,cx,cy,cz,w,ht,t,mask,go){const g=herbGrid(h,go),GW=g[0].length,GH=g.length,L=[],cw=w/GW,chh=ht/GH;
  for(let j=0;j<GH;j++){let i=0;while(i<GW){const v=(j+0.5)/GH;if(mask&&!mask((i+0.5)/GW,v)){i++;continue}let k=i+1;while(k<GW&&g[j][k]===g[j][i]&&(!mask||mask((k+0.5)/GW,v)))k++;const n=k-i,u=(i+n/2)/GW,a=(u-0.5)*w,b=(0.5-v)*ht;
    if(ax==='z')L.push([cx+a,cy+b,cz,cw*n+0.001,chh+0.001,t,g[j][i]]);else L.push([cx,cy+b,cz+(ax==='x-'?-a:a),t,chh+0.001,cw*n+0.001,g[j][i]]);i=k}}return L}
function herbDraw(cv,h,o){const x=cv.getContext('2d'),W=cv.width,H=cv.height,p=Math.max(2,Math.round(W/27)),lw=Math.max(1.5,W/36);x.clearRect(0,0,W,H);x.imageSmoothingEnabled=false;
  const path=()=>{x.beginPath();if(o&&o.cape){x.moveTo(p,p);x.lineTo(W-p,p);x.lineTo(W-p,H-p);x.lineTo(p,H-p);x.closePath();return}x.moveTo(p,p);x.lineTo(W-p,p);x.lineTo(W-p,H*0.55);x.quadraticCurveTo(W-p,H-p*2.5,W/2,H-p*0.8);x.quadraticCurveTo(p,H-p*2.5,p,H*0.55);x.closePath()};
  const g=herbGrid(h,o&&o.cape?{W:22,H:32,oy:6}:null),GW=g[0].length,GH=g.length;x.save();path();x.clip();const cw=(W-2*p)/GW,chh=(H-2*p)/GH;for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){x.fillStyle=g[j][i];x.fillRect(p+i*cw,p+j*chh,cw+0.6,chh+0.6)}
  const gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,'rgba(255,255,255,.16)');gr.addColorStop(0.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.22)');x.fillStyle=gr;x.fillRect(0,0,W,H);x.restore();
  x.strokeStyle='#c9a24a';x.lineWidth=lw;path();x.stroke();x.strokeStyle='rgba(40,24,8,.8)';x.lineWidth=Math.max(1,lw*0.4);path();x.stroke()}
/* v150: herb na całej pelerynie — pole i podział na całej powierzchni, godło w górnej części */
function capeHerbBoxes(h,hb){const H=Math.max(12,Math.round(hb[2]/hb[1]*22)),oy=Math.max(1,Math.round(H*0.16));return herbBoxes(herbOf(h),'z',0,hb[0],hb[3],hb[1],hb[2],0.012,null,{W:22,H,oy})}
S.herb=herbOf(LS.get('herb',null));S.shBack=!!LS.get('shBack',false);
// herby królestw: każde królestwo (a bez królestw każde miasto/wioska) ma własny herb w stylu swojej rasy
const KHCH={niziolki:[7,10,6,2,9],drowy:[6,2,5,13,3],saurianie:[13,2,7,12,6],ludzie:[1,3,4,5,8,9,10,11],elfy:[2,6,7,10,8],krasnoludy:[3,4,12,5,2],orkowie:[12,13,6,5,9]},KHC={niziolki:[4,0,9,7,1],drowy:[5,6,1,8],saurianie:[4,2,5,0,9],ludzie:[0,1,2,3,6,4],elfy:[4,1,0,8,6],krasnoludy:[0,2,5,9,7,1],orkowie:[5,2,9,7,0]};
function factionHerb(id,race){const r=rngOf('kh'+id),cs=KHC[race]||KHC.ludzie,ch=KHCH[race]||KHCH.ludzie,met=c=>c===0||c===1;const c1=cs[Math.floor(r()*cs.length)];let c2=cs[Math.floor(r()*cs.length)];
  if(c2===c1||met(c2)===met(c1))c2=met(c1)?[2,3,5,4,6][Math.floor(r()*5)]:[0,1][Math.floor(r()*2)];const d=Math.floor(r()*HDIV.length);let cc=met(c1)?[5,2,3][Math.floor(r()*3)]:[0,1][Math.floor(r()*2)];if(d!==0&&cc===c2)cc=met(cc)?(cc^1):5;
  return herbOf({d,c1,c2,ch:ch[Math.floor(r()*ch.length)],cc,sh:1,tu:1})}
const vHerb=v=>v._herb||(v._herb=factionHerb(v.kid||v.id,v.race));
const kHerb=k=>k._herb||(k._herb=factionHerb(k.id,k.race));
const GMAT={elfy:'elf',krasnoludy:'krasn',orkowie:'skora',niziolki:'skora',drowy:'elf',saurianie:'skora'};
function soldierGear(g,herb,race,city){g.userData.herb=herb;try{applyGear(g,{zbroja:{base:'zbroja',rar:0,mat:GMAT[race]||'kolcz'},tarcza:{base:'tarcza',rar:0,var:city?'herbowa':'okuta',mat:'plyt'}})}catch(e){console.warn('herb straży',e)}}
function herbNear(x,z,race){const k=kingdomAtM(x,z,true);if(k)return kHerb(k);let b=null,bd=1e18;for(const v of villages.values()){if(!v||v.camp)continue;const d=(v.x-x)**2+(v.z-z)**2;if(d<bd){bd=d;b=v}}return b?vHerb(b):factionHerb('r'+Math.round(x/500)+'_'+Math.round(z/500),race||'ludzie')}
// ---------- założone przedmioty na modelu postaci ----------
const MET2=['#8a8f94','#9aa0a6','#a8b4c4','#9a8cc0','#d9b23a','#8a2a3a','#2e7a74','#f0e6c8'];
function gearSig(eq){return ['helm','zbroja','rekawice','buty','amulet','pierscien','latarnia','tarcza'].map(k=>eq[k]?k+':'+eq[k].rar+':'+(eq[k].mat||'')+':'+(eq[k].lk||0)+':'+(eq[k].sd||0)+':'+(eq[k].var||'')+(eq[k].bk?':1':''):'').filter(Boolean).join(',')}
function parseSig(s){const o={};if(s)for(const p of s.split(',')){const [k,r,mt,lk,sd,vr,bk]=p.split(':');o[k]={base:k,rar:+r,mat:mt||undefined,lk:+(lk||0),sd:+(sd||0),var:vr||undefined,bk:bk?1:0}}return o}
const gMat00=it=>it.lk>=18&&EPCOL[it.lk]?EPCOL[it.lk]:it.lk>=5&&FTH[it.lk]?FTH[it.lk].m:it.mat?ARMT.find(a=>a.k===it.mat).c:MET2[it.rar];
const TTINT={5:['#7a1e2c',0.42],6:['#1e6a62',0.4],7:['#f6eac0',0.5]};const gMat0=it=>{const c=gMat00(it),t=TTINT[it.rar];if(!t||!it.mat)return c;const A=new THREE.Color(c),B=new THREE.Color(t[0]);A.lerp(B,t[1]);return '#'+A.getHexString()};
const gMat=it=>{const c=gMat0(it);return it.sd?darker(c,0.86+(it.sd%9)/9*0.28):c};const TRIMC=['#d9b23a','#c8ccd4','#a8743a','#a8302a','#2f5f8f','#3a7a3a'];
// ===== faktury zbroi (kolczuga, płyty z nitami, skóra ze szwami, łuski smocze, elfie żyłkowanie, metal szczotkowany) =====
const ARMATS={};
const ARMPAT=['m=1.+(aph(vec2(floor(q.y*60.),1.))-.5)*.07-.12*step(.93,fract(q.y*6.));',
 'vec2 s=q*vec2(16.,21.);s.x+=.5*mod(floor(s.y),2.);float r=length(fract(s)-.5);m=.8+.2*smoothstep(.08,.22,abs(r-.3))+(aph(floor(s))-.5)*.05;',
 'm=1.-.22*step(fract(q.y*6.5),.06)+(aph(vec2(floor(q.y*70.),3.))-.5)*.05;vec2 rv=fract(q*vec2(7.,6.5))-vec2(.5,.15);m+=.22*step(length(rv),.09);',
 'm=1.+(aph(floor(q*36.))-.5)*.1+(aph(floor(q*9.))-.5)*.07;m-=.2*step(fract(q.x*12.),.5)*step(abs(fract(q.y*4.)-.5),.03);',
 'vec2 s=q*vec2(10.,13.);s.x+=.5*mod(floor(s.y),2.);vec2 fz=fract(s)-vec2(.5,0.);float d=length(fz*vec2(1.,1.5));m=.82+.26*smoothstep(.62,.3,d)+.08*smoothstep(.2,0.,abs(d-.55));',
 'm=1.+.08*sin(q.x*36.+sin(q.y*18.)*2.5)+(aph(floor(q*20.))-.5)*.04-.1*step(abs(fract(q.y*4.+sin(q.x*7.)*.2)-.5),.03);'];
function armorMat(k){const K={kolcz:1,plyt:2,krasn:2,skora:3,smok:4,elf:5}[k]||0;if(ARMATS[K])return ARMATS[K];const mat=new THREE.MeshLambertMaterial({vertexColors:true});
  mat.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 vAp;varying vec3 vAn;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvAp=position;vAn=normal;');
    sh.fragmentShader='varying vec3 vAp;varying vec3 vAn;float aph(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{vec3 an=abs(vAn);vec2 q=an.x>an.y&&an.x>an.z?vAp.zy:an.y>an.z?vAp.xz:vAp.xy;float m=1.;'+ARMPAT[K]+'vec3 c0=diffuseColor.rgb;float mx=max(c0.r,max(c0.g,c0.b)),mn=min(c0.r,min(c0.g,c0.b)),sat=(mx-mn)/(mx+.001);float w=1.-smoothstep(.22,.5,sat);'+(K===3?'w=max(w,step(c0.b,c0.g)*step(c0.g,c0.r)*(1.-smoothstep(.55,.8,sat)));':'')+'diffuseColor.rgb*=mix(1.,clamp(m,.55,1.3),w);}')};
  mat.customProgramCacheKey=()=>'arm'+K;return ARMATS[K]=mat}
let CURM=null;
const TWOH=it=>!!it&&(['mlot','halabarda','wlocznia','luk','kusza','kostur'].includes(it.base)||it.var==='dwureczny');
// lamówki zbroi: kolor metalu/skóry zamiast jaskrawych pasów rzadkości (rzadkość zostaje jako klejnot)
// hełmy w duchu średniowiecza (bez rogów i bajkowych ozdób): skórzany kaptur, kolczy czepiec ze szpiczastym hełmem z nosalem,
// hełm garnczkowy z wizurą, krasnoludzki hełm z okularami, salada (smocza), elfi hełm z długim nakarkiem
function helmL(mt,M,M2,c){const D='#141414',R='#3a2414',Hi=darker(M,1.15);
  if(mt==='skora')return[[0,0.5,0,0.58,0.16,0.56,M],[0,0.6,0,0.48,0.06,0.46,M2],[0.29,0.33,0.02,0.05,0.28,0.26,M],[-0.29,0.33,0.02,0.05,0.28,0.26,M],[0,0.38,-0.27,0.54,0.3,0.05,M],[0.27,0.16,0.09,0.02,0.18,0.04,R],[-0.27,0.16,0.09,0.02,0.18,0.04,R],[0,0.6,0,0.02,0.07,0.47,R],[0,0.58,0,0.47,0.07,0.02,R],[0,0.43,0.282,0.56,0.04,0.02,M2,0]];
  if(mt==='kolcz')return[[0.29,0.31,-0.02,0.05,0.46,0.5,M2],[-0.29,0.31,-0.02,0.05,0.46,0.5,M2],[0,0.31,-0.27,0.58,0.46,0.06,M2],[0,0.1,0.17,0.5,0.1,0.16,M2],[0,0.47,0,0.6,0.1,0.58,M],[0,0.555,0,0.54,0.08,0.52,M],[0,0.62,0,0.44,0.06,0.42,M],[0,0.665,0,0.3,0.04,0.28,M],[0,0.695,0,0.14,0.03,0.14,M],[0,0.58,0,0.035,0.2,0.6,M2],[0,0.58,0,0.6,0.2,0.035,M2],[0,0.44,0,0.62,0.04,0.6,M2],[0,0.33,0.292,0.06,0.24,0.03,M,0]];
  if(mt==='plyt'){const L=[[0,0.36,0,0.6,0.54,0.58,M],[0,0.66,0,0.5,0.08,0.48,M2],[0,0.71,0,0.34,0.04,0.32,Hi],[0.12,0.39,0.292,0.19,0.035,0.012,D,0],[-0.12,0.39,0.292,0.19,0.035,0.012,D,0],[0,0.3,0.296,0.06,0.44,0.012,Hi,0],[0,0.47,0.296,0.6,0.04,0.012,M2,0],[0,0.1,0.29,0.56,0.04,0.02,M2,0]];for(let i=0;i<3;i++)for(let j=0;j<2;j++)L.push([0.1+i*0.05,0.24-j*0.06,0.297,0.025,0.025,0.01,D,0]);return L}
  if(mt==='krasn')return[[0,0.5,0,0.6,0.22,0.58,M],[0,0.4,0,0.66,0.04,0.64,M2],[0,0.63,0,0.44,0.06,0.42,M],[0,0.67,0,0.06,0.06,0.5,Hi],[0.12,0.33,0.3,0.19,0.13,0.02,M2,0],[-0.12,0.33,0.3,0.19,0.13,0.02,M2,0],[0.12,0.33,0.312,0.1,0.06,0.01,D,0],[-0.12,0.33,0.312,0.1,0.06,0.01,D,0],[0,0.29,0.312,0.05,0.18,0.02,M2,0],[0.29,0.27,0.12,0.05,0.26,0.24,M],[-0.29,0.27,0.12,0.05,0.26,0.24,M],[0.18,0.45,0.3,0.03,0.03,0.01,Hi,0],[-0.18,0.45,0.3,0.03,0.03,0.01,Hi,0]];
  if(mt==='smok'){const L=[[0,0.5,0,0.6,0.24,0.6,M],[0,0.62,-0.02,0.5,0.06,0.5,M2],[0,0.38,-0.31,0.58,0.12,0.14,M],[0,0.31,-0.36,0.5,0.06,0.1,M2],[0,0.35,0.27,0.56,0.14,0.06,M2],[0,0.4,0.302,0.48,0.025,0.01,D,0]];for(let k=0;k<5;k++)L.push([0,0.66+Math.sin(k/4*Math.PI)*0.03,0.18-k*0.11,0.05,0.05,0.09,k%2?Hi:M2]);return L}
  if(mt==='elf')return[[0,0.5,0,0.58,0.22,0.56,M],[0,0.62,-0.02,0.46,0.06,0.48,Hi],[0,0.32,-0.27,0.56,0.36,0.06,M],[0,0.22,-0.3,0.5,0.12,0.06,M2],[0.29,0.36,0.06,0.04,0.22,0.24,M],[-0.29,0.36,0.06,0.04,0.22,0.24,M],[0,0.37,0.292,0.05,0.17,0.02,M2,0],[0,0.66,-0.05,0.03,0.05,0.4,'#c9a24a'],[0,0.43,0.286,0.56,0.03,0.02,'#c9a24a',0]];
  return[[0,0.5,0,0.58,0.22,0.56,M],[0,0.62,0,0.46,0.06,0.44,M2],[0,0.42,0,0.6,0.05,0.58,M2],[0,0.33,-0.27,0.56,0.3,0.06,M],[0,0.34,0.29,0.06,0.2,0.03,M2,0],[0.29,0.32,0.06,0.05,0.24,0.28,M2],[-0.29,0.32,0.06,0.05,0.24,0.28,M2]]}
for(const k of ['helm','zbroja','rekawice','buty'])if(LKNAME[k])while(LKNAME[k].length<10)LKNAME[k].push('—');for(const k of ['helm','zbroja','rekawice','buty'])if(LKNAME[k])LKNAME[k].push(...LKNEW);
// v134: nowe style zbroi (lk 10–17) — własne hełmy i nakładki na napierśnik, na dowolnym materiale
function helmStyle(k,M,M2,c){const D='#141414',Hi=darker(M,1.15),G='#d8b33c',MAIL='#8a9096';
  if(k===10)return[[0,0.34,-0.01,0.6,0.52,0.6,M],[0,0.24,0.3,0.56,0.26,0.08,M],[0,0.5,0.27,0.56,0.16,0.08,M2],[0,0.405,0.315,0.54,0.035,0.012,D,0],[0,0.64,0,0.5,0.06,0.48,M2],[0,0.74,-0.04,0.08,0.18,0.3,'#c8302a'],[0,0.84,-0.1,0.07,0.12,0.22,'#f2ece0'],[0,0.4,-0.33,0.52,0.42,0.05,'#2a4a8a'],[0,0.2,-0.34,0.56,0.08,0.06,'#e8c040',0]];
  if(k===11){const L=[[0,0.5,0,0.58,0.2,0.56,M],[0,0.62,0,0.44,0.08,0.42,M],[0,0.68,0,0.24,0.05,0.24,M2],[0,0.6,0,0.04,0.18,0.58,c],[0,0.6,0,0.6,0.18,0.04,c],[0,0.43,0,0.61,0.04,0.59,c],[0,0.3,0.297,0.05,0.16,0.03,M2],[0,0.14,-0.06,0.58,0.2,0.46,MAIL],[0.285,0.22,0.06,0.04,0.2,0.3,MAIL],[-0.285,0.22,0.06,0.04,0.2,0.3,MAIL]];for(const sg of [1,-1])L.push([sg*0.115,0.37,0.292,0.19,0.03,0.02,M2],[sg*0.115,0.27,0.292,0.19,0.03,0.02,M2],[sg*0.205,0.32,0.292,0.03,0.12,0.02,M2]);return L}
  if(k===12){const L=[[0,0.36,0,0.6,0.56,0.58,M],[0,0.65,0,0.6,0.03,0.58,M2],[0.12,0.41,0.292,0.2,0.035,0.012,D,0],[-0.12,0.41,0.292,0.2,0.035,0.012,D,0],[0,0.3,0.296,0.05,0.42,0.012,G,0],[0,0.41,0.297,0.05,0.05,0.012,G,0],[0,0.36,0.296,0.36,0.04,0.012,G,0]];for(let i=0;i<3;i++)for(let j=0;j<3;j++)L.push([0.1+i*0.05,0.25-j*0.05,0.297,0.022,0.022,0.01,D,0],[-0.1-i*0.05,0.25-j*0.05,0.297,0.022,0.022,0.01,D,0]);return L}
  if(k===13)return[[0,0.48,-0.02,0.58,0.3,0.6,M],[0,0.61,-0.02,0.46,0.06,0.48,Hi],[0,0.36,-0.34,0.56,0.08,0.16,M],[0,0.31,-0.41,0.5,0.05,0.1,M2],[0,0.38,0.302,0.52,0.03,0.012,D,0],[0,0.18,0.18,0.56,0.22,0.24,M2],[0,0.27,0.3,0.52,0.06,0.04,M],[0,0.1,0.22,0.48,0.06,0.16,M],[0.27,0.2,0.0,0.05,0.2,0.3,M2],[-0.27,0.2,0.0,0.05,0.2,0.3,M2]];
  if(k===14){const L=[[0,0.36,0,0.6,0.54,0.58,M],[0,0.65,0,0.05,0.06,0.58,c],[0,0.31,0.33,0.38,0.22,0.1,M],[0,0.3,0.4,0.22,0.14,0.06,M2],[0,0.29,0.44,0.1,0.08,0.04,M2],[0,0.425,0.302,0.52,0.03,0.012,D,0]];for(const x of [-0.2,-0.1,0.1,0.2])L.push([x,0.52,0.295,0.02,0.18,0.012,Hi,0]);for(const [x,y] of [[-0.06,0.33],[0.06,0.33],[-0.06,0.27],[0.06,0.27],[0,0.3]])L.push([x,y,0.432,0.022,0.022,0.01,D,0]);return L}
  if(k===15){const HC='#3e5a2c',HD2='#2c4220';return[[0,0.6,-0.02,0.58,0.1,0.56,HC],[0,0.38,-0.285,0.58,0.46,0.065,HC],[0.277,0.38,-0.02,0.04,0.44,0.52,HC,0],[-0.277,0.38,-0.02,0.04,0.44,0.52,HC,0],[0,0.52,-0.36,0.18,0.18,0.1,HC],[0,0.42,-0.43,0.12,0.12,0.08,HC],[0,0.6,0.27,0.58,0.06,0.04,HD2,0],[0,0.15,0.24,0.5,0.14,0.05,'#5a3a22'],[0.27,0.62,-0.1,0.03,0.22,0.06,'#e8e2cc',0],[0.27,0.75,-0.13,0.025,0.1,0.05,'#a8302a',0]]}
  if(k===16){const L=[[0,0.52,0,0.58,0.22,0.56,M],[0,0.64,0,0.42,0.08,0.4,M],[0,0.7,0,0.24,0.05,0.24,M2],[0,0.76,0,0.06,0.1,0.06,G],[0,0.43,0.3,0.5,0.03,0.12,M2],[0,0.32,0.315,0.04,0.26,0.03,M2],[0,0.42,0,0.6,0.03,0.58,G,0]];for(const sg of [1,-1])L.push([sg*0.285,0.26,0.1,0.05,0.28,0.24,M],[sg*0.29,0.26,0.1,0.04,0.2,0.16,Hi,0]);for(let i=0;i<4;i++)L.push([0,0.36-i*0.075,-0.3-i*0.025,0.56-i*0.02,0.08,0.08,i%2?M2:M]);return L}
  if(k===17){const L=[[0,0.37,0,0.6,0.52,0.58,M],[0,0.64,0,0.62,0.07,0.6,G],[0,0.39,0.292,0.5,0.04,0.012,D,0],[0,0.3,0.296,0.06,0.36,0.012,G,0],[0,0.12,0.29,0.56,0.04,0.02,G,0]];for(const [x,z] of [[-0.24,0.24],[0,0.3],[0.24,0.24],[-0.24,-0.24],[0.24,-0.24],[0,-0.3]])L.push([x,0.72,z,0.07,0.1,0.07,G]);L.push([0,0.66,0.312,0.06,0.04,0.012,'#c8282a',0],[-0.15,0.66,0.31,0.04,0.03,0.012,'#3a6ad8',0],[0.15,0.66,0.31,0.04,0.03,0.012,'#3aa04a',0]);return L}
  // ★ epickie (18–25)
  if(k===18){const R='#8a1a14',R2='#5a0e0a',L=[[0,0.36,0,0.6,0.54,0.58,R],[0,0.3,0.31,0.42,0.24,0.1,R],[0,0.28,0.38,0.3,0.16,0.08,R2],[0,0.43,0.305,0.5,0.03,0.012,'!#ffb030',0],[0,0.66,0.05,0.08,0.08,0.46,'#d8c8a0']];for(const sg of [1,-1])L.push([sg*0.24,0.62,-0.12,0.08,0.1,0.18,'#d8c8a0'],[sg*0.27,0.66,-0.28,0.07,0.1,0.18,'#c8b890'],[sg*0.29,0.7,-0.42,0.06,0.08,0.14,'#b8a880'],[sg*0.31,0.36,0.05,0.04,0.14,0.3,R2]);for(let i=0;i<5;i++)L.push([0,0.68+Math.sin(i/4*Math.PI)*0.04,0.2-i*0.12,0.04,0.08,0.06,'#c8b890']);return L}
  if(k===19){const W='#f4f2ea',G2='#e8c860',L=[[0,0.36,0,0.6,0.54,0.58,W],[0,0.64,0,0.5,0.06,0.48,G2],[0,0.4,0.292,0.5,0.04,0.012,'#3a3a4a',0],[0,0.28,0.296,0.06,0.3,0.012,G2,0]];for(const sg of [1,-1])for(let i=0;i<4;i++)L.push([sg*(0.32+i*0.04),0.42+i*0.06,-0.02-i*0.05,0.04,0.1+i*0.02,0.22-i*0.03,i%2?W:G2]);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;L.push([Math.cos(a)*0.28,0.86,Math.sin(a)*0.28,0.07,0.03,0.07,'!#fff2a0'])}return L}
  if(k===20){const B='#2a2224',L=[[0,0.36,0,0.6,0.54,0.58,B],[0,0.38,0.292,0.46,0.06,0.012,'#1a0a0a',0],[0.12,0.38,0.296,0.12,0.04,0.012,'!#ff3a1a',0],[-0.12,0.38,0.296,0.12,0.04,0.012,'!#ff3a1a',0],[0,0.2,0.3,0.5,0.03,0.012,'!#ff6a1a',0]];for(const sg of [1,-1])L.push([sg*0.32,0.56,0.04,0.1,0.1,0.12,'#3a2a24'],[sg*0.4,0.66,0.02,0.09,0.12,0.1,'#4a3a30'],[sg*0.44,0.8,-0.04,0.08,0.14,0.08,'#5a4a3a'],[sg*0.42,0.94,-0.1,0.06,0.12,0.06,'#d8c8a0'],[sg*0.38,1.03,-0.14,0.04,0.08,0.04,'#e8dcc0']);for(let i=0;i<4;i++)L.push([(i-1.5)*0.12,0.62,0.2-i%2*0.1,0.03,0.04,0.12,'!#ff7a2a']);return L}
  if(k===21){const I='#9ac8e8',L=[[0,0.36,0,0.6,0.54,0.58,I],[0,0.4,0.292,0.5,0.04,0.012,'!#bff4ff',0],[0,0.64,0,0.52,0.06,0.5,'#d8f0ff']];for(let i=0;i<9;i++){const a=i/9*Math.PI*2,h=0.14+((i*37)%5)*0.05;L.push([Math.cos(a)*0.24,0.68+h/2,Math.sin(a)*0.24,0.07,h,0.07,i%2?'!#bff4ff':'#d8f8ff'])}L.push([0,0.8,0.22,0.08,0.32,0.08,'!#e8fbff']);return L}
  if(k===22){const V='#2a1e3a',L=[[0,0.6,-0.02,0.6,0.12,0.58,V],[0,0.38,-0.29,0.6,0.5,0.07,V],[0.28,0.38,-0.02,0.05,0.5,0.54,V],[-0.28,0.38,-0.02,0.05,0.5,0.54,V],[0,0.52,-0.36,0.2,0.2,0.1,V],[0,0.62,0.28,0.6,0.08,0.06,'#1a1226'],[0,0.3,0.26,0.5,0.4,0.03,'#100a18'],[0.11,0.36,0.28,0.12,0.04,0.012,'!#c890ff',0],[-0.11,0.36,0.28,0.12,0.04,0.012,'!#c890ff',0]];for(let i=0;i<5;i++){const a=i/5*Math.PI*2;L.push([Math.cos(a)*0.42,0.5+Math.sin(i*2.1)*0.08,Math.sin(a)*0.42,0.05,0.09,0.05,'!#b070ff'])}return L}
  if(k===23){const S2='#b8c8dc',L=[[0,0.36,0,0.6,0.54,0.58,S2],[0,0.4,0.292,0.5,0.04,0.012,'!#7ad8ff',0],[0,0.7,-0.05,0.04,0.12,0.4,'!#9ae8ff'],[0,0.64,0,0.5,0.05,0.48,'#2a4a8a']];for(const sg of [1,-1])L.push([sg*0.31,0.5,-0.04,0.04,0.12,0.24,'#2a4a8a'],[sg*0.34,0.62,-0.12,0.04,0.14,0.18,'#3a5aa8'],[sg*0.36,0.74,-0.2,0.035,0.12,0.12,'!#9ae8ff']);L.push([0.08,0.25,0.296,0.03,0.12,0.012,'!#9ae8ff',0],[0.05,0.2,0.297,0.06,0.03,0.012,'!#9ae8ff',0]);return L}
  if(k===24){const BK='#5a3e24',LF='#4a8a32',L=[[0,0.36,0,0.6,0.54,0.58,BK],[0,0.4,0.292,0.5,0.04,0.012,'!#9aff6a',0],[0,0.62,0,0.6,0.08,0.58,'#3e6a2a']];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;L.push([Math.cos(a)*0.3,0.66,Math.sin(a)*0.29,0.09,0.06,0.09,i%3?LF:'#e86a8a'])}for(const sg of [1,-1])L.push([sg*0.18,0.72,0,0.05,0.18,0.05,BK],[sg*0.28,0.84,-0.02,0.2,0.04,0.04,BK],[sg*0.36,0.94,-0.02,0.04,0.2,0.04,BK],[sg*0.24,0.92,-0.02,0.04,0.12,0.04,BK],[sg*0.4,1.04,-0.04,0.04,0.1,0.04,'#7a5a34']);return L}
  // zwykłe (26–33)
  if(k===26)return[[0,0.6,0,0.5,0.1,0.48,M],[0,0.52,0,0.82,0.03,0.8,M2],[0,0.5,0,0.84,0.012,0.82,Hi,0],[0,0.66,0,0.36,0.04,0.34,M],[0,0.3,-0.26,0.56,0.4,0.06,'#c8b890'],[0.28,0.3,0,0.04,0.4,0.48,'#c8b890'],[-0.28,0.3,0,0.04,0.4,0.48,'#c8b890'],[0,0.12,0.16,0.5,0.1,0.18,'#c8b890']];
  if(k===27){const L=[[0,0.58,0,0.52,0.14,0.5,M],[0,0.68,0,0.06,0.16,0.46,M],[0,0.76,0,0.04,0.06,0.36,Hi],[0,0.5,0.3,0.4,0.03,0.14,M2],[0,0.5,-0.3,0.4,0.03,0.14,M2],[0,0.48,0,0.62,0.03,0.6,M2]];for(const sg of [1,-1])L.push([sg*0.3,0.52,0.32,0.06,0.07,0.06,M2],[sg*0.3,0.52,-0.32,0.06,0.07,0.06,M2]);L.push([0.27,0.66,0.02,0.03,0.18,0.06,'#c8302a',0]);return L}
  if(k===28)return[[0,0.38,0,0.6,0.56,0.58,M],[0,0.66,0,0.5,0.04,0.48,M2],[0,0.38,0.292,0.36,0.06,0.012,D,0],[0,0.24,0.292,0.08,0.24,0.012,D,0],[0,0.38,0.297,0.38,0.012,0.008,Hi,0],[0,0.12,-0.04,0.6,0.04,0.58,M2]];
  if(k===29){const L=[[0,0.52,-0.02,0.58,0.26,0.58,M],[0,0.66,-0.02,0.06,0.12,0.52,M2],[0,0.43,0.3,0.54,0.03,0.12,M],[0,0.42,-0.33,0.56,0.06,0.12,M],[0,0.36,-0.36,0.52,0.06,0.1,M2]];for(const sg of [1,-1])L.push([sg*0.29,0.28,0.08,0.04,0.28,0.26,M],[sg*0.3,0.22,0.12,0.03,0.04,0.04,'#d8b33c',0]);return L}
  if(k===30){const CC='#7a2a2a';return[[0,0.6,0,0.56,0.12,0.54,CC],[0,0.68,-0.06,0.42,0.08,0.4,CC],[0,0.52,0,0.62,0.04,0.6,darker(CC,0.8)],[0.1,0.78,-0.22,0.12,0.06,0.3,CC],[0.14,0.72,-0.4,0.1,0.14,0.08,CC],[0.14,0.6,-0.44,0.08,0.2,0.06,CC],[0,0.3,-0.27,0.54,0.36,0.05,'#5a4a3a']]}
  if(k===31){const L=[[0,0.44,-0.02,0.58,0.4,0.58,M],[0,0.68,-0.06,0.4,0.08,0.4,M],[0,0.75,-0.08,0.16,0.06,0.16,M2],[0,0.32,0.32,0.4,0.24,0.12,M],[0,0.3,0.4,0.24,0.16,0.08,M],[0,0.29,0.46,0.12,0.1,0.06,M2],[0,0.4,0.322,0.4,0.03,0.012,D,0],[0,0.14,-0.06,0.6,0.2,0.48,'#8a9096'],[0.29,0.2,0.06,0.04,0.2,0.32,'#8a9096'],[-0.29,0.2,0.06,0.04,0.2,0.32,'#8a9096']];for(const [x,y] of [[-0.06,0.3],[0.06,0.3],[0,0.26],[-0.06,0.24],[0.06,0.24]])L.push([x,y,0.452,0.022,0.022,0.01,D,0]);return L}
  if(k===32)return[[0,0.5,0,0.58,0.2,0.56,M],[0,0.62,0,0.42,0.08,0.4,M],[0,0.7,0,0.24,0.08,0.24,M],[0,0.76,0,0.1,0.06,0.1,M2],[0,0.42,0,0.6,0.04,0.58,M2],[0,0.3,0.3,0.06,0.24,0.04,M],[0,0.14,-0.06,0.6,0.22,0.48,'#8a9096'],[0.29,0.22,0.06,0.04,0.22,0.32,'#8a9096'],[-0.29,0.22,0.06,0.04,0.22,0.32,'#8a9096']];
  if(k===33){const F='#7a6a5a',F2='#5a4a3a',L=[[0,0.6,-0.02,0.6,0.14,0.58,F],[0,0.4,-0.29,0.6,0.46,0.08,F],[0.285,0.4,-0.02,0.06,0.44,0.5,F],[-0.285,0.4,-0.02,0.06,0.44,0.5,F],[0,0.66,0.2,0.36,0.12,0.24,F2],[0,0.62,0.33,0.2,0.1,0.06,'#3a2a20'],[0,0.6,0.37,0.08,0.05,0.03,'#141414']];for(const sg of [1,-1])L.push([sg*0.18,0.74,0.08,0.08,0.12,0.06,F],[sg*0.13,0.66,0.31,0.03,0.04,0.012,'#e8c040',0],[sg*0.06,0.56,0.33,0.03,0.06,0.03,'#f2ead8']);return L}
  return helmL('plyt',M,M2,c)}
function armTrim(M,rar){return rar>=7?'#fff0b0':rar>=6?'#7ad8cc':rar>=5?'#3a1418':rar>=4?'#d9b23a':rar>=3?'#c9a24a':darker(M,1.22)}
// dodatkowe elementy zbroi: rękawy/naramienniki, karwasze, nagolenniki, faktura kolczugi, nity, sprzączka pasa
function armorExtra(u,mt,M,M2,c,bw,add,gl){const hard=mt==='plyt'||mt==='krasn'||mt==='smok',D=darker(M,0.72),HI=darker(M,1.18);
  add(u.torso,[[0,0.17,0.186,0.09,0.09,0.012,'#c9a24a',0],[0,0.17,0.19,0.04,0.05,0.008,darker(M2,0.7),0]]);
  for(const [s,e,sg] of [[u.la,u.le,-1],[u.ra,u.re,1]]){if(!s)continue;
    if(hard){add(s,[[0,-0.14,0,0.235,0.2,0.245,M],[0,-0.06,0,0.245,0.03,0.255,D],[0,-0.22,0,0.245,0.03,0.255,D],[0,0.09,0,0.33,0.07,0.34,HI],[0,0.15,0,0.26,0.05,0.27,M2]]);if(mt==='smok')add(s,[[0,0.19,0,0.24,0.04,0.25,D],[sg*0.13,0.12,0.06,0.02,0.02,0.02,'#b08a4a'],[sg*0.13,0.12,-0.06,0.02,0.02,0.02,'#b08a4a']])}
    else if(mt==='kolcz')add(s,[[0,-0.12,0,0.232,0.2,0.242,M2],[0,-0.05,0.122,0.2,0.008,0.004,D,0],[0,-0.11,0.122,0.2,0.008,0.004,D,0],[0,-0.17,0.122,0.2,0.008,0.004,D,0]]);
    else if(mt==='elf')add(s,[[0,-0.1,0,0.226,0.18,0.236,M],[0,0.07,0.02,0.3,0.05,0.24,HI],[0,0.04,-0.06,0.24,0.04,0.2,M2]]);
    else add(s,[[0,-0.11,0,0.228,0.18,0.238,M],[0,0.06,0,0.3,0.06,0.31,M2],[0,-0.03,0.121,0.03,0.12,0.004,'#3a2414',0]]);
    if(e&&!gl)add(e,[[0,-0.1,0,0.212,0.12,0.222,hard?M:M2],[0,-0.05,0,0.22,0.025,0.23,D]])}
  if(mt==='kolcz'){const L=[];for(let k=0;k<5;k++)L.push([0,0.2+k*0.075,0.1805,0.54*bw,0.008,0.004,D,0],[0,0.2+k*0.075,-0.1805,0.54*bw,0.008,0.004,D,0]);add(u.torso,L)}
  if(hard){const L=[];for(const sx of [-0.22,0.22])for(const y of [0.5,0.26])L.push([sx*bw,y,0.185,0.025,0.025,0.01,HI,0]);add(u.torso,L)}
  for(const l of [u.ll,u.rl]){if(!l)continue;if(hard)add(l,[[0,-0.17,0.005,0.25,0.22,0.27,M],[0,-0.06,0.005,0.255,0.03,0.275,D],[0,-0.33,0.13,0.17,0.1,0.06,HI],[0,-0.33,0.155,0.07,0.05,0.02,M2,0]]);
    else if(mt==='kolcz')add(l,[[0,-0.1,0,0.252,0.14,0.268,M2]]);else if(mt==='skora')add(l,[[0,-0.12,0.13,0.18,0.18,0.03,M],[0,-0.12,0.147,0.03,0.16,0.006,'#3a2414',0]]);else if(mt==='elf')add(l,[[0,-0.1,0.13,0.2,0.16,0.025,M],[0,-0.03,0.14,0.21,0.03,0.02,'#d9b23a',0]])}}
function applyGear(g,eq){CURM=null;const u=g.userData;const sig=gearSig(eq)+'|'+(u.herb?herbStr(u.herb):'');if(u.gsig===sig)return;u.gsig=sig;if(u.acape){if(u.cape===u.acape)u.cape=null;u.acape=null}{const shb=!!(eq.tarcza&&eq.tarcza.bk);u.noCape=shb;if(u.cape)u.cape.visible=!shb}
  for(const m of (u.gear||[]))m.parent&&m.parent.remove(m);u.gear=[];const add=(parent,list,mat)=>{const m=new THREE.Mesh(rboxes(list),mat||CURM||decoMat);{const q=parent.userData&&parent.userData.prs;if(q)m.scale.set(q[0],q[1],q[2])}m.castShadow=true;parent.add(m);u.gear.push(m);return m};
  const bw=u.look&&u.look.build?1.12:1;
  if(u.head&&u.head.userData.hairM)u.head.userData.hairM.visible=!eq.helm;if(u.head&&u.head.userData.hairCapM)u.head.userData.hairCapM.visible=!!eq.helm;if(u.head&&u.head.userData.beardM){const bm=u.head.userData.beardM;if(eq.helm){const cl=eq.helm.mat==='plyt'||eq.helm.mat==='krasn'||eq.helm.mat==='smok'||eq.helm.lk===3||eq.helm.lk===10||eq.helm.lk===12||eq.helm.lk===13||eq.helm.lk===14||eq.helm.lk===17||(eq.helm.lk>=18&&eq.helm.lk<=24)||eq.helm.lk===28||eq.helm.lk===31;bm.scale.set(0.8,cl?0.9:0.97,cl?0.9:0.96)}else bm.scale.set(1,1,1);/* v151: broda nie wchodzi w ubranie i zbroję — wysunięta przed pierś */if(bm.userData.low)bm.userData.low.position.z=(eq.helm&&bm.scale.z<0.95)?0.01:(eq.zbroja?0.075:0.02)}// włosy chowają się pod hełmem
  CURM=eq.helm?armorMat(eq.helm.mat):null;if(eq.helm){const gem=RAR[eq.helm.rar].c,M=gMat(eq.helm),c=armTrim(M,eq.helm.rar),M2=darker(M,0.8),mt=eq.helm.mat;const L=(eq.helm.lk>=10&&eq.helm.lk!==25)?helmStyle(eq.helm.lk,M,M2,c):helmL(mt,M,M2,c);
    if(eq.helm.rar>=3)L.push([0,mt==='plyt'?0.55:0.52,0.3,0.06,0.06,0.012,gem,0]);for(let i=0;i<L.length;i++)if(L[i][6]===c&&L[i][1]>0.68)L.splice(i--,1);const LG=L.filter(b=>typeof b[6]==='string'&&b[6][0]==='!');add(u.head,L.filter(b=>!(typeof b[6]==='string'&&b[6][0]==='!')));if(LG.length)add(u.head,LG.map(b=>[b[0],b[1],b[2],b[3],b[4],b[5],b[6],0]),GLOWMAT)}
  CURM=eq.zbroja?armorMat(eq.zbroja.mat):null;if(eq.zbroja){const gem=RAR[eq.zbroja.rar].c,M=gMat(eq.zbroja),c=armTrim(M,eq.zbroja.rar),M2=darker(M,0.8),mt=eq.zbroja.mat;if(mt==='plyt'||mt==='krasn'||mt==='smok')add(u.torso,[[0,0.46,0,0.6*bw,0.04,0.37,M2,0],[0,0.3,0,0.6*bw,0.04,0.37,M2,0]]);if(mt==='skora')add(u.torso,[[0.15,0.36,0.18,0.02,0.36,0.012,'#3a2414',0],[-0.15,0.36,0.18,0.02,0.36,0.012,'#3a2414',0]]);if(mt==='smok')for(let k=0;k<4;k++)add(u.torso,[[0,0.2+k*0.1,-0.19,0.12,0.06,0.04,'#e8d8a8',0]]);add(u.torso,[[0,0.36,0,0.58*bw,0.44,0.355,M],[0,0.57,0,0.44,0.06,0.37,M2],[0,0.17,0,0.6*bw,0.08,0.36,M2],[0,0.38,0.18,0.14,0.14,0.012,gem,0],[0,0.36,0.183,0.03,0.4,0.012,M2,0]]);
    for(const s of [u.la,u.ra])add(s,[[0,0.03,0,0.27,0.13,0.28,M],[0,-0.05,0,0.25,0.05,0.26,c]])}
  CURM=eq.zbroja?armorMat(eq.zbroja.mat):null;if(eq.zbroja){const gem=RAR[eq.zbroja.rar].c,M=gMat(eq.zbroja),c=armTrim(M,eq.zbroja.rar),M2=darker(M,0.8),mt=eq.zbroja.mat;
    if(mt==='kolcz'||mt==='plyt'||mt==='krasn')add(u.torso,[[0,-0.03,0,0.6*bw,0.24,0.37,mt==='kolcz'?M2:'#8a8f94']]);
    if(mt==='plyt'||mt==='smok'||mt==='krasn'){add(u.torso,[[0,0.6,0.01,0.34,0.08,0.36,M2],[0,0.4,0.186,0.05,0.38,0.012,darker(M,1.15),0]]);for(const sg of [-1,1])add(u.torso,[[sg*0.15,-0.06,0.19,0.2,0.24,0.03,M,0]]);for(const s of [u.la,u.ra])add(s,[[0,0.0,0,0.29,0.08,0.3,M2],[0,-0.08,0,0.26,0.06,0.28,M]])}
    if(mt==='skora')add(u.torso,[[0.2,0.35,0.181,0.05,0.5,0.012,'#3a2414',0],[0,0.05,0.18,0.12,0.08,0.02,'#c9a24a',0]]);
    if(mt==='elf'){add(u.torso,[[0,0.36,0.183,0.06,0.42,0.012,'#d9b23a',0],[0.12,0.48,0.182,0.1,0.06,0.012,'#5a9a4a',0],[-0.12,0.3,0.182,0.1,0.06,0.012,'#5a9a4a',0],[0.2,0.1,0,0.08,0.06,0.38,'#5a9a4a']])}
    if(eq.zbroja.rar>=3)add(u.torso,[[0,0.62,-0.17,0.5,0.06,0.04,c,0]]);
    armorExtra(u,mt,M,M2,c,bw,add,!!eq.rekawice)}
  CURM=eq.rekawice?armorMat(eq.rekawice.mat):null;if(eq.rekawice){const M=gMat(eq.rekawice),c=armTrim(M,eq.rekawice.rar),mt=eq.rekawice.mat;if(mt==='plyt'||mt==='smok'||mt==='krasn')for(const e of [u.le,u.re])add(e,[[0,-0.12,0,0.2,0.08,0.22,darker(M,0.85)]]);if(mt==='skora')for(const e of [u.le,u.re])add(e,[[0,-0.1,0,0.18,0.03,0.2,'#3a2414',0]]);for(const e of [u.le,u.re])add(e,[[0,-0.28,0.01,0.18,0.16,0.19,M],[0,-0.18,0,0.2,0.07,0.21,c]])}
  CURM=eq.buty?armorMat(eq.buty.mat):null;if(eq.buty&&(eq.buty.mat==='plyt'||eq.buty.mat==='smok'||eq.buty.mat==='krasn')){const M=gMat(eq.buty);for(const l of [u.ll,u.rl])add(l,[[0,-0.35,0.13,0.14,0.12,0.04,M],[0,-0.42,0.02,0.22,0.12,0.25,darker(M,0.85)]])}
  CURM=eq.buty?armorMat(eq.buty.mat):null;if(eq.buty){const M=eq.buty.mat?gMat(eq.buty):eq.buty.rar>=2?MET2[eq.buty.rar]:'#6a4428',c=armTrim(M,eq.buty.rar);for(const l of [u.ll,u.rl])add(l,[[0,-0.58,0.028,0.25,0.29,0.325,M],[0,-0.45,0.005,0.265,0.06,0.285,c],[0,-0.72,0.04,0.26,0.04,0.34,'#2a1c12']])}
  CURM=eq.tarcza?armorMat(eq.tarcza.mat):null;if(eq.tarcza&&(u.le||u.la)){const it=eq.tarcza,c=RAR[it.rar].c,M=gMat(it),M2=darker(M,0.75),v=it.var||'okuta',W='#7a5030';let par=u.le||u.la;/* v143: tarcza noszona na plecach zamiast peleryny */if(it.bk&&u.torso){const bg=new THREE.Group();bg.rotation.y=-Math.PI/2;bg.rotation.x=0;bg.position.set(0,0.64*(u.pr?u.pr.th:1),-0.07*(u.pr?u.pr.td:1));u.torso.add(bg);u.gear.push(bg);par=bg;u.shBackG=bg}const L=[];
    if(v==='puklerz'){for(let i=0;i<10;i++){const a=i/10*Math.PI*2;L.push([-0.13,-0.25+Math.cos(a)*0.17,0.04+Math.sin(a)*0.17,0.04,0.09,0.09,M2])}L.push([-0.12,-0.25,0.04,0.04,0.3,0.3,M],[-0.16,-0.25,0.04,0.06,0.1,0.1,c])}
    else if(v==='wiezowa'){L.push([-0.13,-0.2,0.04,0.05,1.0,0.5,W],[-0.155,-0.2,0.04,0.01,0.96,0.04,M2],[-0.155,-0.2,0.04,0.01,0.04,0.46,M2]);for(const y of [0.28,-0.68])L.push([-0.14,y,0.04,0.06,0.05,0.52,M]);for(const z of [-0.23,0.31])L.push([-0.14,-0.2,z,0.06,1.0,0.05,M]);L.push([-0.165,-0.2,0.04,0.02,0.18,0.14,c])}
    else if(v==='herbowa'){for(let i=0;i<6;i++){const w=0.52-i*0.07;L.push([-0.13,0.05-i*0.11,0.04,0.05,0.11,w,i%2?c:M])}L.push([-0.155,-0.2,0.04,0.01,0.66,0.06,'#f0e8d0'],[-0.155,-0.12,0.04,0.01,0.06,0.4,'#f0e8d0']);for(const s of [-1,1])L.push([-0.14,-0.2,0.04+s*0.27,0.06,0.66,0.04,M2])}
    else{for(let i=0;i<5;i++)L.push([-0.13,-0.2,0.04-0.2+i*0.1,0.05,0.62,0.095,i%2?W:'#8a5a30']);L.push([-0.14,0.11,0.04,0.06,0.05,0.52,M],[-0.14,-0.51,0.04,0.06,0.05,0.52,M],[-0.14,-0.2,0.31,0.06,0.62,0.04,M],[-0.14,-0.2,-0.23,0.06,0.62,0.04,M],[-0.165,-0.2,0.04,0.04,0.14,0.14,c])}
    add(par,L);if(u.herb&&herbOf(u.herb).sh){const H=u.herb,T=-0.178;let hb=null;if(v==='puklerz')hb=herbBoxes(H,'x-',T,-0.25,0.04,0.24,0.24,0.012,(a,b)=>Math.hypot(a-0.5,b-0.5)<0.5);else if(v==='wiezowa')hb=herbBoxes(H,'x-',T,-0.2,0.04,0.42,0.86,0.012);else if(v==='herbowa')hb=herbBoxes(H,'x-',T,-0.14,0.04,0.46,0.6,0.012,(a,b)=>b<0.55||Math.abs(a-0.5)<(1-b)*1.05);else hb=herbBoxes(H,'x-',T,-0.2,0.04,0.44,0.52,0.012);CURM=null;add(par,hb)}}
  CURM=null;
  /* v150: herb na całej pelerynie */if(u.herb&&herbOf(u.herb).tu&&u.cape&&!u.noCape){const hb=u.cape.userData.hb||[-0.445,0.6,0.86,-0.0465];add(u.cape,capeHerbBoxes(u.herb,hb))}
  if(u.herb&&herbOf(u.herb).tu&&u.torso){const H=herbOf(u.herb),zf=eq.zbroja?0.205:0.192;add(u.torso,herbBoxes(H,'z',0,0.36,zf,0.36*bw,0.44,0.012,(a,b)=>b<0.8||Math.abs(a-0.5)<(1-b)*2.6));add(u.torso,[[0,0.36,-zf,0.36*bw,0.44,0.012,HTIN[H.c1][1]],[0,0.6,zf+0.004,0.38*bw,0.03,0.012,'#c9a24a'],[0,0.6,-zf-0.004,0.38*bw,0.03,0.012,'#c9a24a']])}
  {const G='#d9b23a',FUR='#8a6a4a',FUR2='#a8886a',RV='#d8dde2';
   const GL=(p,l)=>add(p,l.map(b=>[b[0],b[1],b[2],b[3],b[4],b[5],b[6],0]),GLOWMAT);
   for(const [slot,part] of [['helm',u.head],['zbroja',u.torso]]){const it=eq[slot];if(!it||!(it.lk>=5&&it.lk<10))continue;const T=FTH[it.lk],k=it.lk,Mh=gMat(it),Md=darker(Mh,0.72),Ml=darker(Mh,1.18),MAIL='#8a9096';
     // realistyczne wykończenia: nity, grzbiety, kolczy czepiec, mosiężne obwódki — bez świecenia i rogów
     if(slot==='helm'){add(u.head,[[0,0.36,0.305,0.46,0.035,0.012,'#141414'],[0,0.62,0,0.05,0.05,0.56,Ml],[0,0.47,0.305,0.5,0.03,0.012,T.r]]);
       for(let i=0;i<7;i++)add(u.head,[[-0.24+i*0.08,0.47,0.31,0.025,0.025,0.01,T.a]]);
       if(k===5||k===8)add(u.head,[[0,0.14,-0.08,0.58,0.18,0.44,MAIL],[0.28,0.2,0.04,0.04,0.2,0.3,MAIL],[-0.28,0.2,0.04,0.04,0.2,0.3,MAIL]]);
       if(k===6)for(const x of [-0.18,-0.09,0.09,0.18])add(u.head,[[x,0.6,0,0.025,0.04,0.54,Ml]]);
       if(k===7)add(u.head,[[0,0.67,0,0.04,0.06,0.5,T.r],[0,0.3,0.31,0.05,0.22,0.012,Md]]);
       if(k===9)add(u.head,[[0,0.5,0.305,0.56,0.04,0.012,T.r],[0,0.25,0.31,0.06,0.2,0.012,T.r]])}
     else{add(u.torso,[[0,0.6,0.19,0.38*bw,0.03,0.012,T.r],[0,0.02,0.19,0.38*bw,0.03,0.012,T.r],[0,0.3,0.195,0.03,0.5,0.008,Ml]]);
       for(let r=0;r<3;r++)for(const sx of [-1,1])add(u.torso,[[sx*0.15*bw,0.14+r*0.16,0.197,0.025,0.025,0.008,T.a]]);
       if(k===6)for(const x of [-0.1,0.1])add(u.torso,[[x*bw,0.3,0.195,0.02,0.46,0.008,Ml]]);
       if(k===8||k===5)add(u.torso,[[0,-0.1,0.17,0.4*bw,0.14,0.012,MAIL],[0,-0.1,-0.17,0.4*bw,0.14,0.012,MAIL]]);
       for(const s of [u.la,u.ra]){add(s,[[0,0.13,0,0.29,0.05,0.29,Mh],[0,0.07,0,0.27,0.05,0.27,Md],[0,0.15,0,0.3,0.015,0.3,T.r]])}}}
   for(const [slot,parts] of [['rekawice',[u.le,u.re]],['buty',[u.ll,u.rl]]]){const it=eq[slot];if(!it||!(it.lk>=5&&it.lk<10))continue;const T=FTH[it.lk];for(const p of parts)add(p,slot==='rekawice'?[[0,-0.26,0.1,0.19,0.025,0.012,T.r]]:[[0,-0.5,0.172,0.2,0.025,0.012,T.r],[0,-0.3,0.172,0.06,0.06,0.012,T.a]])}
   if(eq.zbroja&&eq.zbroja.lk>=10){const k=eq.zbroja.lk,M=gMat(eq.zbroja),M2=darker(M,0.8),M3=darker(M,1.15),z=0.198,b=bw;const T=(l)=>add(u.torso,l),A=(l)=>{for(const s of [u.la,u.ra])add(s,l)};
     if(k===10){T([[0,0.24,z,0.42*b,0.7,0.012,'#2a4a8a',0],[-0.105*b,0.42,z+0.004,0.21*b,0.32,0.008,'#e8c040',0],[0.105*b,0.08,z+0.004,0.21*b,0.32,0.008,'#e8c040',0],[0,0.24,-z,0.42*b,0.7,0.012,'#2a4a8a',0],[0,-0.13,0,0.62*b,0.2,0.42,'#2a4a8a']]);A([[0,0.1,0,0.32,0.11,0.33,M],[0,0.16,0,0.26,0.04,0.27,M3]])}
     if(k===11){const l=[];for(let r=0;r<6;r++)for(let q=-3;q<=3;q++)l.push([q*0.07*b,0.08+r*0.085,z,0.06,0.075,0.012,(r+q)%2?M2:M,0]);T(l);T([[0,0.08,z+0.01,0.14,0.14,0.03,'#c9a24a',0],[0,0.3,-0.25,0.5,0.5,0.04,'#7a5030'],[0,0.3,-0.275,0.13,0.13,0.04,M],[0,0.3,-0.272,0.5,0.04,0.012,'#3a2414',0],[0,0.3,-0.272,0.04,0.5,0.012,'#3a2414',0],[0,0.62,0,0.66*b,0.1,0.42,'#8a6a4a']])}
     if(k===12){T([[0,0.2,z,0.46*b,0.72,0.012,'#f2efe6',0],[0,0.3,z+0.006,0.08,0.42,0.008,'#c8282a',0],[0,0.38,z+0.006,0.3,0.08,0.008,'#c8282a',0],[0,0.2,-z,0.46*b,0.72,0.012,'#f2efe6',0],[0,0.3,-z-0.006,0.08,0.42,0.008,'#c8282a',0],[0,0.38,-z-0.006,0.3,0.08,0.008,'#c8282a',0],[0,-0.16,0,0.6*b,0.26,0.4,'#f2efe6'],[0,0.08,0,0.6*b,0.05,0.41,'#5a3a22']])}
     if(k===13){const l=[[0,0.3,z,0.5*b,0.58,0.02,'#7a2a2a',0],[0,0.3,-z,0.5*b,0.58,0.02,'#7a2a2a',0]];for(let r=0;r<6;r++)for(let q=-2;q<=2;q++)l.push([q*0.09*b,0.06+r*0.095,z+0.012,0.025,0.025,0.01,'#d9b23a',0]);T(l);A([[0,0.06,0,0.3,0.12,0.31,M],[0,-0.02,0,0.27,0.05,0.28,M2]])}
     if(k===14){const l=[[0,0.32,z,0.44*b,0.5,0.03,M],[0,0.12,z+0.02,0.34*b,0.2,0.03,M2],[0,0.25,z+0.03,0.1,0.06,0.02,M2]];for(const x of [-0.14,-0.07,0,0.07,0.14])l.push([x*b,0.38,z+0.016,0.02,0.36,0.012,M3,0]);for(let i=0;i<3;i++)l.push([0,-0.02-i*0.07,0,0.62*b-i*0.02,0.06,0.42,i%2?M2:M]);T(l);A([[0,0.1,0,0.34,0.12,0.35,M],[0,0.18,0,0.06,0.08,0.34,M3],[0,0.02,0,0.3,0.05,0.31,M2]])}
     if(k===15){const HC='#3e5a2c',l=[[0,0.6,0,0.68*b,0.1,0.4,HC],[0,0.48,-0.17,0.62*b,0.3,0.04,HC],[0,0.48,0.17,0.3*b,0.18,0.03,HC]];for(let i=0;i<7;i++)l.push([-0.2*b+i*0.065*b,0.08+i*0.075,z+0.01,0.08,0.06,0.02,'#5a3a22',0]);l.push([0.18*b,0.0,z+0.02,0.1,0.1,0.06,'#6a4a2a'],[-0.18*b,0.0,z+0.02,0.1,0.1,0.06,'#6a4a2a']);T(l)}
     if(k===16){const l=[];for(let r=0;r<7;r++)for(let q=-3;q<=3;q++)l.push([q*0.075*b+(r%2)*0.037,0.06+r*0.08,z,0.068,0.07,0.014,r%2?M2:M3,0]);l.push([0.08*b,0.42,z+0.012,0.24,0.36,0.012,'#d8a040',0]);for(const [x,y] of [[0.02,0.5],[0.12,0.4],[0.04,0.32],[0.14,0.54],[0.16,0.3]])l.push([x*b,y,z+0.02,0.03,0.03,0.008,'#2a1a10',0]);
       for(const sg of [1,-1]){l.push([sg*0.2,0.72,-0.26,0.04,1.15,0.04,'#7a5230']);for(let i=0;i<11;i++){const y=0.22+i*0.1;l.push([sg*(0.23+0.012*Math.sin(i)),y,-0.27,0.1,0.07,0.035,i%2?'#f2f0ea':'#e2ded4'])}l.push([sg*0.2,1.32,-0.24,0.05,0.08,0.05,'#d9b23a'])}T(l);A([[0,0.1,0,0.31,0.11,0.32,M],[0,0.03,0,0.28,0.05,0.29,M2]])}
     if(k===26){const Q='#c8b890',l=[[0,0.3,z,0.5*b,0.6,0.025,Q,0],[0,0.3,-z,0.5*b,0.6,0.025,Q,0],[0,0.6,0.02,0.4,0.08,0.36,darker(Q,0.9)]];for(let i=0;i<7;i++)l.push([0,0.04+i*0.085,z+0.014,0.5*b,0.012,0.008,darker(Q,0.8),0]);for(const x of [-0.12,0,0.12])l.push([x*b,0.3,z+0.014,0.012,0.58,0.008,darker(Q,0.8),0]);T(l);A([[0,-0.12,0,0.26,0.3,0.27,Q],[0,-0.05,0,0.265,0.012,0.275,darker(Q,0.8)],[0,-0.15,0,0.265,0.012,0.275,darker(Q,0.8)]])}
     if(k===27){const R1='#a8302a',Y1='#e8c040',l=[];for(let i=0;i<6;i++)l.push([(-0.2+i*0.08)*b,0.3,z,0.08*b,0.6,0.016,i%2?Y1:R1,0]);l.push([0,0.06,z+0.01,0.5*b,0.05,0.012,'#3a2414',0],[0,0.3,-z,0.5*b,0.6,0.016,R1,0]);T(l);A([[0,-0.12,0,0.26,0.3,0.27,R1],[0.07,-0.12,0,0.06,0.3,0.275,Y1]])}
     if(k===28){const L1='#5a3a22',l=[[0,0.3,z,0.48*b,0.56,0.025,L1,0],[0,0.3,-z,0.48*b,0.56,0.025,L1,0]];for(const sx of [-0.14,0.14])l.push([sx*b,0.3,z+0.014,0.04,0.56,0.012,'#2a1a10',0],[sx*b,0.48,z+0.02,0.05,0.04,0.012,'#b8bec4',0],[sx*b,0.2,z+0.02,0.05,0.04,0.012,'#b8bec4',0]);l.push([0,0.62,0,0.66*b,0.08,0.4,L1]);T(l);A([[0,0.08,0,0.3,0.1,0.31,L1],[0,0.02,0,0.28,0.03,0.29,'#2a1a10']])}
     if(k===29){const l=[[0,0.36,z,0.46*b,0.46,0.03,M],[0,0.42,z+0.02,0.03,0.36,0.012,M3,0]];for(let i=0;i<3;i++)l.push([0.14*b,-0.02-i*0.07,0.08,0.22*b,0.07,0.28,i%2?M2:M],[-0.14*b,-0.02-i*0.07,0.08,0.22*b,0.07,0.28,i%2?M2:M]);T(l);A([[0,-0.12,0,0.27,0.3,0.28,'#2a4a8a'],[0,-0.12,0.135,0.06,0.3,0.012,'#e8c040',0],[0.09,-0.12,0.135,0.04,0.3,0.012,'#e8c040',0],[-0.09,-0.12,0.135,0.04,0.3,0.012,'#e8c040',0],[0,0.08,0,0.31,0.1,0.32,M]])}
     if(k===30){const G1='#4a6a3a',l=[[0,0.3,z,0.5*b,0.6,0.02,G1,0],[0,0.3,-z,0.5*b,0.6,0.02,G1,0],[0,0.06,z+0.012,0.5*b,0.05,0.012,'#3a2414',0],[0.1*b,0.04,z+0.03,0.1,0.1,0.06,'#6a4a2a']];T(l);for(const e of [u.le,u.re])add(e,[[0,-0.12,0.02,0.22,0.12,0.24,'#6a4a2a']])}
     if(k===31){const J='#2a4a8a',l=[[0,0.3,z,0.5*b,0.6,0.02,J,0],[0,0.3,-z,0.5*b,0.6,0.02,J,0],[0,-0.12,0,0.62*b,0.24,0.42,J],[0,0.3,z+0.012,0.2,0.24,0.008,'#e8c040',0],[0,0.3,z+0.016,0.1,0.12,0.006,'#a8302a',0]];for(let i=0;i<5;i++)l.push([0,0.04+i*0.12,z+0.012,0.5*b,0.012,0.006,darker(J,0.75),0]);T(l)}
     if(k===32){const T1='#8a6a3a',l=[[0,0.1,0,0.6*b,0.5,0.4,'#8a9096'],[0,-0.22,0,0.62*b,0.16,0.42,'#8a9096'],[0,0.36,z,0.46*b,0.5,0.02,T1,0],[0,0.36,-z,0.46*b,0.5,0.02,T1,0],[0,0.06,z+0.01,0.5*b,0.05,0.012,'#3a2414',0]];T(l);A([[0,-0.12,0,0.26,0.3,0.27,'#8a9096']])}
     if(k===33){const F='#7a6a5a',F2='#5a4a3a',l=[[0,0.62,0,0.7*b,0.14,0.44,F],[0,0.5,-0.18,0.64*b,0.32,0.06,F],[0,0.42,-0.22,0.4*b,0.3,0.04,F2]];for(let i=0;i<6;i++)l.push([(-0.2+i*0.08)*b,0.18+(i%2)*0.06,z,0.06,0.04,0.02,'#3a2414',0]);l.push([0,0.06,z+0.012,0.5*b,0.06,0.012,'#3a2414',0],[0.16*b,0.36,z+0.01,0.03,0.4,0.012,'#3a2414',0],[0,0.06,z+0.03,0.08,0.08,0.03,'#e8dcc0']);T(l);A([[0,0.08,0,0.32,0.12,0.33,F],[0,-0.14,0,0.255,0.06,0.265,'#3a2414']])}
     if(k===17){T([[0,0.3,z,0.46*b,0.56,0.02,M3,0],[0,0.36,z+0.012,0.14,0.14,0.012,'#d9b23a',0],[0,0.36,z+0.014,0.06,0.24,0.008,'#d9b23a',0],[0,0.36,z+0.014,0.24,0.06,0.008,'#d9b23a',0],[0,0.6,z,0.46*b,0.03,0.012,'#d9b23a',0],[0,0.02,z,0.46*b,0.03,0.012,'#d9b23a',0],[0,0.0,-0.22,0.6*b,1.1,0.04,'#8a1a2a'],[0,0.56,-0.24,0.62*b,0.06,0.04,'#d9b23a']]);A([[0,0.1,0,0.33,0.12,0.34,M],[0,0.165,0,0.335,0.02,0.345,'#d9b23a']])}}
   if(eq.zbroja&&eq.zbroja.lk>=18){const k=eq.zbroja.lk,z=0.2,b=bw,P=(p,l)=>{const N=l.filter(q=>!(typeof q[6]==='string'&&q[6][0]==='!')),Gl=l.filter(q=>typeof q[6]==='string'&&q[6][0]==='!');if(N.length)add(p,N);if(Gl.length)GL(p,Gl)},T=l=>P(u.torso,l),A=f=>{for(const [s0,sg] of [[u.la,-1],[u.ra,1]])P(s0,f(sg))};
     if(k===18){const l=[[0,0.3,z,0.48*b,0.56,0.03,'#8a1a14',0]];for(let r=0;r<6;r++)for(let q=-2;q<=2;q++)l.push([q*0.09*b+(r%2)*0.045,0.08+r*0.09,z+0.016,0.08,0.07,0.012,r%2?'#6a120e':'#a8241a',0]);l.push([0,0.38,z+0.03,0.12,0.12,0.02,'!#ffb030',0]);for(const sg of [1,-1]){l.push([sg*0.14,0.62,-0.24,0.06,0.06,0.08,'#5a0e0a'],[sg*0.32,0.76,-0.3,0.34,0.05,0.04,'#5a0e0a'],[sg*0.5,0.84,-0.31,0.06,0.18,0.04,'#5a0e0a'],[sg*0.52,0.6,-0.32,0.05,0.34,0.04,'#5a0e0a'],[sg*0.38,0.48,-0.32,0.04,0.4,0.04,'#5a0e0a'],[sg*0.52,0.95,-0.31,0.04,0.06,0.04,'#d8c8a0']);for(let i=0;i<3;i++)l.push([sg*(0.26+i*0.11),0.56-i*0.02,-0.315,0.1,0.32-i*0.04,0.015,i%2?'#a8241a':'#8a1a14'])}T(l);A(sg=>[[0,0.1,0,0.34,0.12,0.35,'#8a1a14'],[sg*0.1,0.2,0.0,0.06,0.12,0.06,'#d8c8a0'],[sg*0.15,0.26,-0.04,0.05,0.1,0.05,'#c8b890'],[0,0.04,0.12,0.2,0.03,0.12,'!#ff8a1a']])}
     if(k===19){const l=[[0,0.3,z,0.48*b,0.56,0.03,'#f4f2ea',0],[0,0.36,z+0.02,0.16,0.16,0.012,'!#fff2a0',0],[0,0.36,z+0.025,0.04,0.36,0.008,'#e8c860',0],[0,0.36,z+0.025,0.36,0.04,0.008,'#e8c860',0]];for(const sg of [1,-1])for(let i=0;i<9;i++){const y=0.75-i*0.1,x=sg*(0.24+i*0.06);l.push([x,y,-0.26-i*0.01,0.12,0.09,0.04,i%3?'#f8f6ee':'#e2ded2']);if(i<8)l.push([x+sg*0.05,y-0.15,-0.27,0.07,0.2,0.03,'#ece8de'])}for(const sg of [1,-1])l.push([sg*0.62,0.0,-0.28,0.05,0.05,0.05,'!#fff2a0']);T(l);A(sg=>[[0,0.1,0,0.34,0.12,0.35,'#f4f2ea'],[0,0.165,0,0.345,0.02,0.355,'#e8c860'],[sg*0.16,0.12,0,0.04,0.16,0.3,'#e8c860']])}
     if(k===20){const l=[[0,0.3,z,0.48*b,0.56,0.03,'#2a2224',0]];for(const [x,y,w,h] of [[0,0.4,0.03,0.4],[-0.08,0.28,0.12,0.03],[0.1,0.46,0.14,0.03],[0.06,0.16,0.03,0.18],[-0.12,0.5,0.03,0.14]])l.push([x*b,y,z+0.018,w,h,0.012,'!#ff5a1a',0]);l.push([0,0.38,z+0.03,0.1,0.1,0.02,'!#ffb030',0]);for(let i=0;i<6;i++)l.push([-0.22+i*0.088,0.05,z+0.02,0.03,0.05,0.03,'#8a8a90']);T(l);A(sg=>[[0,0.1,0,0.36,0.13,0.37,'#2a2224'],[sg*0.06,0.22,0.06,0.05,0.12,0.05,'#5a4a3a'],[sg*0.1,0.3,0.02,0.04,0.1,0.04,'#d8c8a0'],[sg*0.04,0.22,-0.08,0.05,0.12,0.05,'#5a4a3a'],[0,0.05,0.18,0.24,0.02,0.02,'!#ff5a1a']])}
     if(k===21){const l=[[0,0.3,z,0.48*b,0.56,0.03,'#9ac8e8',0],[0,0.36,z+0.03,0.14,0.18,0.03,'!#bff4ff',0]];for(let i=0;i<5;i++)l.push([(i-2)*0.1*b,0.62+(i%2)*0.05,-0.12,0.05,0.18+(i%2)*0.08,0.05,i%2?'!#bff4ff':'#d8f8ff']);T(l);A(sg=>[[0,0.1,0,0.36,0.12,0.37,'#9ac8e8'],[sg*0.04,0.24,0.04,0.05,0.2,0.05,'!#bff4ff'],[sg*0.1,0.22,-0.06,0.05,0.16,0.05,'#d8f8ff'],[sg*0.15,0.2,0.06,0.04,0.12,0.04,'#d8f8ff']])}
     if(k===22){const l=[[0,0.3,z,0.48*b,0.56,0.03,'#2a1e3a',0],[0,0.0,-0.22,0.6*b,1.1,0.04,'#1a1226']];for(const [x,y] of [[0,0.44],[-0.1,0.3],[0.1,0.3],[0,0.16]])l.push([x*b,y,z+0.02,0.05,0.05,0.012,'!#c890ff',0]);for(let i=0;i<5;i++)l.push([(i-2)*0.12,-0.58-(i%2)*0.06,-0.22,0.1,0.1,0.04,'#1a1226']);T(l);A(sg=>[[0,0.1,0,0.34,0.12,0.35,'#2a1e3a'],[sg*0.22,0.3,0.0,0.05,0.09,0.05,'!#b070ff'],[sg*0.18,0.42,0.1,0.04,0.07,0.04,'!#b070ff']])}
     if(k===23){const l=[[0,0.3,z,0.48*b,0.56,0.03,'#b8c8dc',0]];for(const [x,y,w,h] of [[0.04,0.5,0.03,0.12],[0,0.42,0.1,0.03],[-0.04,0.34,0.03,0.12],[0,0.26,0.1,0.03],[0.04,0.18,0.03,0.1]])l.push([x*b,y,z+0.018,w,h,0.012,'!#7ad8ff',0]);l.push([0,0.6,-0.04,0.66*b,0.06,0.42,'#2a4a8a']);T(l);A(sg=>[[0,0.1,0,0.34,0.12,0.35,'#b8c8dc'],[sg*0.1,0.2,-0.06,0.04,0.16,0.2,'#2a4a8a'],[sg*0.14,0.3,-0.12,0.035,0.12,0.12,'!#9ae8ff']])}
     if(k===24){const l=[[0,0.3,z,0.48*b,0.56,0.03,'#5a3e24',0],[0,0.6,0,0.7*b,0.12,0.44,'#3e6a2a']];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;l.push([Math.cos(a)*0.34*b,0.62,Math.sin(a)*0.23,0.1,0.07,0.1,i%4?'#4a8a32':'#e86a8a'])}for(const [x,y] of [[0,0.42],[-0.08,0.3],[0.08,0.3],[0,0.18]])l.push([x*b,y,z+0.02,0.04,0.06,0.012,'!#9aff6a',0]);T(l);A(sg=>[[0,0.1,0,0.34,0.12,0.35,'#5a3e24'],[0,0.18,0,0.3,0.06,0.3,'#4a8a32'],[sg*0.12,0.14,0.12,0.06,0.06,0.06,'#e8c040']])}}
   // v136: dopracowanie epickich — więcej detali na tułowiu, rękawicach i nogach
   {const Pp=(p,l)=>{const N=l.filter(q=>!(typeof q[6]==='string'&&q[6][0]==='!')),Gl=l.filter(q=>typeof q[6]==='string'&&q[6][0]==='!');if(N.length)add(p,N);if(Gl.length)GL(p,Gl)},z=0.2,b=bw;
    const Z=eq.zbroja&&eq.zbroja.lk>=18?eq.zbroja.lk:0,R=eq.rekawice&&eq.rekawice.lk>=18?eq.rekawice.lk:0,Bt=eq.buty&&eq.buty.lk>=18?eq.buty.lk:0;
    const TOR={18:[[0,0.08,z+0.02,0.16,0.12,0.03,'#d8c8a0'],[-0.04,0.09,z+0.04,0.03,0.03,0.012,'!#ffb030',0],[0.04,0.09,z+0.04,0.03,0.03,0.012,'!#ffb030',0],[0,0.0,-0.25,0.06,0.06,0.3,'#5a0e0a'],[0,-0.14,-0.38,0.05,0.05,0.28,'#6a120e'],[0,-0.28,-0.48,0.04,0.04,0.2,'#8a1a14']],
      19:[[0,-0.12,0.21,0.5*b,0.22,0.02,'#ece8dc'],[0,-0.02,0.22,0.5*b,0.03,0.012,'#e8c860',0],[0,0.36,z+0.03,0.06,0.06,0.012,'!#9ad8ff',0],[0.14,0.5,z+0.02,0.1,0.02,0.008,'#e8c860',0],[-0.14,0.5,z+0.02,0.1,0.02,0.008,'#e8c860',0],[0.14,0.22,z+0.02,0.1,0.02,0.008,'#e8c860',0],[-0.14,0.22,z+0.02,0.1,0.02,0.008,'#e8c860',0]],
      20:[[0,0.08,z+0.02,0.14,0.12,0.04,'#d8c8a0'],[-0.03,0.1,z+0.045,0.03,0.025,0.01,'#1a0a0a',0],[0.03,0.1,z+0.045,0.03,0.025,0.01,'#1a0a0a',0],[0.14,0.42,z+0.02,0.03,0.03,0.04,'#8a8a90'],[0.08,0.36,z+0.02,0.03,0.03,0.04,'#8a8a90'],[0.02,0.3,z+0.02,0.03,0.03,0.04,'#8a8a90'],[-0.04,0.24,z+0.02,0.03,0.03,0.04,'#8a8a90'],[-0.1,0.18,z+0.02,0.03,0.03,0.04,'#8a8a90']],
      21:[[0,-0.1,0.21,0.5*b,0.03,0.012,'!#bff4ff',0],[0.2,0.56,z,0.05,0.12,0.05,'#d8f8ff'],[-0.2,0.56,z,0.05,0.12,0.05,'#d8f8ff'],[0.12,0.6,z,0.04,0.1,0.04,'!#bff4ff'],[-0.12,0.6,z,0.04,0.1,0.04,'!#bff4ff']],
      22:[[0,0.36,z+0.03,0.14,0.14,0.012,'#100a18',0],[0,0.36,z+0.035,0.08,0.08,0.008,'!#c890ff',0],[0.32,0.7,0.12,0.05,0.09,0.05,'!#b070ff'],[-0.36,0.5,-0.1,0.05,0.09,0.05,'!#b070ff'],[0.34,0.2,-0.14,0.04,0.07,0.04,'!#b070ff'],[0,-0.6,-0.21,0.6*b,0.02,0.02,'!#b070ff']],
      23:[[0.12,0.75,-0.26,0.04,0.32,0.04,'!#9ae8ff'],[0.16,0.95,-0.26,0.12,0.04,0.04,'!#9ae8ff'],[0.22,1.05,-0.26,0.04,0.18,0.04,'!#9ae8ff'],[-0.12,0.75,-0.26,0.04,0.32,0.04,'!#9ae8ff'],[-0.16,0.95,-0.26,0.12,0.04,0.04,'!#9ae8ff'],[-0.22,1.05,-0.26,0.04,0.18,0.04,'!#9ae8ff'],[0,0.36,z+0.03,0.1,0.1,0.02,'!#e8fbff']],
      24:[[0,0.08,z+0.02,0.1,0.1,0.03,'#c87a3a'],[0.2,0.35,z+0.02,0.06,0.06,0.04,'#e86a8a'],[-0.18,0.45,z+0.02,0.05,0.05,0.04,'#f8e050'],[0.14,0.18,z+0.02,0.04,0.06,0.04,'#c84a3a'],[0.14,0.22,z+0.02,0.07,0.03,0.05,'#e8e0d0'],[0,0.3,-0.22,0.5*b,0.5,0.04,'#3e6a2a']]};
    if(Z&&TOR[Z])Pp(u.torso,TOR[Z]);
    const GLV={18:[[0,-0.3,0.12,0.05,0.04,0.06,'#d8c8a0'],[0.06,-0.32,0.12,0.04,0.04,0.06,'#d8c8a0'],[-0.06,-0.32,0.12,0.04,0.04,0.06,'#d8c8a0']],19:[[0,-0.17,0,0.25,0.05,0.26,'#e8c860']],20:[[0,-0.12,0.13,0.04,0.08,0.04,'#5a4a3a'],[0,-0.17,0,0.25,0.03,0.26,'!#ff5a1a']],21:[[0,-0.13,0.12,0.04,0.12,0.04,'!#bff4ff']],22:[[0,-0.17,0,0.25,0.03,0.26,'!#b070ff']],23:[[0,-0.15,0.12,0.03,0.1,0.03,'!#9ae8ff'],[0,-0.2,0,0.25,0.03,0.26,'#2a4a8a']],24:[[0,-0.12,0,0.25,0.05,0.26,'#4a8a32'],[0,-0.1,0.13,0.05,0.05,0.03,'#e86a8a']]};
    if(R&&GLV[R])for(const e of [u.le,u.re])Pp(e,GLV[R]);
    const LEG={18:[[0,-0.3,0.15,0.12,0.12,0.04,'#a8241a'],[0,-0.3,0.18,0.04,0.08,0.03,'#d8c8a0'],[0,-0.7,0.2,0.2,0.04,0.06,'#d8c8a0']],19:[[0,-0.3,0.15,0.16,0.12,0.03,'#ece8dc'],[0,-0.3,0.168,0.06,0.06,0.012,'#e8c860',0],[0.13,-0.55,-0.02,0.03,0.12,0.12,'#f8f6ee']],20:[[0,-0.3,0.16,0.08,0.1,0.06,'#3a2a24'],[0,-0.24,0.2,0.04,0.08,0.04,'#5a4a3a'],[0,-0.45,0.16,0.18,0.02,0.012,'!#ff5a1a',0]],21:[[0,-0.3,0.16,0.06,0.16,0.06,'!#bff4ff'],[0.1,-0.28,0.14,0.04,0.1,0.04,'#d8f8ff']],22:[[0,-0.45,0.16,0.18,0.02,0.012,'!#b070ff',0],[0,-0.3,0.16,0.14,0.1,0.03,'#2a1e3a']],23:[[0,-0.3,0.16,0.04,0.14,0.012,'!#9ae8ff',0],[0.13,-0.5,-0.04,0.03,0.12,0.14,'#2a4a8a']],24:[[0,-0.2,0.14,0.24,0.04,0.04,'#4a8a32'],[0,-0.42,0.14,0.24,0.04,0.04,'#4a8a32'],[0.08,-0.3,0.15,0.05,0.05,0.03,'#e86a8a'],[0,-0.7,0.2,0.24,0.04,0.08,'#4e7a2c']]};
    if(Bt&&LEG[Bt])for(const l of [u.ll,u.rl])Pp(l,LEG[Bt]);}
   if(eq.rekawice&&eq.rekawice.lk>=10){const k=eq.rekawice.lk,M=gMat(eq.rekawice);for(const e of [u.le,u.re]){if(k===16||k===17)add(e,[[0,-0.17,0,0.25,0.06,0.26,'#d9b23a']]);else if(k===15||k===11)add(e,[[0,-0.17,0,0.24,0.08,0.25,'#6a4a2a']]);else add(e,[[0,-0.16,0,0.24,0.07,0.25,darker(M,0.85)],[0,-0.31,0.11,0.12,0.02,0.04,darker(M,1.2)]])}}
   if(eq.buty&&eq.buty.lk>=10){const k=eq.buty.lk;for(const l of [u.ll,u.rl]){if(k===16)add(l,[[0,-0.46,0,0.27,0.12,0.29,'#d8a040']]);else if(k===12||k===10)add(l,[[0,-0.34,0.13,0.18,0.12,0.03,k===12?'#f2efe6':'#2a4a8a']]);else add(l,[[0,-0.44,0.005,0.268,0.04,0.288,'#d9b23a']])}}
   if(eq.helm&&eq.helm.lk&&eq.helm.lk<5){const k=eq.helm.lk,M=gMat(eq.helm),M2=darker(M,0.8);
     if(k===1)add(u.head,[[0,0.14,-0.08,0.58,0.18,0.44,'#8a9096'],[0.28,0.2,0.04,0.04,0.2,0.3,'#8a9096'],[-0.28,0.2,0.04,0.04,0.2,0.3,'#8a9096'],[0,0.46,0.305,0.5,0.03,0.012,'#5a3a22']]);
     if(k===2)add(u.head,[[0,0.27,0.3,0.06,0.26,0.035,M2],[0,0.47,0.3,0.32,0.03,0.012,darker(M,1.15),0],[0.2,0.41,0.3,0.025,0.025,0.012,'#d8dde2',0],[-0.2,0.41,0.3,0.025,0.025,0.012,'#d8dde2',0]]);
     if(k===3)add(u.head,[[0,0.42,0,0.63,0.52,0.61,M],[0,0.69,0,0.55,0.04,0.53,M2],[0,0.44,0.308,0.48,0.04,0.012,'#141414',0],[0,0.33,0.31,0.05,0.24,0.012,darker(M,1.15),0],[0,0.37,0.31,0.3,0.03,0.012,darker(M,1.15),0]]);
     if(k===4)add(u.head,[[0,0.63,0,0.4,0.08,0.4,M],[0,0.7,0,0.24,0.07,0.24,M],[0,0.77,0,0.09,0.09,0.09,darker(M,1.15)],[0,0.28,0.3,0.05,0.26,0.03,M2],[0,0.14,-0.08,0.58,0.2,0.46,'#9aa0a6']])}
   if(eq.zbroja&&eq.zbroja.lk&&eq.zbroja.lk<5){const k=eq.zbroja.lk,M=gMat(eq.zbroja),M2=darker(M,0.8),M3=darker(M,1.15);
     if(k===1)add(u.torso,[[0,0.22,0.188,0.36*bw,0.66,0.012,'#2f5f8f',0],[0,0.22,0.194,0.08,0.66,0.008,G,0],[0,0.38,0.197,0.15,0.15,0.008,G,0],[0,0.38,0.2,0.08,0.08,0.006,'#a8302a',0],[0,0.22,-0.188,0.36*bw,0.66,0.012,'#2f5f8f',0]]);
     if(k===2){const l=[];for(let r=0;r<4;r++)for(let q=-2;q<=2;q++)l.push([q*0.1*bw,0.14+r*0.12,0.19,0.03,0.03,0.012,RV,0]);add(u.torso,l)}
     if(k===3){const l=[];for(let r=0;r<6;r++)for(let q=-3;q<=3;q++){const x=q*0.075+(r%2)*0.037;if(Math.abs(x)<0.27*bw)l.push([x,0.12+r*0.08,0.19,0.066,0.056,0.012,r%2?M2:M3,0])}add(u.torso,l)}
     if(k===4)add(u.torso,[[0,0.62,0,0.66*bw,0.12,0.42,FUR],[0,0.68,0,0.5,0.06,0.36,FUR2],[0.3*bw,0.57,0.14,0.08,0.08,0.12,FUR2],[-0.3*bw,0.57,0.14,0.08,0.08,0.12,FUR2]])}
   if(eq.rekawice&&eq.rekawice.lk&&eq.rekawice.lk<5){const k=eq.rekawice.lk,M=gMat(eq.rekawice);for(const e of [u.le,u.re]){
     if(k===1)add(e,[[0,-0.34,0.11,0.12,0.025,0.05,RV],[0.05,-0.34,0.13,0.025,0.025,0.05,RV],[-0.05,-0.34,0.13,0.025,0.025,0.05,RV]]);if(k===2)add(e,[[0,-0.17,0,0.25,0.09,0.26,FUR]]);if(k===3)add(e,[[0,-0.15,0,0.27,0.11,0.28,darker(M,0.8)],[0,-0.1,0,0.29,0.03,0.3,darker(M,1.15)]]);if(k===4)add(e,[[0,-0.27,0.101,0.06,0.05,0.012,G,0],[0,-0.2,0.106,0.19,0.02,0.01,G,0]])}}
   if(eq.buty&&eq.buty.lk&&eq.buty.lk<5){const k=eq.buty.lk,M=eq.buty.mat?gMat(eq.buty):'#6a4428';for(const l of [u.ll,u.rl]){
     if(k===1)add(l,[[0,-0.43,0.005,0.3,0.09,0.32,FUR]]);if(k===2)add(l,[[0,-0.68,-0.16,0.04,0.04,0.08,'#c9a24a'],[0,-0.68,-0.21,0.06,0.06,0.02,G]]);if(k===3)add(l,[[0,-0.3,0.13,0.18,0.13,0.05,darker(M,1.15)],[0,-0.26,0.15,0.1,0.06,0.03,M]]);if(k===4)add(l,[[0,-0.5,0.172,0.2,0.03,0.012,G,0],[0.1,-0.5,0.1,0.012,0.04,0.04,G,0]])}}}
  for(const slot of ['helm','zbroja','rekawice','buty']){const it=eq[slot];if(!it||!it.sd)continue;const Q=mulb(it.sd*17+3),M=gMat(it),M2=darker(M,0.8),M3=darker(M,1.15),s1=Math.floor(Q()*5),s2=Math.floor(Q()*4),s3=Q()<0.5;
    if(slot==='helm'&&it.mat!=='plyt'){const H=u.head;if(s1===1)add(H,[[0,0.2,-0.28,0.56,0.18,0.06,M2]]);if(s1===2&&it.mat!=='kolcz')add(H,[[0,0.43,0,0.7,0.03,0.68,M]]);if(s1===3)add(H,[[0,0.65,0,0.05,0.05,0.46,M3]]);if(s1===4)add(H,[[0.3,0.3,0.1,0.04,0.24,0.22,M2],[-0.3,0.3,0.1,0.04,0.24,0.22,M2]])}
    if(slot==='zbroja'){for(const s of [u.la,u.ra]){if(s2===1)add(s,[[0,0.06,0,0.32,0.08,0.33,M3],[0,0.12,0,0.28,0.06,0.3,M2]]);if(s2===2)add(s,[[0,0.06,0,0.33,0.05,0.34,M3],[0.04,0.11,0,0.06,0.06,0.34,M2]]);if(s2===3)add(s,[[0,0.14,0.06,0.04,0.12,0.04,M3],[0,0.14,-0.06,0.04,0.12,0.04,M3]])}if(s3)add(u.torso,[[0,0.66,0,0.38,0.1,0.34,M2],[0,0.72,0,0.32,0.04,0.3,M3]])}
    if(slot==='rekawice')for(const e of [u.le,u.re]){if(s2===1)add(e,[[0,-0.13,0,0.27,0.08,0.28,M2]]);if(s2===2)add(e,[[0,-0.34,0.09,0.15,0.04,0.04,M3]]);if(s2===3)add(e,[[0,-0.06,0,0.22,0.12,0.23,M]])}
    if(slot==='buty')for(const l of [u.ll,u.rl]){if(s2===1)add(l,[[0,-0.68,0.22,0.15,0.08,0.1,M],[0,-0.69,0.28,0.08,0.06,0.06,M3]]);if(s2===2)add(l,[[0,-0.42,0.005,0.31,0.07,0.33,M2]]);if(s2===3)add(l,[[0,-0.3,0.13,0.18,0.13,0.05,M3]])}}
  for(const [slot,parts,fn] of [['helm',[u.head],()=>[[0,0.445,0,0.612,0.025,0.592,0]]],['zbroja',[u.torso],()=>[[0,0.585,0.18,0.42,0.025,0.012,0],[0,0.14,0.185,0.58*bw,0.025,0.012,0]]],['rekawice',[u.le,u.re],()=>[[0,-0.15,0,0.21,0.025,0.22,0]]],['buty',[u.ll,u.rl],()=>[[0,-0.43,0.005,0.27,0.025,0.29,0]]]]){const it=eq[slot];if(!it||!it.sd)continue;const T=TRIMC[Math.floor(it.sd/9)%TRIMC.length];for(const p of parts)add(p,fn().map(b=>[b[0],b[1],b[2],b[3],b[4],b[5],T,0]))}
  {const z=eq.zbroja;if(z){add(u.torso,[[0,0.105,0,0.6*bw,0.08,0.375,'#3a2414'],[0,0.105,0.19,0.1,0.075,0.02,'#c9a24a',0],[0.22*bw,0.02,0.17,0.1,0.14,0.05,'#5a3a22']]);
    const cc=CAPEOF(z);if(cc&&!u.cape&&!u.noCape){const cg=new THREE.Group();cg.position.set(0,0.58*(u.pr?u.pr.th:1),-0.19*(u.pr?u.pr.td:1));if(u.pr)cg.scale.set(u.pr.tw,(u.pr.th+u.pr.ll)/2,1);add(cg,[[0,-0.46,-0.02,0.62*bw,0.92,0.045,cc],[0,-0.92,-0.02,0.64*bw,0.05,0.05,darker(cc,0.65)],[0,0,-0.01,0.64*bw,0.09,0.09,darker(cc,0.75)]]);if(z.lk>=5&&z.lk<10)add(cg,[[0,-0.9,-0.04,0.6*bw,0.03,0.02,FTH[z.lk].g,0]],GLOWMAT);cg.userData.hb=[-0.445,0.62*bw+0.006,0.86,-0.0465,1];if(u.herb&&herbOf(u.herb).tu)add(cg,capeHerbBoxes(u.herb,cg.userData.hb));u.torso.add(cg);u.gear.push(cg);u.cape=cg;u.acape=cg}}}
  // biżuteria i latarnia: ten sam model co w ekwipunku, przeskalowany do postaci
  const IM=(par,it,size,x,y,z,rx,ry,rz)=>{const r=itemGeoFor(it);if(!r)return null;const geo=r.geo;geo.computeBoundingBox();const bb=geo.boundingBox,sz=Math.max(bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z)||1,k=size/sz;const m=new THREE.Mesh(geo,decoMat);m.scale.setScalar(k);m.position.set(-(bb.min.x+bb.max.x)/2*k,-(bb.min.y+bb.max.y)/2*k,-(bb.min.z+bb.max.z)/2*k);const o=new THREE.Group();o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.add(m);par.add(o);u.gear.push(o);return o};
  if(eq.amulet){add(u.torso,[[0,0.565,0.16,0.3,0.025,0.02,'#c9a24a',0]]);if(!IM(u.torso,eq.amulet,0.15,0,0.46,0.19,0,0,0))add(u.torso,[[0,0.47,0.17,0.1,0.12,0.03,'#d9b23a',0]])}
  if(eq.pierscien){if(!IM(u.re,eq.pierscien,0.07,-0.08,-0.29,0.06,0,Math.PI/2,0))add(u.re,[[-0.08,-0.29,0.06,0.03,0.05,0.05,'#d9b23a',0]])}
  if(eq.latarnia){const r=eq.latarnia.rar,lg=new THREE.Group();lg.position.set(-0.31*bw,0.04,0.06);lg.rotation.z=0.12;
    if(!IM(lg,eq.latarnia,0.36,0,-0.19,0,0,0,0))add(lg,[[0,-0.02,0,0.03,0.12,0.03,'#3a3a40',0],[0,-0.1,0,0.15,0.03,0.15,'#3a3a40',0],[0,-0.32,0,0.17,0.03,0.17,'#3a3a40',0]]);
    const glass=new THREE.Mesh(boxes([[0,-0.21,0,0.07,0.1,0.07,'#e8d8a8']]),new THREE.MeshBasicMaterial({vertexColors:true}));lg.add(glass);u.gear.push(glass);u.lampGlass=glass;u.torso.add(lg);u.gear.push(lg)}else u.lampGlass=null;
}
// latarnie: pula świateł utworzona od razu (stała liczba świateł = brak przebudowy shaderów)
const LAMPS=[0,1,2,3].map(()=>{const l=new THREE.PointLight(0xffc070,0,10,1);l.castShadow=false;return l});
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,220,150,1)');g.addColorStop(0.35,'rgba(255,180,90,.45)');g.addColorStop(1,'rgba(255,160,60,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const LGLOW=[0,1,2,3].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));s.scale.set(1.6,1.6,1);s.visible=false;scene.add(s);return s});
let lampOn=LS.get('lamp',false);
function lampTick(){
  const mine=INV.eq.latarnia;const u=meRef.userData;
  const on=!!mine&&lampOn,fl=1+Math.sin(performance.now()*0.013)*0.04+Math.sin(performance.now()*0.031)*0.03;LAMPS[0].intensity=on?(3.2+0.6*(mine?mine.rar:0))*fl:0;LGLOW[0].visible=on;if(on){LAMPS[0].distance=LAMPR[mine.rar]*1.25;LAMPS[0].position.set(player.p.x,player.p.y+1.6,player.p.z);const gp=new THREE.Vector3();(u.lampGlass||meRef).getWorldPosition(gp);LGLOW[0].position.copy(gp);LGLOW[0].scale.setScalar(1.4+0.25*mine.rar)}
  if(u.lampGlass)u.lampGlass.material.color.setHex(on?0xffffff:0x5a5040);
  let i=1;for(const r of remotes.values()){const b=r.buf[r.buf.length-1];if(i>3)break;const L=LAMPS[i];
    if(b&&b.lo>0&&r.g.visible){L.intensity=3.2+0.6*(b.lo-1);L.distance=(LAMPR[b.lo-1]||10)*1.25;L.position.set(r.g.position.x,r.g.position.y+1.6,r.g.position.z);LGLOW[i].visible=true;LGLOW[i].position.set(r.g.position.x,r.g.position.y+0.8,r.g.position.z)}else{L.intensity=0;LGLOW[i].visible=false}
    if(r.g.userData.lampGlass)r.g.userData.lampGlass.material.color.setHex(b&&b.lo>0?0xffffff:0x5a5040);i++}
  for(;i<4;i++){LAMPS[i].intensity=0;LGLOW[i].visible=false}
  glowLights();try{streetLights()}catch(_){}
  for(let k=0;k<4;k++){const L=LAMPS[k],U=SEAS_U.uLamp.value[k];if(L.intensity>0){U.set(L.position.x,L.position.y,L.position.z,L.distance);SEAS_U.uLampI.value[k]=L.intensity*0.32}else{U.w=0;SEAS_U.uLampI.value[k]=0}}
}
function toggleLamp(){if(!INV.eq.latarnia)return toast('Nie masz założonej latarni','#ff8a7a');lampOn=!lampOn;LS.set('lamp',lampOn);toast(lampOn?'Latarnia zapalona':'Latarnia zgaszona','#ffd27a')}
const isBow=()=>weaponKind(INV.eq.bron?INV.eq.bron.base:'')==='bow';
function rmbDown(){if(INV.eq.tarcza&&!S.shBack&&!isBow()&&!P2.dead&&!invOpen()&&!uiOpen()&&VH.mode===0){P3.block=true;return}if(isBow()){if(P3.e>0||P3.salvo||P2.dead||!player.ready||invOpen()||uiOpen()||VH.mode===2||VH.mode===6)return;P3.chg={t:0};P2.bowT=0;return}useAbility('e')}
function rmbUp(){if(P3.block){P3.block=false;return}if(!P3.chg)return;const k=Math.min(1,P3.chg.t/1.1);P3.chg=null;P3.salvoK=k;useAbility('e')}
function dash(){
  if(P2.dead||P3.dash>0||!player.ready||VH.mode===1||VH.mode===2||P2.roll>0)return;if(VH.mode===3)VH.mode=0;if(VH.mode===5||VH.mode===6)dismountOwn(1);
  const fy=facing(),fx=Math.sin(fy),fz=Math.cos(fy);player.ry=fy;player.v.x=fx*17;player.v.z=fz*17;player.v.y=Math.max(player.v.y,6.5);player.ground=false;P3.leap=0.42;P3.dash=2.2;P2.iframe=Math.max(P2.iframe,0.18);
}
function roll(){
  if(P2.rollCd>0&&!P2.dead&&player.ready&&!VH.mode){if(!P2._rcT||performance.now()-P2._rcT>900){P2._rcT=performance.now();toast('Unik gotowy za '+P2.rollCd.toFixed(1)+' s','#cfe8ff')}return}
  if(P2.dead||P2.rollCd>0||!player.ready||VH.mode)return;
  let mx=0,mz=0;const f=[(keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0),(keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0)];
  if(f[0]||f[1]){const l=Math.hypot(f[0],f[1]);mx=(-Math.sin(yaw)*f[1]+Math.cos(yaw)*f[0])/l;mz=(-Math.cos(yaw)*f[1]-Math.sin(yaw)*f[0])/l}else{mx=Math.sin(player.ry);mz=Math.cos(player.ry)}
  P2.roll=0.42;P2.rollCd=2.6;P2.rollDir=[mx,mz];player.ry=Math.atan2(mx,mz);try{PFX.emit(player.p.x,player.p.y+0.1,player.p.z,10,['#bfae90','#a8987c','#d8ccb4'],{sp:2.2,up:0.8,life:0.45,size:0.13,g:3})}catch(_){}sfx&&sfx('swing',0.6);
}
function drinkPotion(){if(P2.dead||INV.pot<=0||P2.hp>=ST.hp)return;INV.pot--;const h=ST.hp*0.45;P2.hp=Math.min(ST.hp,P2.hp+h);fxNum(player.p.x,player.p.y+2,player.p.z,'+'+Math.round(h),'#7dff8a');saveInv();updHud()}
function combatTick(dt){
  {const r=P2.hp/ST.hp;ST=stats();if(P2.hp>ST.hp)P2.hp=ST.hp}classTick(dt);
  P2.atkCd-=dt;P2.atkT-=dt;P2.rollCd-=dt;P2.iframe-=dt;if(LUCK.t>0){LUCK.t-=dt;if(Math.random()<dt*6)try{PFX.emit(player.p.x+(Math.random()-0.5)*0.8,player.p.y+1+Math.random()*0.8,player.p.z+(Math.random()-0.5)*0.8,1,['#ffffff','#f0f0f0'],{sp:0.4,up:0.8,life:0.7,size:0.06,g:0.5})}catch(_){}}if(LUCK.cd>0)LUCK.cd-=dt;
  if(P2.roll>0){P2.roll-=dt;player.v.x=P2.rollDir[0]*13;player.v.z=P2.rollDir[1]*13}
  if(P2.mouse&&!uiOpen())attack();
  if(P2.bowT>0){P2.bowT-=dt;if(!P2.bowShot&&1-P2.bowT/P2.bowD>=0.9){P2.bowShot=true;sfx('bow');const rm=INV.eq.bron&&INV.eq.bron.rngM||1;const en=INV.eq.bron&&INV.eq.bron.ench;if(P2.sv)shootFromMe('arrow',P2.sv.dmg*rnd(0.9,1.1),0,{sv:P2.sv,sm:P2.sv.sm*rm,ench:en});else shootFromMe('arrow',ST.dmg*rnd(0.9,1.1),0,{sm:rm,ench:en})}}
  if(P2.castT>0){P2.castT-=dt;if(!P2.castShot&&1-P2.castT/P2.castD>=0.45){P2.castShot=true;try{const fy=player.ry;PFX.emit(player.p.x+Math.sin(fy)*0.9,player.p.y+1.45,player.p.z+Math.cos(fy)*0.9,12,['#9fd8ff','#ffffff','#c890ff'],{sp:3.2,life:0.4,size:0.08,up:0.6})}catch(_){}const xb=INV.eq.bron&&INV.eq.bron.base==='kusza';shootFromMe(xb?'arrow':'bolt',ST.dmg*rnd(0.9,1.1),0,{sm:xb?1.15:1,ench:INV.eq.bron&&INV.eq.bron.ench});sfx(xb?'bow':'magic')}}
  if(P2.atkT>0&&P2.atkD&&P2.bowT<=0&&P2.castT<=0){const k=1-P2.atkT/P2.atkD,kind=weaponKind(INV.eq.bron?INV.eq.bron.base:'');
    const ki=(typeof atkImpact==='function')?atkImpact(meRef.userData,kind,P2.combo):0.42;/* v165: obrażenia w chwili uderzenia ostrza */
    if(!P2.slashDone&&k>=ki-0.1){P2.slashDone=true;if(kind==='melee')slashFx(meRef,P2.combo,RAR[INV.eq.bron.rar].c)}
    if(!P2.hitDone&&k>=ki){P2.hitDone=true;meleeHits()}}
  if(P2.dead>0){P2.dead-=dt;$('deadt').textContent=Math.ceil(Math.max(0,P2.dead));if(P2.dead<=0)respawn()}
  else if(nowS()-P2.lastHurt>4)P2.hp=Math.min(ST.hp,P2.hp+(ST.hp*0.01*pk('odnowa')+ST.regen)*dt);
  else P2.hp=Math.min(ST.hp,P2.hp+ST.regen*dt);
  const ho=$('hurt');ho.style.opacity=Math.max(0,parseFloat(ho.style.opacity||0)-dt*1.5);hurtDirTick(dt);
}
function animMe(dt){
  const u=meRef.userData;const dressing=custOn||(SPC&&SPC.func==='garderoba');{const w=dressing?['',0]:myWeapon();setWeapon(meRef,w[0],w[1],w[2],w[3],w[4])}meRef.userData.herb=S.herb;applyGear(meRef,dressing?{}:(S.shBack&&INV.eq.tarcza?Object.assign({},INV.eq,{tarcza:Object.assign({},INV.eq.tarcza,{bk:1})}):INV.eq));lampTick();
  if(P2.dead>0){meRef.rotation.x=0;meRef.rotation.z=Math.min(Math.PI/2,meRef.rotation.z+dt*5);return}
  meRef.rotation.z=0;
  // unik: nisko pochylony doskok w bok/przód z przyklękiem, ręce osłaniają, kurz spod stóp (zamiast salta)
  meRef.rotation.order='YXZ';
  if(P2.roll>0){const k=1-P2.roll/0.42,s=Math.sin(Math.min(1,k*1.15)*Math.PI);meRef.rotation.x=0.5*s;meRef.position.y-=0.32*s;
    u.torso.rotation.x=0.25*s;u.torso.rotation.z=Math.sin(k*Math.PI*2)*0.08;u.la.rotation.set(-0.9*s,0,-0.35*s);u.ra.rotation.set(-0.7*s,0,0.4*s);if(u.le)u.le.rotation.x=-1.3*s;if(u.re)u.re.rotation.x=-1.1*s;
    u.ll.rotation.x=-1.1*s;u.rl.rotation.x=0.75*s;if(Math.random()<0.4)try{PFX.emit(player.p.x,player.p.y+0.05,player.p.z,1,['#bfae90','#d8ccb4'],{sp:0.8,up:0.5,life:0.4,size:0.1,g:2})}catch(_){}}else if(!player.swim)meRef.rotation.x=0;
  const kind=weaponKind(INV.eq.bron?INV.eq.bron.base:'');
  if(P2.bowT>0){animCombat(meRef,'bow',0,1-P2.bowT/P2.bowD);bowVarPost(meRef.userData)}
  else if(P3.chg)animCombat(meRef,'bow',0,Math.min(0.86,0.12+P3.chg.t/1.1*0.74));
  else if(P2.castT>0)animCombat(meRef,'staff',0,1-P2.castT/P2.castD);
  else if(P2.atkT>0&&kind==='bow')animCombat(meRef,'bow',0,0.93);
  else if(P2.atkT>0&&kind!=='staff')animCombat(meRef,kind,P2.combo,1-P2.atkT/(P2.atkD||0.3));
  else bowDraw(meRef,0,false);
  if(P2.climbing>0&&!(P2.atkT>0)){const t=performance.now()/180;u.la.rotation.set(-2.7+Math.sin(t)*0.35,0,-0.15);u.ra.rotation.set(-2.7-Math.sin(t)*0.35,0,0.15);u.ll.rotation.x=-0.6-Math.sin(t)*0.4;u.rl.rotation.x=-0.6+Math.sin(t)*0.4;u.le.rotation.x=-0.3;u.re.rotation.x=-0.3;u.torso.rotation.set(-0.1,0,0)}
  if(P3.charge>0){u.ra.rotation.set(-1.4,0,0.2);u.la.rotation.set(-1.4,0,-0.2);u.torso.rotation.x=0.3}
  if(u.hitT>0){u.hitT-=dt;const k=Math.sin(Math.max(0,u.hitT)/0.25*Math.PI);u.torso.rotation.x-=0.35*k;u.head.rotation.x-=0.25*k;u.la.rotation.z-=0.3*k;u.ra.rotation.z+=0.3*k}
}

// ---------- łup na ziemi ----------
const drops=[];
function spawnDrop(L){
  if(L.xp){gainXp(L.xp);L.xp=0}
  if(L.et){questKill(L);L.et=0}
  if(L.boss){toast('Pokonano: '+L.boss+'!','#ffd34d');L.boss=0}
  const best=L.items.reduce((m,i)=>Math.max(m,i.rar),-1);
  const col=best>=0?RAR[best].c:'#ffd34d';
  const g=new THREE.Group();const fb=L.food&&FOODS[L.food]?itemBoxes({base:'food',var:L.food,rar:0}).map(b=>[b[0]*1.6,b[1]*1.6,b[2]*1.6,b[3]*1.6,b[4]*1.6,b[5]*1.6,b[6]]):null;const POTB=[[0,0.2,0,0.34,0.3,0.34,'#b8202e'],[0,0.2,0,0.36,0.2,0.24,'#c8303a'],[0,0.2,0,0.24,0.2,0.36,'#c8303a'],[0,0.33,0,0.3,0.06,0.3,'#e8d8e0'],[0,0.42,0,0.13,0.14,0.13,'#d8e8f0'],[0,0.52,0,0.11,0.07,0.11,'#8a5a3a'],[0.1,0.26,0.17,0.06,0.1,0.02,'#ffffff'],[0,0.04,0,0.3,0.03,0.3,'#8a1a22']];
  const pb=L.pot?POTB:null;/* v141: jedzenie i mikstura zawsze widoczne obok złota i przedmiotów */// mikstura: szklana fiolka z czerwonym eliksirem
  // każdy przedmiot leży na ziemi w tym samym modelu, co w ekwipunku (mikstura, jedzenie i złoto też mają własne modele)
  const MODS=[];for(const it of L.items.slice(0,5)){const r=itemGeoFor(it);if(r)MODS.push(r)}
  if(fb)MODS.push({geo:boxes(fb)});if(pb)MODS.push({geo:boxes(POTB)});
  if(L.gold){const GC=[];for(let k=0;k<Math.min(9,2+Math.ceil(Math.log2(1+L.gold)));k++){const a=k*2.4,r=k?0.12+0.05*(k%3):0;GC.push([Math.cos(a)*r,0.03+Math.floor(k/4)*0.05,Math.sin(a)*r,0.2,0.04,0.2,k%2?'#ffd34d':'#e8b830'],[Math.cos(a)*r,0.055+Math.floor(k/4)*0.05,Math.sin(a)*r,0.12,0.01,0.12,'#fff0a0'])}MODS.push({geo:boxes(GC),gold:1})}
  const hold=new THREE.Group();hold.position.y=0.75;
  if(!MODS.length)MODS.push({geo:boxes([[0,0.3,0,0.55,0.4,0.4,'#7a4b22'],[0,0.55,0,0.6,0.14,0.45,'#8f5a2a'],[0,0.5,0.23,0.12,0.14,0.04,col]])});
  MODS.forEach((M,k)=>{const ig=M.geo;const im=new THREE.Mesh(ig,decoMat);ig.computeBoundingBox();const bb=ig.boundingBox,sz=Math.max(bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z)||1,kk=Math.min(2.2,(MODS.length>1?0.65:0.9)/sz);const piv=new THREE.Group();im.scale.setScalar(kk);im.position.set(-(bb.min.x+bb.max.x)/2*kk,-(bb.min.y+bb.max.y)/2*kk,-(bb.min.z+bb.max.z)/2*kk);
    if(M.weap){piv.rotation.set(0,Math.PI/2,0);const o=new THREE.Group();o.rotation.set(0.25,0,-0.78);o.add(piv);im.castShadow=true;piv.add(im);const w=new THREE.Group();w.add(o);place(w,k)}else{piv.rotation.set(0.35,-0.6,0);piv.add(im);im.castShadow=true;place(piv,k)}});
  function place(o,k){const n=MODS.length;if(n>1){const a=k/n*Math.PI*2;o.position.set(Math.cos(a)*0.42,0,Math.sin(a)*0.42)}hold.add(o)}
  g.add(hold);
  {const rc=best>=0?col:'#ffd34d',ring=new THREE.Mesh(new THREE.RingGeometry(0.45,0.62,24),new THREE.MeshBasicMaterial({color:rc,transparent:true,opacity:0.7,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));ring.rotation.x=-Math.PI/2;ring.position.y=0.06;g.add(ring);
   const gs=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:new THREE.Color(rc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0.8}));gs.scale.set(1.6+Math.max(0,best)*0.3,1.6+Math.max(0,best)*0.3,1);gs.position.y=0.75;g.add(gs);
   const lbl=L.items.length===1?L.items[0].name:L.items.length>1?L.items.length+' przedmioty':L.gold?L.gold+' zł':L.pot?'Mikstura':L.food?foodName(L.food):'';if(lbl){const t=nameTag(lbl,rc);t.position.y=1.75;t.visible=false;t.userData.dropLbl=1;g.add(t);g.userData.lbl=t}}
  const beam=new THREE.Mesh(new THREE.BoxGeometry(0.08,4,0.08),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.35+0.08*Math.max(0,best),depthWrite:false,blending:THREE.AdditiveBlending}));beam.position.y=2.2;if(best>=0)g.add(beam);
  g.position.set(L.p[0]+rnd(-0.6,0.6),L.p[1],L.p[2]+rnd(-0.6,0.6));scene.add(g);drops.push({g,L,t:0});
}
let nearLoot=null,pickLoot=false;
function dropsTick(dt){
  const wasPick=pickLoot;nearLoot=null;
  for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.t+=dt;d.g.rotation.y+=dt*1.5;d.g.children[0].position.y=(d.g.children[0].children.length?0.75:0)+Math.sin(d.t*3)*0.1;if(d.g.userData.lbl)d.g.userData.lbl.visible=Math.hypot(d.g.position.x-player.p.x,d.g.position.z-player.p.z)<14;
    {let h=colAt(d.g.position.x,d.g.position.z,d.g.position.y+1.5);/* v162: łup na dachu/murze/moście leży na nim, a nie spada pod dach (nie dało się go podnieść) */try{const vt=voxProbe(d.g.position.x,d.g.position.z,d.g.position.y+0.4,0,1).top;if(vt!==null&&(h===null||vt>h))h=vt}catch(_){}if(h!==null)d.g.position.y=h}
    if(d.L.dropped&&!d.L.away){if(Math.hypot(d.g.position.x-player.p.x,d.g.position.z-player.p.z)>2.8)d.L.away=1;continue}
    {let dd=Math.hypot(d.g.position.x-player.p.x,d.g.position.z-player.p.z);const onlyG=(d.L.gold||d.L.pot)&&!(d.L.items.length||d.L.food||d.L.gid);if(onlyG&&!P2.dead&&dd<5.5&&dd>0.3&&Math.abs(d.g.position.y-player.p.y)<3){const k=Math.min(1,dt*(4+(5.5-dd)*2.2))/dd;d.g.position.x+=(player.p.x-d.g.position.x)*k*dd*0.9;d.g.position.z+=(player.p.z-d.g.position.z)*k*dd*0.9;dd=Math.hypot(d.g.position.x-player.p.x,d.g.position.z-player.p.z)}// złoto przyciągane do gracza
    // mikstury podnoszą się same, tak jak złoto
    if(d.L.pot&&!d.L.gid&&!P2.dead&&dd<(onlyG?2.6:4.2)&&Math.abs(d.g.position.y-player.p.y)<3.2){INV.pot+=d.L.pot;toast('+'+d.L.pot+' mikstura leczenia','#7dff8a');d.L.pot=0;sfx('coin');saveInv();updHud();if(!(d.L.items.length||d.L.gold||d.L.food)){scene.remove(d.g);try{freeObj(d.g)}catch(_){}drops.splice(i,1);continue}}
    if(d.L.gold&&!P2.dead&&dd<(onlyG?2.6:4.2)&&Math.abs(d.g.position.y-player.p.y)<3.2){if(LUCK.t>0)d.L.gold=Math.round(d.L.gold*1.25);INV.gold+=d.L.gold;toast("+"+d.L.gold+" złota","#ffd34d");d.L.gold=0;sfx('coin');saveInv();updHud();if(!(d.L.items.length||d.L.pot||d.L.food)){scene.remove(d.g);try{freeObj(d.g)}catch(_){}drops.splice(i,1);continue}}
      if(!d.L.gid&&!(d.L.items.length||d.L.food||d.L.pot||d.L.gold)){if(d.L.xp){gainXp(d.L.xp);d.L.xp=0}scene.remove(d.g);try{freeObj(d.g)}catch(_){}drops.splice(i,1);continue}// pusty łup (np. samo złoto już zebrane) znika od razu
      if(onlyG||P2.dead||dd>2.2||Math.abs(d.g.position.y-player.p.y)>2.5)continue;if(!nearLoot||dd<nearLoot.dd)nearLoot={d,dd};if(!(pickLoot&&nearLoot.d===d))continue}
    if(d.L.gid){const L=d.L;if(INV.bag.length>=bagN()){if(!d.full){toast('Plecak pełny','#ff8a7a');d.full=1}continue}
      if(isAuth()){if(NET.role==='off'||GD.has(L.gid)){GD.delete(L.gid);scene.remove(d.g);try{freeObj(d.g)}catch(_){}drops.splice(i,1);grantDrop(d);if(NET.role!=='off')sendFx({k:'gpick',gid:L.gid,to:NET.id})}continue}
      if(!L.req||performance.now()-L.req>1500){L.req=performance.now();sendFx({k:'gpickreq',gid:L.gid,to:NET.id})}continue}
    const L=d.L;if(L.gold){INV.gold+=L.gold;toast('+'+L.gold+' złota','#ffd34d');L.gold=0;sfx('coin')}
    if(L.pot){INV.pot+=L.pot;toast('Mikstura leczenia','#7dff8a');L.pot=0}
    if(L.food){INV.food[L.food]=(INV.food[L.food]||0)+1;toast(foodName(L.food)+' (dla: '+foodFor(L.food)+')','#d9a27c');L.food=0}
    while(L.items.length&&INV.bag.length<bagN()){const it=L.items.shift();INV.bag.push(it);toast(it.name,RAR[it.rar].c)}
    if(L.items.length){if(!d.full){toast('Plecak pełny','#ff8a7a');d.full=1}continue}
    scene.remove(d.g);try{freeObj(d.g)}catch(_){}drops.splice(i,1);saveInv();updHud();if(invOpen())renderInv();pickLoot=false;nearLoot=null;
  }
  if(wasPick)pickLoot=false;
  if(nearLoot&&!dlg){const L=nearLoot.d.L,pr=$('prompt'),nm=L.items.length?L.items[0].name+(L.items.length>1?' (+'+(L.items.length-1)+')':''):L.food?foodName(L.food):L.pot?'Mikstura leczenia':'łup';pr.hidden=false;pr.innerHTML='<kbd>F</kbd> Zbierz: <b></b>';pr.querySelector('b').textContent=nm;if(L.items.length)pr.querySelector('b').style.color=RAR[L.items[0].rar].c}
}

function myWeapon(){const w=INV.eq.bron;return w?[w.base,w.rar,w.var||'',w.lk||0,w.sd||0]:['',0,'',0,0]}

// ---------- efekty: liczby obrażeń, paski HP ----------
const fx=$('fx');const fxs=[];const _p=new THREE.Vector3();
function fxNum(x,y,z,text,col){if(!SET_G.nums&&/^[✦\-+]?\d/.test(text))return;const el=document.createElement('div');el.className='num';el.textContent=text;el.style.color=col;fx.appendChild(el);fxs.push({el,x:x+rnd(-0.3,0.3),y,z:z+rnd(-0.3,0.3),t:0})}
const bars=new Map();
function barFor(key,cls){let b=bars.get(key);if(!b){b=document.createElement('div');b.className='ebar '+(cls||'');b.innerHTML='<span></span><i><b></b><em></em></i>';fx.appendChild(b);bars.set(key,b)}b.used=1;return b}
function project(x,y,z){_p.set(x,y,z).project(camera);if(_p.z>1)return null;return[(_p.x+1)/2*innerWidth,(1-_p.y)/2*innerHeight]}
function fxTick(dt){
  for(let i=fxs.length-1;i>=0;i--){const f=fxs[i];f.t+=dt;f.y+=dt*1.2;const s=project(f.x,f.y,f.z);if(!s||f.t>1){if(f.t>1){f.el.remove();fxs.splice(i,1);continue}f.el.style.display='none';continue}
    f.el.style.display='';f.el.style.transform=`translate(${s[0]}px,${s[1]}px) translate(-50%,-50%) scale(${1+Math.max(0,0.3-f.t)})`;f.el.style.opacity=1-Math.max(0,f.t-0.6)/0.4}
  for(const b of bars.values())b.used=0;
  for(const e of enemies.values()){if(e.st===2)continue;const d=Math.hypot(e.p.x-player.p.x,e.p.z-player.p.z),R=e.hp<e.max-0.5?22:e.pas?9:15;if(d>R)continue;
    const s=project(e.p.x,e.p.y+(EDEF[e.t].bh||(e.t==='golem'||e.t==='yeti'||e.t==='kolos'?2.9:1.9))*eSc(e),e.p.z);if(!s)continue;
    const b=barFor('e'+e.id,(EDEF[e.t].ally?'ally':e.pas?'pas':e.elite?'elite':'')+(e.rar?' er'+e.rar:''));const rn=e.rar?'★'.repeat(e.rar)+' '+ERAR[e.rar].n+' ':'';b.firstChild.textContent=rn+(e.pas?EDEF[e.t].n:(e.qn?e.qn:(e.elite?'Elitarny ':'')+EDEF[e.t].n)+' · poz. '+e.lvl);b.querySelector('b').style.width=(e.hp/e.max*100)+'%';{const em=b.querySelector('em');if(em){const tx=Math.max(0,Math.ceil(e.hp))+' / '+Math.ceil(e.max);if(em.textContent!==tx)em.textContent=tx}}b.style.opacity=Math.min(1,(R-d)/(R*0.25));b.style.transform=`translate(${s[0]}px,${s[1]}px) translate(-50%,-100%)`}
  for(const [id,r] of remotes){const lb=r.buf[r.buf.length-1];if(!lb||lb.h==null||!r.g.visible||Math.hypot(r.g.position.x-player.p.x,r.g.position.z-player.p.z)>30)continue;const s=project(r.g.position.x,r.g.position.y+2.15,r.g.position.z);if(!s)continue;
    const b=barFor('p'+id,'pl');b.firstChild.textContent='';b.querySelector('b').style.width=(lb.h*100)+'%';b.style.transform=`translate(${s[0]}px,${s[1]}px) translate(-50%,0)`}
  {const cl=[];if(PET&&PET.m.visible&&PET.max&&VH.mode!==3)cl.push(['cpet',PET,1.9*(EDEF[PET.t].sc||1)]);for(const f of FOL)if(f.m.visible&&f.max)cl.push(['c'+f.d.id,f,2.35]);for(const [k,o,hy] of cl){if(o.hp>=o.max-0.5&&nowS()-(o.hurtT||0)>4)continue;const s=project(o.p.x,o.p.y+hy,o.p.z);if(!s)continue;const b=barFor(k,'pl comp');b.firstChild.textContent='';b.querySelector('b').style.width=(Math.max(0,o.hp)/o.max*100)+'%';b.style.transform=`translate(${s[0]}px,${s[1]}px) translate(-50%,0)`}}
  npcMarks();tagsTick();
  for(const [k,b] of bars)if(!b.used){b.remove();bars.delete(k)}
}

// ---------- HUD, powiadomienia, ekwipunek ----------
function toast(t,c){const d=document.createElement('div');d.textContent=t;d.style.color=c||'#fff';$('toasts').appendChild(d);setTimeout(()=>d.remove(),3200);while($('toasts').children.length>5)$('toasts').firstChild.remove()}
function updHud(){updHud3();if(INV.pot!==renderHot.p){renderHot.p=INV.pot;renderHot()}{const pc=P2.hp/ST.hp*100;$('hpb').style.width=pc+'%';const hl=$('hpl');if(hl){const cur=parseFloat(hl.style.width)||100;hl.style.width=(pc>cur?pc:Math.max(pc,cur-0.6))+'%'}}$('hpt').textContent=Math.ceil(P2.hp)+' / '+Math.round(ST.hp);$('pot').textContent=INV.pot;$('gold').textContent=INV.gold}
const invOpen=()=>!$('inv').hidden||!$('petsui').hidden;
let selItem=null;
// ---------- ikony przedmiotów: model 3D renderowany do obrazka (cache) ----------
const ICONS={};const MET=['#8a8f94','#9aa0a6','#a8b4c4','#9a8cc0','#d9b23a','#8a2a3a','#2e7a74','#f0e6c8'];
// zbroja, hełm, rękawice i buty: ikona i model na ziemi powstają z tych samych brył, które postać nosi na sobie
const WORNG=new Map();function wornGeo(it){const key=[it.base,it.rar||0,it.mat||'',it.var||'',it.lk||0,it.sd||0].join('|');if(WORNG.has(key))return WORNG.get(key).clone();
  const ch=makeChar({});const u=ch.userData;applyGear(ch,{[it.base]:it});const list=[];for(const m of u.gear)m.traverse(q=>{if(q.isMesh&&q.visible&&q.geometry&&q.geometry.attributes.color)list.push(q)});
  let src=list;if(it.base==='rekawice')src=list.filter(q=>{let p=q;while(p&&p!==u.re&&p!==u.le)p=p.parent;return p===u.re});if(it.base==='buty')src=list.filter(q=>{let p=q;while(p&&p!==u.rl&&p!==u.ll)p=p.parent;return p===u.rl});
  if(!src.length)return null;
  if(it.base==='zbroja'){/* przeszywanica pod płytami: tułów i ramiona manekina w jednolitym kolorze, żeby zbroja nie była ażurowa */const gs=new Set(src);const fill=[];for(const par of [u.torso,u.la,u.ra])for(const q of par.children.slice())if(q.isMesh&&!gs.has(q)&&!u.gear.includes(q)&&q.geometry&&q.geometry.attributes.color){const m=new THREE.Mesh(q.geometry.clone(),q.material);const ca=m.geometry.attributes.color.array;for(let i=0;i+2<ca.length;i+=3){const l=0.85+0.15*((ca[i]+ca[i+1]+ca[i+2])/3);ca[i]=0.29*l;ca[i+1]=0.24*l;ca[i+2]=0.2*l}par.add(m);fill.push(m)}src=src.concat(fill)}
  ch.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(u.mir.matrixWorld).invert();const g=mergeMeshes(src,inv);WORNG.set(key,g);return g.clone()}
const WORN_SLOTS={helm:1,zbroja:1,rekawice:1,buty:1};
function itemGeoFor(it){try{if(WORN_SLOTS[it.base]){const w=wornGeo(it);if(w)return{geo:w}}const b=itemBoxes(it);if(b)return{geo:boxes(b)};if(it.base==='luk'){const bg=bowGroup(it.rar||0,it.var,it.lk,it.sd);return{geo:bg.children[0].geometry,weap:true}}if(WEAP[it.base])return{geo:weaponGeo(it.base,it.rar||0,it.var,it.lk,true,it.sd),weap:true}}catch(e){}return null}
function itemIcon(it){if(!it)return '';const key=it.base+'|'+(it.rar||0)+'|'+(it.mat||'')+'|'+(it.var||'')+'|'+(it.lk||0)+'|'+(it.sd||0);if(ICONS[key]!==undefined)return ICONS[key];
  let geo=null,weap=false;try{const r0=WORN_SLOTS[it.base]?itemGeoFor(it):null;if(r0)geo=r0.geo;else{const b=itemBoxes(it);if(b)geo=boxes(b);else if(it.base==='luk'){const bg=bowGroup(it.rar||0,it.var,it.lk,it.sd);geo=bg.children[0].geometry;weap=true}else if(WEAP[it.base]){geo=weaponGeo(it.base,it.rar||0,it.var,it.lk,true,it.sd);weap=true}}}catch(e){}
  const res=geo?renderIcon(geo,weap):'';if(res||!geo)ICONS[key]=res;return res}
function renderIcon(geo,weap){
  try{const S2=96;if(!portrRT)portrRT=new THREE.WebGLRenderTarget(128,128);
    const piv=new THREE.Group(),mesh=new THREE.Mesh(geo,decoMat);piv.add(mesh);geo.computeBoundingBox();const bb=geo.boundingBox,cx=(bb.min.x+bb.max.x)/2,cy=(bb.min.y+bb.max.y)/2,cz=(bb.min.z+bb.max.z)/2;
    mesh.position.set(-cx,-cy,-cz);const sz=Math.max(bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z);
    if(weap){piv.rotation.set(0,Math.PI/2,0);const o=new THREE.Group();o.add(piv);o.rotation.set(0.25,0,-0.78);portrScene.add(o);piv.userData.o=o}else{piv.rotation.set(0.35,-0.6,0);portrScene.add(piv)}
    portrCam.position.set(0,0,sz*2.1+0.3);portrCam.lookAt(0,0,0);const bg=portrScene.background;portrScene.background=null;
    renderer.setRenderTarget(portrRT);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(portrScene,portrCam);const px=new Uint8Array(128*128*4);renderer.readRenderTargetPixels(portrRT,0,0,128,128,px);renderer.setRenderTarget(null);renderer.setClearColor(0x000000,1);
    portrScene.remove(piv.userData.o||piv);portrScene.background=bg;
    const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),id=x.createImageData(128,128);for(let y=0;y<128;y++)id.data.set(px.subarray((127-y)*512,(128-y)*512),y*512);x.putImageData(id,0,0);
    const o2=document.createElement('canvas');o2.width=o2.height=S2;const y2=o2.getContext('2d');y2.shadowColor='rgba(0,0,0,.7)';y2.shadowBlur=4;y2.shadowOffsetY=2;y2.drawImage(c,0,0,S2,S2);return o2.toDataURL();
  }catch(e){return ''}}
// ---------- pasek szybkiego dostępu (1–8) ----------
function findItem(id){for(const k in INV.eq)if(INV.eq[k]&&INV.eq[k].id===id)return {it:INV.eq[k],eq:k};const i=INV.bag.findIndex(b=>b&&b.id===id);return i>=0?{it:INV.bag[i],bag:i}:null}
// v124: szybka zamiana broni do walki wręcz ↔ dystansowej (klawisz Z): bierze ostatnio używaną (albo najlepszą) broń drugiego rodzaju z plecaka
// v124: znacznik sojusznika na ekranie — nad głową (z dystansem), a gdy jest poza kadrem: strzałka przy krawędzi ekranu
const ALLYM=new Map(),_avm=new THREE.Vector3();
TICKS.push(()=>{const box=$('allyhud');if(!box)return;const seen=new Set();for(const [id,r] of remotes){if(!r.g)continue;seen.add(id);let el=ALLYM.get(id);if(!el){el=document.createElement('div');el.className='allym';el.innerHTML='<span></span><small></small><i></i>';box.appendChild(el);ALLYM.set(id,el)}
  const p=r.g.position,d=Math.hypot(p.x-player.p.x,p.z-player.p.z,p.y-player.p.y);_avm.set(p.x,p.y+2.4,p.z).project(camera);const W=innerWidth,H=innerHeight;let x=(_avm.x+1)/2*W,y=(1-_avm.y)/2*H;const behind=_avm.z>1,off=behind||x<20||x>W-20||y<40||y>H-20;
  el.style.setProperty('--ac',r.color||'#fff');el.querySelector('i').style.background=off?'none':(r.color||'#fff');el.querySelector('span').textContent=r.name||'Sojusznik';el.querySelector('small').textContent=Math.round(d)+' m';
  if(off){let dx=x-W/2,dy=y-H/2;if(behind){dx=-dx;dy=-dy;if(Math.abs(dy)<1)dy=1}const k=Math.max(Math.abs(dx)/(W/2-40),Math.abs(dy)/(H/2-60),1e-6);x=W/2+dx/k;y=H/2+dy/k;el.classList.add('edge');el.style.setProperty('--r',(Math.atan2(dy,dx)*180/Math.PI+90)+'deg')}else el.classList.remove('edge');
  el.style.left=x+'px';el.style.top=y+'px';el.style.display=(d<4&&!off)||SPC?'none':''}
  for(const [id,el] of ALLYM)if(!seen.has(id)){el.remove();ALLYM.delete(id)}});
// v124: oddech pod wodą — pasek bąbelków; po wyczerpaniu powietrza ubywa życia
TICKS.push(dt=>{if(!player.ready||P2.dead)return;const wl=wlAt(player.p.x,player.p.z),under=!SPC&&player.p.y+1.5<wl-0.1;P2.air=P2.air==null?100:P2.air;
  if(under){P2.air=Math.max(0,P2.air-dt*(100/30));if(P2.air<=0){P2.drownT=(P2.drownT||0)-dt;if(P2.drownT<=0){P2.drownT=1;try{takeDamage(Math.max(4,((typeof ST!=="undefined"&&ST.hp)||100)*0.06),null)}catch(_){}}}if(Math.random()<dt*3)try{PFX.emit(player.p.x,player.p.y+1.6,player.p.z,1,['#e8f6ff','#ffffff'],{sp:0.2,up:1.6,life:1.2,size:0.06,g:-1})}catch(_){}}
  else P2.air=Math.min(100,P2.air+dt*60);
  let el=$('airbar');if(!el){el=document.createElement('div');el.id='airbar';el.style.cssText='position:fixed;left:50%;bottom:150px;transform:translateX(-50%);display:flex;gap:3px;pointer-events:none;z-index:5';document.body.appendChild(el)}
  const n=Math.ceil(P2.air/10),show=P2.air<99.5;el.style.display=show?'flex':'none';if(show&&el._n!==n){el._n=n;el.innerHTML=Array.from({length:10},(_,i)=>'<i style="width:12px;height:12px;border-radius:50%;border:2px solid #cfeaff;background:'+(i<n?'radial-gradient(circle at 35% 35%,#fff,#7fc8ff)':'transparent')+';box-shadow:0 0 3px #000"></i>').join('')}});
function swapWeaponKind(){if(INV.eq.dyst){/* v142: osobny slot na drugą broń — Z zamienia broń w dłoni z bronią z tego slotu */const a=INV.eq.bron,b=INV.eq.dyst;INV.eq.bron=b;if(a)INV.eq.dyst=a;else delete INV.eq.dyst;if(TWOH(b)&&INV.eq.tarcza){INV.bag.push(INV.eq.tarcza);delete INV.eq.tarcza}toast('Broń: '+b.name+' (Z – zmiana)',RAR[b.rar].c);sfx('swing');afterInv();renderHot();return}
  const cur=INV.eq.bron,curK=cur?weaponKind(cur.base):'',wantRanged=!(curK==='bow'||curK==='staff');const isR=it=>{const k=weaponKind(it.base);return k==='bow'||k==='staff'};
  let pick=-1,best=-1;const last=wantRanged?INV.lastR:INV.lastM;INV.bag.forEach((it,i)=>{if(!it||it.slot!=='bron')return;if(isR(it)!==wantRanged)return;if(last&&it.id===last){pick=i;best=1e9}else{const sc=(it.dmg||0)*(1+(it.up||0)*0.1)+it.lvl*0.01;if(sc>best&&best<1e9){best=sc;pick=i}}});
  if(pick<0)return toast(wantRanged?'Nie masz w plecaku łuku ani kostura':'Nie masz w plecaku broni do walki wręcz','#ff8a7a');
  const it=INV.bag[pick];if(cur){if(isR(cur))INV.lastR=cur.id;else INV.lastM=cur.id}INV.bag.splice(pick,1);if(cur)INV.bag.push(cur);INV.eq.bron=it;if(TWOH(it)&&INV.eq.tarcza){INV.bag.push(INV.eq.tarcza);delete INV.eq.tarcza}
  if(isR(it))INV.lastR=it.id;else INV.lastM=it.id;toast('Broń: '+it.name+' (Z – zmiana)',RAR[it.rar].c);sfx('swing');afterInv();renderHot()}
function useHot(i){const h=INV.hot[i];if(!h)return;
  if(h.k==='pot'){drinkPotion();renderHot();return}
  const f=findItem(h.id);if(!f){INV.hot[i]=null;renderHot();return}
  if(f.bag!=null){const it=f.it;if(it.slot==='tarcza'&&TWOH(INV.eq.bron)){toast('Tarczy nie użyjesz z bronią dwuręczną','#ff8a7a');return}const old=INV.eq[it.slot];INV.eq[it.slot]=it;INV.bag.splice(f.bag,1);if(old)INV.bag.push(old);if(it.slot==='bron'&&TWOH(it)&&INV.eq.tarcza){INV.bag.push(INV.eq.tarcza);delete INV.eq.tarcza;toast('Broń dwuręczna – tarcza wraca do plecaka','#cfe8ff')}toast('Założono: '+it.name,RAR[it.rar].c);afterInv()}
  renderHot()}
function renderHot(){const el=$('hotbar');if(!el||!INV.hot)return;let h='';
  for(let i=0;i<8;i++){const s=INV.hot[i];let inner='',cls='',tip='';
    if(s&&s.k==='pot'){inner=icHTML({base:'potion',rar:0})+`<small>${INV.pot}</small>`;tip='Mikstura leczenia';if(!INV.pot)cls=' dim'}
    else if(s){const f=findItem(s.id);if(f){inner=icHTML(f.it)+`<small>${f.it.lvl}</small>`;cls=' r'+f.it.rar+(f.eq?' on':'');tip=f.it.name}}
    h+=`<button class="hot${cls}" data-hot="${i}" title="${esc(tip)}"><kbd>${i+1}</kbd>${inner}</button>`}
  el.innerHTML=h;if(h.includes('class="ic ic-')&&(renderHot.n=(renderHot.n||0)+1)<8)setTimeout(renderHot,1500)}

function statLines(it){const l=[],u=1+0.1*(it.up||0);if(it.base==='latarnia')l.push(['Zasięg światła',LAMPR[it.rar]+' bl.']);if(it.dmg!=null)l.push(['Obrażenia',+(it.dmg*u).toFixed(1)]);if(it.spd!=null)l.push(['Szybkość',it.spd]);if(it.def)l.push(['Obrona',+(it.def*u).toFixed(1)]);if(it.hp)l.push(['Zdrowie',Math.round(it.hp*u)]);for(const k in BONUS)if(it[k])l.push([BONUS[k][0],it[k]+BONUS[k][1]]);if(it.gem)l.push([GEMS[it.gem][0],gemTxt(it)]);if(it.ench&&ENCH[it.ench])l.push(['Zaklęcie',ENCH[it.ench].n+' – '+ENCH[it.ench].d]);if(it.lk!=null&&LKNAME[it.slot])l.push(['Wygląd',LKNAME[it.slot][it.lk||0]]);if(it.lk!=null&&ACCN[it.slot])l.push(['Wygląd',ACCN[it.slot][it.lk||0]]);return l}
function itemHTML(it,cmp){
  const c=cmp?Object.fromEntries(statLines(cmp)):{};
  const sb=it.mat&&SETB[it.mat],sc=sb?setCounts()[it.mat]||0:0;
  return `<h3 style="color:${RAR[it.rar].c}">${esc(it.name)}${it.up?' +'+it.up:''}${it.gem?` <span class="gem" style="background:${GEMS[it.gem][1]}"></span>`:''}</h3><p class="sub2">${RAR[it.rar].n} · poziom ${it.lvl}${it.slot==='bron'?' · '+WEAP[it.base].n+(TWOH(it)?' · <b style="color:#ffb050">dwuręczna</b>':' · jednoręczna'):''}</p><table>`+statLines(it).map(([k,v])=>{const o=parseFloat(c[k]);const dv=cmp&&!isNaN(o)?parseFloat(v)-o:null;return `<tr><td>${k}</td><td>${v}${dv?` <em class="${dv>0?'up':'dn'}">${dv>0?'▲ +':'▼ '}${dv.toFixed(1)}</em>`:''}</td></tr>`}).join('')+'</table>'+
   (sb?`<div class="setinfo"><b>${sb[0]}</b> (${sc}/4)${sb[1].map(([n,t])=>`<div class="${sc>=n?'on':''}">${n} cz.: ${t}</div>`).join('')}</div>`:'')+(cmp===undefined?'':'')+(typeof przTip==='function'?przTip(it):'');
}
function icHTML(it){const s=itemIcon(it);return s?`<img class="icimg" src="${s}" alt="" draggable="false">`:`<span class="ic ic-${it.base}"></span>`}
function slotBox(it,attrs){return `<button class="slot r${it?it.rar:'x'}" ${attrs}${it?` draggable="true" data-iid="${it.id}"`:''}>${it?`${icHTML(it)}<small>${it.lvl}</small>${it.slot==='bron'&&TWOH(it)?'<i class="h2">2H</i>':''}`:''}</button>`}
function renderFoodBag(){const el=$('foodbag');if(!el)return;const F=INV.food||{},ks=Object.keys(F).filter(k=>F[k]>0&&FOODS[k]);let tot=0;for(const k of ks)tot+=F[k];$('foodn').textContent=tot?'('+tot+')':'';
  el.innerHTML=ks.length?'<div class="foodgrid">'+ks.sort((a,b)=>F[b]-F[a]).map(k=>'<button class="slot r0" title="'+esc(foodName(k))+' — dla: '+esc(foodFor(k))+'">'+icHTML({base:'food',var:k,rar:0})+'<small>'+F[k]+'</small></button>').join('')+'</div><p class="sub2" style="margin-top:6px">Najedź na okienko, żeby zobaczyć, dla kogo jest karma.</p>':'<p class="sub">Nie masz jeszcze karmy. Zdobędziesz ją ze stworzeń albo kupisz u kupca.</p>'}
try{$('tabbag').onclick=()=>{$('bagpane').hidden=false;$('foodpane').hidden=true;$('tabbag').classList.add('on');$('tabfood').classList.remove('on')};$('tabfood').onclick=()=>{$('bagpane').hidden=true;$('foodpane').hidden=false;$('tabfood').classList.add('on');$('tabbag').classList.remove('on');renderFoodBag()}}catch(e){}
let INVWHO=-1;/* v177: -1 = gracz, 0/1 = towarzysz */
function renderInv(){try{renderFoodBag()}catch(_){}
  ST=stats();
  if(INVWHO>=0&&!INV.fol[INVWHO])INVWHO=-1;
  const whoT=INV.fol.length?`<div class="btns whotabs" style="margin:0 0 8px"><button data-who="-1"${INVWHO<0?' class="on"':''}>Ty</button>${INV.fol.map((d,i)=>`<button data-who="${i}"${INVWHO===i?' class="on"':''}>${esc(d.name)}</button>`).join('')}</div>`:'';
  if(INVWHO>=0){const d=INV.fol[INVWHO];d.eq=d.eq||{};const ev=folEq(d);$('eqs').innerHTML=whoT+FOLSL.filter(([k])=>folSlotOk(d,k)).map(([k,n])=>`<div class="eqrow">${slotBox(d.eq[k],`data-feq="${k}" aria-label="${n}"`)}<span>${n}</span></div>`).join('')+`<p class="sub2" style="margin-top:6px">${esc(d.name)} · poziom ${d.lvl} · zdrowie ${folMaxHp(d)}${ev.def?' · obrona '+Math.round(ev.def):''}<br>Podwójne kliknięcie w plecaku zakłada przedmiot towarzyszowi.</p>`}
  else $('eqs').innerHTML=whoT+SLOTS.map(([k,n])=>{if(k==='dyst'){const d=INV.eq.dyst,rk=d?weaponKind(d.base):'bow';n=(rk==='bow'||rk==='staff')?'Broń dystansowa (Z)':'Druga broń (Z)'}return `<div class="eqrow">${slotBox(INV.eq[k],`data-eq="${k}" aria-label="${n}"`)}<span>${n}</span></div>`}).join('');
  let g='';for(let i=0;i<bagN();i++)g+=slotBox(INV.bag[i],`data-bag="${i}"`);$('bag').innerHTML=g;$('bagn').textContent=INV.bag.length+'/'+bagN();
  $('sumstats').innerHTML=[['Pasywki',(HERO.pas||[]).map(k=>PASS.find(p=>p[0]===k)[1]).join(', ')||'–'],['Poziom',HERO.lvl],['Zdrowie',Math.round(ST.hp)],['Obrona',ST.def.toFixed(1)],['Obrażenia',ST.dmg.toFixed(1)],['Szybkość ataku',(ST.spd*(1+ST.haste/100)).toFixed(2)],['Krytyk',ST.crit.toFixed(1)+'%'],['Regeneracja',ST.regen.toFixed(1)+'/s'],...Object.entries(setCounts()).filter(([k,n])=>n>=2).map(([k,n])=>[SETB[k][0],n+'/4 · '+SETB[k][1].filter(b=>n>=b[0]).map(b=>b[1]).join(', ')])].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('');
  $('invgold').textContent=INV.gold;$('invpot').textContent=INV.pot;$('pets').innerHTML=petsHTML();
  const d=$('detail');
  if(!selItem){d.innerHTML='<p class="sub2">Kliknij przedmiot, żeby zobaczyć szczegóły.</p>';return}
  const FD=INVWHO>=0?INV.fol[INVWHO]:null;
  if(selItem.src==='feq'||(FD&&selItem.src==='bag')){const it=selItem.src==='feq'?FD&&FD.eq[selItem.k]:INV.bag[selItem.k];if(!it||!FD){selItem=null;return renderInv()}const cmp=selItem.src==='bag'?FD.eq[it.slot]:null,ok=selItem.src==='bag'&&folSlotOk(FD,it.slot);
    d.innerHTML=itemHTML(it,cmp)+(cmp?`<p class="sub2">Porównanie z przedmiotem towarzysza: <span style="color:${RAR[cmp.rar].c}">${esc(cmp.name)}</span></p>`:'')+`<div class="btns">${selItem.src==='bag'?(ok?`<button class="pri" id="iequipF">Załóż: ${esc(FD.name)}</button>`:`<span class="sub2">${esc(FD.name)} nie może tego założyć</span>`):'<button id="iunequipF">Zdejmij do plecaka</button>'}</div>`;
    const q=id=>document.getElementById(id);q('iequipF')&&(q('iequipF').onclick=()=>{if(folEquipItem(INVWHO,selItem.k)){selItem={src:'feq',k:it.slot};renderInv()}});q('iunequipF')&&(q('iunequipF').onclick=()=>{if(folUnequip(INVWHO,selItem.k)){selItem=null;renderInv()}});return}
  const it=selItem.src==='eq'?INV.eq[selItem.k]:INV.bag[selItem.k];if(!it){selItem=null;return renderInv()}
  const cmp=selItem.src==='bag'?INV.eq[it.slot]:null;
  d.innerHTML=itemHTML(it,cmp)+(cmp?`<p class="sub2">Porównanie z: <span style="color:${RAR[cmp.rar].c}">${esc(cmp.name)}</span></p>`:'')+
   `<div class="btns">${selItem.src==='bag'?'<button class="pri" id="iequip">Załóż</button>'+(it.slot==='bron'?'<button id="iequip2">Jako drugą broń</button>':''):'<button id="iunequip">Zdejmij</button>'}<button id="isell">Rozbierz (+${Math.round(it.lvl*1.2*(it.rar+1))} zł.)</button></div><p class="sub2" style="margin-top:10px">Na pasek szybkiego dostępu:</p><div class="hotasg">${[1,2,3,4,5,6,7,8].map(i=>`<button data-hasg="${i-1}"${INV.hot[i-1]&&INV.hot[i-1].id===it.id?' class="on"':''}>${i}</button>`).join('')}</div>`;
  const q=id=>document.getElementById(id);
  q('iequip')&&(q('iequip').onclick=()=>{if(it.slot==='tarcza'&&TWOH(INV.eq.bron)){toast('Tarczy nie użyjesz z bronią dwuręczną','#ff8a7a');return}const old=INV.eq[it.slot];INV.eq[it.slot]=it;INV.bag.splice(selItem.k,1);if(old)INV.bag.push(old);if(it.slot==='bron'&&TWOH(it)&&INV.eq.tarcza){INV.bag.push(INV.eq.tarcza);delete INV.eq.tarcza;toast('Broń dwuręczna – tarcza wraca do plecaka','#cfe8ff')}selItem={src:'eq',k:it.slot};afterInv()});
  q('iequip2')&&(q('iequip2').onclick=()=>{const old=INV.eq.dyst;INV.eq.dyst=it;INV.bag.splice(selItem.k,1);if(old)INV.bag.push(old);selItem={src:'eq',k:'dyst'};afterInv()});
  q('iunequip')&&(q('iunequip').onclick=()=>{if(INV.bag.length>=bagN())return toast('Plecak pełny','#ff8a7a');INV.bag.push(it);delete INV.eq[selItem.k];selItem=null;afterInv()});
  d.querySelectorAll('[data-hasg]').forEach(b=>b.onclick=()=>{const i=+b.dataset.hasg;for(let k=0;k<8;k++)if(INV.hot[k]&&INV.hot[k].id===it.id)INV.hot[k]=null;INV.hot[i]={k:'item',id:it.id};saveInv();renderHot();renderInv()});
  q('isell').onclick=()=>{INV.gold+=Math.round(it.lvl*1.2*(it.rar+1));if(selItem.src==='eq')delete INV.eq[selItem.k];else INV.bag.splice(selItem.k,1);selItem=null;afterInv()};
}
/* v141: przeciąganie przedmiotów w ekwipunku: plecak ↔ wyposażenie, zmiana kolejności w plecaku */
function invFind(id){for(let i=0;i<INV.bag.length;i++)if(INV.bag[i]&&INV.bag[i].id===id)return{src:'bag',k:i,it:INV.bag[i]};for(const k in INV.eq)if(INV.eq[k]&&INV.eq[k].id===id)return{src:'eq',k,it:INV.eq[k]};return null}
for(const pid of ['eqs','bag'])$(pid).addEventListener('dragover',e=>{if(e.target.closest('[data-eq],[data-bag],[data-feq]')){e.preventDefault();e.stopPropagation()}});
$('eqs').addEventListener('drop',e=>{{const fb=e.target.closest('[data-feq]');if(fb){e.preventDefault();e.stopPropagation();const f=invFind(e.dataTransfer.getData('text/iid'));if(!f||f.src!=='bag')return;if(f.it.slot!==fb.dataset.feq){toast('Ten przedmiot nie pasuje do tego miejsca','#ff8a7a');return}if(folEquipItem(INVWHO,f.k)){selItem={src:'feq',k:f.it.slot};renderInv()}return}}const b=e.target.closest('[data-eq]');e.preventDefault();e.stopPropagation();const f=invFind(e.dataTransfer.getData('text/iid'));if(!f||f.src!=='bag')return;const k=b.dataset.eq;if(k==='dyst'&&f.it.slot==='bron'){const old=INV.eq.dyst;INV.eq.dyst=f.it;INV.bag.splice(f.k,1);if(old)INV.bag.push(old);selItem={src:'eq',k:'dyst'};afterInv();return}if(f.it.slot!==k){toast('Ten przedmiot nie pasuje do tego miejsca','#ff8a7a');return}selItem={src:'bag',k:f.k};renderInv();const q=document.getElementById('iequip');q&&q.click()});
$('bag').addEventListener('drop',e=>{const b=e.target.closest('[data-bag]');if(!b)return;e.preventDefault();e.stopPropagation();const f=invFind(e.dataTransfer.getData('text/iid'));if(!f)return;let ti=Math.min(+b.dataset.bag,INV.bag.length);
  if(f.src==='eq'){if(INV.bag.length>=bagN()){toast('Plecak pełny','#ff8a7a');return}delete INV.eq[f.k];INV.bag.splice(ti,0,f.it);selItem={src:'bag',k:ti};afterInv();return}
  if(ti>=INV.bag.length){INV.bag.splice(f.k,1);INV.bag.push(f.it);selItem={src:'bag',k:INV.bag.length-1}}else{const o=INV.bag[ti];INV.bag[ti]=f.it;INV.bag[f.k]=o;selItem={src:'bag',k:ti}}saveInv();renderInv()});
/* v205: tarcza zdjęta przez broń dwuręczną (łuk, kusza, kostur…) wraca do drugiej ręki po powrocie do broni jednoręcznej */
function shieldAuto(){const sh=INV.eq.tarcza,w=INV.eq.bron;if(sh){INV.shAuto=null;INV._shPrev=sh.id;return}
  if(INV._shPrev&&TWOH(w)){INV.shAuto=INV._shPrev}INV._shPrev=null;
  if(INV.shAuto&&!TWOH(w)){const i=INV.bag.findIndex(it=>it&&it.id===INV.shAuto);INV.shAuto=null;if(i>=0){INV.eq.tarcza=INV.bag[i];INV.bag.splice(i,1);INV._shPrev=INV.eq.tarcza.id;toast('Tarcza wraca do drugiej ręki: '+INV.eq.tarcza.name,'#cfe8ff')}}}
function afterInv(){try{shieldAuto()}catch(_){}setTimeout(renderHot,0);const hpR=P2.hp/ST.hp;ST=stats();P2.hp=Math.min(ST.hp,Math.max(1,hpR*ST.hp));saveInv();const w=myWeapon();setWeapon(meRef,w[0],w[1],w[2],w[3],w[4]);renderInv();updHud()}
$('eqs').onclick=e=>{{const w=e.target.closest('[data-who]');if(w){INVWHO=+w.dataset.who;selItem=null;renderInv();return}const f=e.target.closest('[data-feq]');if(f){const d=INV.fol[INVWHO];if(d&&d.eq&&d.eq[f.dataset.feq]){selItem={src:'feq',k:f.dataset.feq};renderInv()}return}}const b=e.target.closest('[data-eq]');if(b&&INV.eq[b.dataset.eq]){selItem={src:'eq',k:b.dataset.eq};renderInv()}};
$('bag').onclick=e=>{const b=e.target.closest('[data-bag]');if(b&&INV.bag[+b.dataset.bag]){selItem={src:'bag',k:+b.dataset.bag};renderInv()}};
$('bag').ondblclick=e=>{const b=e.target.closest('[data-bag]');if(b&&INV.bag[+b.dataset.bag]){selItem={src:'bag',k:+b.dataset.bag};renderInv();const q=document.getElementById(INVWHO>=0?'iequipF':'iequip');q&&q.click()}};
function toggleInv(){const v=$('inv');v.hidden=!v.hidden;if(!v.hidden){try{document.exitPointerLock()}catch(e){}renderInv()}}
$('bagsort').onclick=()=>{const so=SLOTS.map(s=>s[0]);INV.bag.sort((a,b)=>so.indexOf(a.slot)-so.indexOf(b.slot)||b.rar-a.rar||b.lvl-a.lvl);selItem=null;saveInv();renderInv()};
$('bagjunk').onclick=()=>{const isHot=it=>INV.hot.some(h=>h&&h.id===it.id);let n=0,g=0;INV.bag=INV.bag.filter(it=>{if(it.rar===0&&!isHot(it)){n++;g+=Math.round(it.lvl*1.2);return false}return true});INV.gold+=g;selItem=null;saveInv();renderInv();updHud();toast(n?`Rozebrano ${n} zwykłych przedmiotów: +${g} zł`:'Brak zwykłych przedmiotów w plecaku',n?'#ffd34d':'#ff8a7a');if(n)sfx('coin')};
// podpowiedź z porównaniem po najechaniu
{const tip=$('itip');const show=(it,cmp,e)=>{tip.innerHTML=itemHTML(it,cmp)+(cmp?`<p class="sub2">▲▼ względem założonego: <span style="color:${RAR[cmp.rar].c}">${esc(cmp.name)}</span></p>`:'');tip.hidden=false;const r=tip.getBoundingClientRect();let x=e.clientX+18,y=e.clientY+12;if(x+r.width>innerWidth-8)x=e.clientX-r.width-18;if(y+r.height>innerHeight-8)y=innerHeight-r.height-8;tip.style.left=x+'px';tip.style.top=Math.max(8,y)+'px'};
  addEventListener('mousemove',e=>{const b=e.target.closest&&e.target.closest('[data-bag],[data-eq],[data-shop],[data-tbuy],[data-tsell]');if(!b){tip.hidden=true;return}let it=null,cmp=null;if(b.dataset.tbuy!=null||b.dataset.tsell!=null){const o=b.dataset.tbuy!=null?TRADE&&TRADE.off&&TRADE.off[+b.dataset.tbuy]:null;it=o?o.it:INV.bag[+b.dataset.tsell];const pr=o?o.pr:(it?Math.round(itemVal(it)*0.45/pmod(TRADE.n)):0);const lab=o?(INV.gold>=pr?'Kliknij, aby kupić':'Za mało złota'):'Kliknij, aby sprzedać';if(it){cmp=INV.eq[it.slot]||null;if(cmp===it)cmp=null;show(it,cmp,e);tip.insertAdjacentHTML('beforeend',`<p class="tprice">${o?'Cena':'Kupiec da'}: <b>${pr} zł</b> · ${lab}</p>`)}else if(o){tip.innerHTML=`<b>${esc(o.name)}</b><p class="sub2">${esc(o.tip||'')}</p><p class="tprice">Cena: <b>${pr} zł</b> · ${lab}</p>`;tip.hidden=false;const r=tip.getBoundingClientRect();let x=e.clientX+18,y=e.clientY+12;if(x+r.width>innerWidth-8)x=e.clientX-r.width-18;tip.style.left=x+'px';tip.style.top=Math.max(8,Math.min(y,innerHeight-r.height-8))+'px'}else tip.hidden=true;return}if(b.dataset.bag!=null){it=INV.bag[+b.dataset.bag];if(it)cmp=INV.eq[it.slot]||null}else if(b.dataset.eq!=null)it=INV.eq[b.dataset.eq];if(!it){tip.hidden=true;return}show(it,cmp,e)})}
$('invbtn').onclick=toggleInv;$('invclose').onclick=toggleInv;

function syncEnemies(list){
  const ids=new Set(),t=performance.now();
  for(const a of list){const [id,ty,lvl,el,x,y,z,ry,hp,max,st,fl,sl,qn,qid,sid,tr,tgi,wk]=a;ids.add(id);let e=enemies.get(id);
    if(e)e.tgId=tgi;if(!e){e={id,t:ty,lvl,elite:!!(el&1),rar:el>>1,tgId:tgi,p:new THREE.Vector3(x,y,z),ry,hp,max,st,flash:0,speed:0,buf:[],torch:!!tr};addEnemyModel(e);enemies.set(id,e)}
    e.buf.push({t,p:[x,y,z],ry,hp,max,st});if(e.buf.length>20)e.buf.shift();if(fl)e.flash=Math.max(e.flash,0.6);e.sl=sl;e.work=wk&&typeof WKC!=='undefined'?WKC[wk]:null;e.qn=qn||null;e.qid=qid||null;e.sid=sid||null}
  for(const id of [...enemies.keys()])if(!ids.has(id))removeEnemy(id);
}
const hreq=new Set();
function hostHmaps(){
  if(NET.role!=='host')return;const need=new Set();
  for(const r of remotes.values()){const b=r.buf[r.buf.length-1];if(!b)continue;const cx=Math.floor(b.p[0]/C),cz=Math.floor(b.p[2]/C);
    for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)need.add(K(cx+dx,cz+dz))}
  for(const k of need){if(chunks.has(k)&&chunks.get(k).heights)continue;if(hcache.has(k)||hreq.has(k))continue;const [cx,cz]=k.split(',').map(Number);
    const w=workers.reduce((a,b)=>a.busy<=b.busy?a:b);if(w.busy>=3)break;w.busy++;hreq.add(k);w.postMessage({type:'hmap',seed:S.seed,id:reqId++,cx,cz,lod:4})}
  for(const k of [...hcache.keys()])if(!need.has(k))hcache.delete(k);
}
{const w=myWeapon();setWeapon(meRef,w[0],w[1],w[2],w[3],w[4]);updHud()}
/* v205: zdobienia zbroi zależne od tieru — nity, mosiężne/srebrne/złote lamówki, kolce mityczne, pradawne runy i odłamki, boska aureola i skrzydła */
function armorTier(g,eq){const u=g.userData;if(!u||!u.torso)return;const add=(parent,list,glow)=>{if(!parent||!list.length)return;const m=new THREE.Mesh(rboxes(list),glow?GLOWMAT:decoMat);{const q=parent.userData&&parent.userData.prs;if(q)m.scale.set(q[0],q[1],q[2])}m.castShadow=!glow;parent.add(m);u.gear.push(m)};
  const bw=u.look&&u.look.build?1.12:1,TC=r=>r>=7?'#f0d878':r>=4?'#d9b23a':r>=3?'#e4e8ee':'#b08a4a',GC=r=>TGLOW[r];
  const z=eq.zbroja,h=eq.helm,gv=eq.rekawice,bt=eq.buty;
  if(z){const r=z.rar||0,T=TC(r),N=[],G=[];
    if(r>=1)for(const s of [-1,1])for(const yy of [0.52,0.42,0.3,0.2])N.push([s*0.26*bw,yy,0.188,0.03,0.03,0.012,r>=2?T:'#5a5a62']);
    if(r>=2)N.push([0,0.585,0.19,0.46*bw,0.025,0.012,T],[0,0.15,0.192,0.56*bw,0.025,0.012,T]);
    if(r>=3){for(let k=0;k<4;k++){N.push([0.05+k*0.035,0.5-k*0.04,0.193,0.035,0.022,0.01,T],[-0.05-k*0.035,0.5-k*0.04,0.193,0.035,0.022,0.01,T])}N.push([0,0.38,0.196,0.1,0.1,0.014,T],[0,0.38,0.2,0.06,0.06,0.012,RAR[r].c])}
    if(r>=4){for(const a of [0,1,2,3,4,5,6,7]){const an=a/8*Math.PI*2;N.push([Math.cos(an)*0.085,0.38+Math.sin(an)*0.085,0.197,0.03,0.03,0.012,T])}N.push([0,0.62,-0.18,0.5*bw,0.05,0.04,T])}
    if(r>=5){const C=GC(r);G.push([0.12,0.42,0.199,0.02,0.18,0.012,'!'+C],[-0.12,0.42,0.199,0.02,0.18,0.012,'!'+C],[0,0.27,0.199,0.18,0.02,0.012,'!'+C],[0,0.38,0.205,0.04,0.04,0.012,'!'+C])}
    if(r>=6){const C='!'+GC(r);G.push([0.2*bw,0.36,0.199,0.02,0.26,0.012,C],[-0.2*bw,0.36,0.199,0.02,0.26,0.012,C],[0,0.52,0.199,0.3,0.018,0.012,C],[0,0.36,-0.19,0.02,0.3,0.012,C],[0,0.5,-0.19,0.26,0.018,0.012,C])}
    if(r>=7){const C='!'+GC(r);G.push([0,0.15,0.2,0.5*bw,0.02,0.012,C],[0.12,0.3,-0.19,0.02,0.24,0.012,C],[-0.12,0.3,-0.19,0.02,0.24,0.012,C])}
    add(u.torso,N);add(u.torso,G,1);
    for(const [s,sg] of [[u.la,-1],[u.ra,1]]){if(!s)continue;const A=[],AG=[];
      if(r>=1)A.push([0,0.14,0.15,0.03,0.03,0.012,r>=2?T:'#5a5a62'],[0,0.14,-0.15,0.03,0.03,0.012,r>=2?T:'#5a5a62']);
      if(r>=2)A.push([0,0.1,0,0.35,0.025,0.36,T]);
      if(r>=4)A.push([0,0.19,0,0.3,0.03,0.3,T],[sg*0.17,0.12,0,0.02,0.1,0.3,T]);
      if(r>=5)AG.push([0,0.1,0.18,0.12,0.02,0.012,'!'+GC(r)],[0,0.1,-0.18,0.12,0.02,0.012,'!'+GC(r)]);
      if(r>=6)AG.push([sg*0.168,0.12,0,0.012,0.08,0.24,'!'+GC(r)],[0,0.192,0,0.2,0.012,0.2,'!'+GC(r)]);
      add(s,A);add(s,AG,1)}}
  if(h&&u.head){const r=h.rar||0,T=TC(r),N=[],G=[];
    if(r>=2)N.push([0,0.53,0.268,0.5,0.025,0.02,T]);
    if(r>=3)N.push([0,0.72,0,0.05,0.08,0.4,T]);
    if(r>=4){N.push([0,0.8,-0.02,0.04,0.1,0.36,'#c8302a'],[0,0.86,-0.08,0.035,0.06,0.24,'#e04a3a']);for(const s of [-1,1])N.push([s*0.27,0.42,0.12,0.03,0.12,0.08,T])}
    if(r>=5)G.push([0,0.53,0.282,0.36,0.018,0.01,'!'+GC(r)]);
    if(r>=6)G.push([0.275,0.4,0.05,0.012,0.04,0.24,'!'+GC(r)],[-0.275,0.4,0.05,0.012,0.04,0.24,'!'+GC(r)]);
    if(r>=7)G.push([0,0.62,0.12,0.04,0.12,0.012,'!'+GC(r)],[0,0.45,0.29,0.06,0.06,0.01,'!'+GC(r)]);
    add(u.head,N);add(u.head,G,1)}
  if(gv){const r=gv.rar||0,T=TC(r);for(const e of [u.le,u.re]){if(!e)continue;const N=[],G=[];if(r>=2)N.push([0,-0.2,0,0.215,0.022,0.225,T]);if(r>=4)N.push([0,-0.3,0.1,0.06,0.06,0.012,T]);if(r>=5)G.push([0,-0.3,0.105,0.03,0.03,0.01,'!'+GC(r)],[0,-0.26,-0.1,0.12,0.018,0.01,'!'+GC(r)]);add(e,N);add(e,G,1)}}
  if(bt){const r=bt.rar||0,T=TC(r);for(const l of [u.ll,u.rl]){if(!l)continue;const N=[],G=[];if(r>=2)N.push([0,-0.5,0.172,0.2,0.022,0.012,T]);if(r>=3)N.push([0,-0.6,0.19,0.08,0.08,0.012,T]);if(r>=5)G.push([0,-0.6,0.196,0.04,0.04,0.01,'!'+GC(r)]);if(r>=6)G.push([0.13,-0.55,0,0.012,0.12,0.2,'!'+GC(r)],[-0.13,-0.55,0,0.012,0.12,0.2,'!'+GC(r)]);if(r>=7)G.push([0,-0.45,0.16,0.2,0.016,0.012,'!'+GC(r)]);add(l,N);add(l,G,1)}}}
{const _aG=applyGear;applyGear=function(g,eq){const u=g&&g.userData,before=u&&u.gsig;const r=_aG(g,eq);try{if(u&&u.gsig!==before)armorTier(g,eq||{})}catch(e){}return r}}
