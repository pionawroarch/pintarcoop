/* =================== v194: ROZWÓJ STATKÓW =================== */
/* kołysanie i przechył, żagle na wietrze, flagi, wiosła, zniszczenia i zatonięcie, przejęcie steru, haki abordażowe i kładki,
   kotwica i trap na brzeg, ładownia ze skrzynią łupu, łucznicy, zachowania załogi w walce, dźwięki, uproszczenia z daleka */

/* ---------- kołysanie: fale + przechył w skręcie + uniesiony dziób przy prędkości (obrót wokół środka pokładu) ---------- */
function shipPoseApply(sh,V,g,T,dt){const sp=Math.hypot(sh.vx||0,sh.vz||0),auth=isAuth();
  const tr=auth?(sh.dry||0)/Math.max(dt,1e-3):(sh.dry2||0);
  const heelT=Math.max(-0.075,Math.min(0.075,-tr*sp*0.11)),k=Math.min(1,dt*1.2);sh.heel=(sh.heel||0)+(heelT-(sh.heel||0))*k;
  const liftT=-Math.min(0.022,sp*0.0032);sh.lift=(sh.lift||0)+(liftT-(sh.lift||0))*k;
  const big=V.len>60?0.75:1,bob=Math.sin(T*0.9+sh.x*0.01)*0.12*big+Math.sin(T*1.7+sh.z*0.013)*0.04;sh.bob=bob;
  let pit=Math.sin(T*0.7+sh.z*0.02)*0.014*big+Math.sin(T*1.31+sh.x*0.03)*0.005+sh.lift,rol=Math.sin(T*0.55+sh.x*0.02)*0.024*big+Math.sin(T*1.13+sh.z*0.017)*0.007+sh.heel;
  if(sh.sink>0){const s=Math.min(1,sh.sink);rol+=0.42*s*(sh.sinkSide||1);pit+=0.2*s*s}
  g.rotation.set(pit,sh.ry,rol);const D=V.deckY*SHU,sr=Math.sin(rol),cr=Math.cos(rol),cp=Math.cos(pit),sp2=Math.sin(pit);
  const x=-D*sr,y=D*cr*cp,z=D*cr*sp2,c=Math.cos(sh.ry),s=Math.sin(sh.ry);const wx=x*c+z*s,wz=-x*s+z*c;
  g.position.set(sh.x-wx,sh.y+bob+(D-y),sh.z-wz)}

/* ---------- żagle: osobna geometria na statek, wybrzuszenie od wiatru, łopot na postoju, zwijanie na kotwicy ---------- */
function shipSailClone(g0,V){const g=g0.clone();const P0=g0.userData.p0||g0.attributes.position.array.slice(),n=P0.length/3;
  const F=(V.furl&&V.furl.length?V.furl:V.masts.map(([x,z])=>({x,z}))).map(f=>({z:f.z!==undefined?f.z:((f.z0+f.z1)/2),y0:1e9,y1:-1e9,xm:0.01}));
  const ci=new Uint8Array(n);for(let i=0;i<n;i++){const z=P0[i*3+2]*16;let b=0,bd=1e9;for(let j=0;j<F.length;j++){const d=Math.abs(z-F[j].z);if(d<bd){bd=d;b=j}}ci[i]=b;const f=F[b],y=P0[i*3+1];if(y<f.y0)f.y0=y;if(y>f.y1)f.y1=y;f.xm=Math.max(f.xm,Math.abs(P0[i*3]))}
  const bw=new Float32Array(n),top=new Float32Array(n);for(let i=0;i<n;i++){const f=F[ci[i]],H=Math.max(0.01,f.y1-f.y0),v=Math.min(1,Math.max(0,(P0[i*3+1]-f.y0)/H)),u=Math.min(1,Math.abs(P0[i*3])/f.xm);bw[i]=Math.sin(Math.PI*v)*Math.cos(u*1.45);top[i]=f.y1}
  g.userData={p0:P0,bw,top,yr:g0.userData.yr,amp:Math.max(...F.map(f=>f.y1-f.y0))};return g}
function shipSailAnim2(sh,g,T,sp,dd){if(!g||!g.userData.bw)return;const q=dd<120?30:12,Tq=Math.round(T*q)/q;if(g.userData.t===Tq)return;g.userData.t=Tq;
  const P=g.attributes.position.array,P0=g.userData.p0,bw=g.userData.bw,top=g.userData.top,k=Math.min(1,sp/5);
  sh.furl=(sh.furl||0)+(((sh.anc||sh.sink>0)?1:0)-(sh.furl||0))*0.04;const f=sh.furl,torn=sh.hp!=null&&sh.hpMax&&sh.hp<sh.hpMax*0.35;
  const B=(1.6+1.6*k)/16*(1-f)*(torn?0.3:1),fl=(0.05+0.09*(1-k))*(torn?2.2:1)*(1-0.7*f);
  for(let i=0;i<P.length;i+=3){const j=i/3,x=P0[i],y=P0[i+1],z=P0[i+2],w=bw[j];let yy=y;if(f>0.01)yy=top[j]-(top[j]-y)*(1-0.82*f);
    P[i]=x+Math.sin(T*1.3+y*2.2)*0.012*w*fl*10;P[i+1]=yy;P[i+2]=z+w*B+(Math.sin(T*2.3+y*3.1+x*1.9)*0.6+Math.sin(T*1.1+x*1.3)*0.4)*fl*w}
  g.attributes.position.needsUpdate=true}

/* ---------- flagi i proporce: osobna geometria, falowanie od drzewca ---------- */
function shipFlagGeo(L){const P=[],C=[],N=[],Wt=[];const F=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
  for(const b of L){const [x,y,z,w,h,d,c]=b,col=new THREE.Color(String(c).replace('~',''));const x0=x/16,y0=y/16,z0=z/16,x1=(x+w)/16,y1=(y+h)/16,z1=(z+d)/16,t=b[8]||0;
    const V8=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
    const Q=[[1,2,6,5],[0,4,7,3],[3,7,6,2],[0,1,5,4],[4,5,6,7],[0,3,2,1]];
    Q.forEach((q,fi)=>{for(const k of [q[0],q[1],q[2],q[0],q[2],q[3]]){P.push(...V8[k]);N.push(...F[fi]);C.push(col.r,col.g,col.b);Wt.push(t)}})}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  g.userData={p0:Float32Array.from(P),w:Float32Array.from(Wt)};return g}
function shipFlagAnim(g,T,sp){if(!g||!g.userData.w)return;const Tq=Math.round(T*24)/24;if(g.userData.t===Tq)return;g.userData.t=Tq;const P=g.attributes.position.array,P0=g.userData.p0,W=g.userData.w,a=0.7+0.5*Math.min(1,sp/5);
  for(let i=0,j=0;i<P.length;i+=3,j++){const t=W[j];P[i]=P0[i]+Math.sin(T*6.5-t*7+P0[i+2]*3)*0.07*t*a;P[i+1]=P0[i+1]+Math.sin(T*4.3-t*5)*0.02*t*a}g.attributes.position.needsUpdate=true}

/* ---------- dodatki do modelu: wiosła, kotwica z liną, skrzynia w ładowni ---------- */
const SHX_WOOD=new THREE.MeshLambertMaterial({color:0x6a4a2c}),SHX_DARK=new THREE.MeshLambertMaterial({color:0x1c140c}),SHX_ROPE=new THREE.MeshLambertMaterial({color:0xb8a27a}),SHX_IRON=new THREE.MeshLambertMaterial({color:0x4a4a50});
const SHOARV=new Set([0,4]);/* statki wiosłowe: knarr i feluka */
function shipExtrasMesh(sh,V,g){const vi=SHIPT[sh.t].v,X={oars:[]};g.userData.x=X;sh.hpMax=sh.hpMax||Math.round(70+V.len*1.4);if(sh.hp==null)sh.hp=sh.hpMax;
  if(SHOARV.has(vi)){const wl=V.low.wl;for(const side of [-1,1])for(let z=-V.len*0.42;z<=V.len*0.3;z+=7){const hw=shipHW(V,z),top=shipTop(V,z),dy=top-wl+1.5,reach=Math.hypot(14,dy),L=(reach+6)/16;
      const py=Math.min(top-0.6,V.deckY+1.25),dy2=py-wl+1.5,reach2=Math.hypot(14,dy2),L2=(reach2+5)/16;const pv=new THREE.Object3D();pv.rotation.order='YZX';pv.position.set(side*(hw-0.25)/16,py/16,z/16);
      const sg=new THREE.CylinderGeometry(0.014,0.019,L2,7);sg.rotateZ(-Math.PI/2);sg.translate(L2/2-4/16,0,0);const shaft=new THREE.Mesh(sg,SHX_WOOD);shaft.castShadow=true;pv.add(shaft);
      const bl=new THREE.Mesh(new THREE.BoxGeometry(4/16,0.22/16,1.3/16),SHX_WOOD);bl.position.set(L2-4/16-1.7/16,0,0);pv.add(bl);
      pv.userData={side,dip0:Math.atan2(dy2,14),z};g.add(pv);X.oars.push(pv)}}
  /* kotwica na linie przy dziobie (widoczna, gdy statek stoi na kotwicy) */{const z=V.len-8,hw=shipHW(V,z),top=shipTop(V,z),x=(hw-1.2),ln=(top-V.low.wl+5)/16;const a=new THREE.Object3D();a.position.set(x/16,top/16,z/16);
    const rg=new THREE.CylinderGeometry(0.02,0.02,ln,5);rg.translate(0,-ln/2,0);a.add(new THREE.Mesh(rg,SHX_ROPE));const ah=new THREE.Mesh(new THREE.BoxGeometry(0.6/16,4/16,0.6/16),SHX_IRON);ah.position.y=-ln;a.add(ah);const ab=new THREE.Mesh(new THREE.BoxGeometry(3.4/16,0.6/16,0.6/16),SHX_IRON);ab.position.y=-ln-1.8/16;a.add(ab);a.visible=false;g.add(a);X.anchor=a}
  /* skrzynia z łupem w ładowni */{const c=shipChestPos(V),gc=new THREE.Group();gc.position.set(c[0]/16,c[2]/16,c[1]/16);const b=new THREE.Mesh(new THREE.BoxGeometry(3.2/16,1.9/16,2.1/16),SHX_WOOD);b.position.y=0.95/16;b.castShadow=true;gc.add(b);
    const lid=new THREE.Mesh(new THREE.BoxGeometry(3.3/16,0.5/16,2.2/16),new THREE.MeshLambertMaterial({color:0x5a3a20}));lid.position.y=2.1/16;gc.add(lid);for(const dx of [-1.1,1.1]){const s=new THREE.Mesh(new THREE.BoxGeometry(0.3/16,2.5/16,2.3/16),SHX_IRON);s.position.set(dx/16,1.1/16,0);gc.add(s)}
    const lk=new THREE.Mesh(new THREE.BoxGeometry(0.6/16,0.6/16,0.2/16),new THREE.MeshLambertMaterial({color:0xc9a24a}));lk.position.set(0,1.5/16,1.1/16);gc.add(lk);gc.visible=false;g.add(gc);X.chest=gc}
  X.dmg=new THREE.Group();g.add(X.dmg)}
function shipChestPos(V){const L=V.low;if(L){const x=(L.hxc||0)>0?-5:5;return [x,Math.round((L.lz0+L.hz0)/2)+3,L.lf]}const cs=V.cst.find(c=>c.stern);return [0,cs?cs.z0-4:-V.len+14,V.deckY]}
function shipHelmPos(V){const w=(V.work||[]).find(w=>w.a==='ster');return w?[w.x,w.z,w.y]:[0,-V.len+12,V.deckY]}

/* ---------- uszkodzenia: dziury w burcie, połamane drzewce, podarte żagle ---------- */
function shipDamageVis(sh){const V=shV(sh),X=sh.g&&sh.g.userData.x;if(!X)return;const want=Math.min(8,Math.floor((1-sh.hp/sh.hpMax)*10));let have=X.dmg.children.length;if(want===0&&have){X.dmg.clear();X.spar=null;return}
  let seed=(sh.id.length*7919+have*131)%997;const rnd2=()=>{seed=(seed*16807+11)%2147483647;return (seed%10000)/10000};
  while(have<want){const side=rnd2()<0.5?-1:1,z=(rnd2()*1.6-0.8)*V.len*0.7,hw=shipHW(V,z),y=V.low.wl+2+rnd2()*Math.max(2,V.deckY-V.low.wl-4),G=new THREE.Group();
    const hole=new THREE.Mesh(new THREE.BoxGeometry(0.5/16,(2+rnd2()*1.5)/16,(2.5+rnd2()*2)/16),SHX_DARK);G.add(hole);
    for(let k=0;k<4;k++){const s=new THREE.Mesh(new THREE.BoxGeometry(0.4/16,0.35/16,(1+rnd2()*1.6)/16),SHX_WOOD);s.position.set(side*0.2/16,(rnd2()-0.5)*3/16,(rnd2()-0.5)*4/16);s.rotation.set(rnd2()-0.5,0,(rnd2()-0.5)*1.2);G.add(s)}
    G.position.set(side*(hw+0.05)/16,y/16,z/16);X.dmg.add(G);have++}
  if(sh.hp<sh.hpMax*0.35&&!X.spar){const m=V.masts[0]||[0,0],sp=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.07,30/16,7),SHX_WOOD);sp.position.set(m[0]/16+0.5,(V.deckY+6)/16,m[1]/16-0.4);sp.rotation.set(0.25,0,1.15);sp.castShadow=true;X.dmg.add(sp);X.spar=sp}}
function shipHurt(sh,dmg,src){if(!isAuth()||!(dmg>0)||sh.sink>0)return;sh.hp=Math.max(0,(sh.hp??sh.hpMax)-dmg);sfx('eblunt',0.9);try{shipDamageVis(sh)}catch(_){}
  if(sh.hp<=0)shipSinkStart(sh)}
function shipSinkStart(sh){if(sh.sink>0)return;sh.sink=0.0001;sh.sinkSide=Math.random()<0.5?-1:1;sh.y0=sh.y;sh.pilot=null;sh.grap=null;
  toast('Statek „'+SHIPT[sh.t].n+'” tonie!','#8fd0ff');if(isAuth())for(const id of sh.crew||[]){const e=enemies.get(id);if(e&&e.st!==2){e.jmp={t:-Math.random()*3,side:Math.random()<0.5?-1:1,x0:e.slx,y0:e.sly,dead:1}}}}

/* ---------- sterowanie przejętym statkiem, haki, kotwica, zatonięcie (po stronie hosta) ---------- */
function shipSailX(sh,dt){
  if(sh.sink>0){sh.sink+=dt/26;const V=shV(sh);sh.y=sh.y0-(V.deckY-V.low.wl+14)*SHU*Math.pow(Math.min(1,sh.sink),1.6);sh.vx*=0.98;sh.vz*=0.98;sh.x+=sh.vx*dt;sh.z+=sh.vz*dt;sh.dry=0;if(sh.sink>=1.05)setTimeout(()=>shipRemove(sh.id),0);return true}
  if(sh.held){const o=SHIPS.get(sh.held);if(!o||o.grap!==sh.id){sh.held=null}else{sh.vx=o.vx||0;sh.vz=o.vz||0;sh.dry=0;shipPullTick(o,sh,dt);return true}}
  if(!sh.pilot&&!sh.anc&&!sh.own){/* v195: statki AI omijają się szerokim łukiem */const f0=Math.sin(sh.ry),g0=Math.cos(sh.ry);for(const o of SHIPS.values()){if(o===sh)continue;const dx=o.x-sh.x,dz=o.z-sh.z,d=Math.hypot(dx,dz);if(d>110||d<1)continue;const ahead=(dx*f0+dz*g0)/d;if(ahead<-0.2)continue;const side=dx*g0-dz*f0;sh.ry+=(side>0?-1:1)*0.22*dt*(1-d/110)*(0.5+ahead)}return false}
  const V=shV(sh),c=sh.pilot?(sh.ctl||{th:0,tu:0}):{th:0,tu:0};let tv=sh.anc||sh.grap?0:[-1.4,0,2.6,4.6,7][(c.th|0)+1];
  /* przeszkody: ląd przed dziobem/za rufą */const Lm=V.len*SHU,f=Math.sin(sh.ry),g=Math.cos(sh.ry),fwd=(sh.v||0)>=0?1:-1;let blocked=false;
  for(const d of [Lm+4,Lm*0.5]){if(!deepAt(sh.x+f*d*fwd,sh.z+g*d*fwd)){blocked=true;break}}
  if(blocked&&Math.sign(tv||fwd)===fwd){if(Math.abs(sh.v||0)>2.8)shipHurt(sh,Math.abs(sh.v)*3.5);sh.v=0;tv=0}
  sh.v=(sh.v||0)+Math.max(-dt*0.9,Math.min(dt*(tv>(sh.v||0)?0.55:0.9),tv-(sh.v||0)));
  sh.tturn=sh.anc||sh.grap?0:(c.tu||0)*0.16*(0.25+0.75*Math.min(1,Math.abs(sh.v)/3));sh.turn=(sh.turn||0)+(sh.tturn-(sh.turn||0))*Math.min(1,dt*0.9);
  sh.dry=sh.turn*dt;sh.ry+=sh.dry;sh.vx=f*sh.v;sh.vz=g*sh.v;
  /* zderzenia z innymi statkami: taranowanie */for(const o of SHIPS.values()){if(o===sh||o.sink>0)continue;const Vo=shV(o),dd=Math.hypot(o.x-sh.x,o.z-sh.z);if(dd>(V.len+Vo.len)*SHU)continue;
    for(const t of [V.len-3,0,-V.len+4]){const px=sh.x+f*t*SHU+sh.vx*dt,pz=sh.z+g*t*SHU+sh.vz*dt,[lx,lz]=shipLocal(o,px,pz);if(Math.abs(lz)<Vo.len-2&&Math.abs(lx)<shipHW(Vo,lz)+1){
        const rel=Math.abs(sh.v);if(rel>1.6&&!(sh.ramT>0)){sh.ramT=1.2;shipHurt(o,rel*(t>0?7:3),sh);shipHurt(sh,rel*(t>0?1.5:3),o);toast(t>0?'Taranowanie!':'Zderzenie statków!','#ffb070');try{for(let k=0;k<14;k++)wakeEmit(px+(Math.random()-0.5)*4,pz+(Math.random()-0.5)*4,WATER+0.06,(Math.random()-0.5)*3,(Math.random()-0.5)*3,1.6,1,3.5,0.9)}catch(_){}}
        sh.v=-0.25*sh.v;sh.vx=f*sh.v;sh.vz=g*sh.v;break}}}
  sh.ramT=(sh.ramT||0)-dt;sh.x+=sh.vx*dt;sh.z+=sh.vz*dt;sh.helm=1;
  if(sh.grap){const o=SHIPS.get(sh.grap);if(!o||o.sink>0){sh.grap=null}else{o.held=sh.id}}
  return true}
/* holowanie zahaczonego statku burtą do burty */
function shipPullTick(a,b,dt){const Va=shV(a),Vb=shV(b),[lx]=shipLocal(a,b.x,b.z),side=Math.sign(lx||1);const gap=(shipHW(Va,0)+shipHW(Vb,0))*SHU+1.2;
  const c=Math.cos(a.ry),s=Math.sin(a.ry);const tx=a.x+c*side*gap,tz=a.z-s*side*gap;let dr=a.ry-b.ry;dr=Math.atan2(Math.sin(dr),Math.cos(dr));const flip=Math.abs(dr)>Math.PI/2;let tr=flip?a.ry+Math.PI:a.ry;let d2=tr-b.ry;d2=Math.atan2(Math.sin(d2),Math.cos(d2));
  const k=Math.min(1,dt*0.35);b.x+=(tx-b.x)*k;b.z+=(tz-b.z)*k;b.ry+=d2*k;b.dry=d2*k;a.plankOK=Math.hypot(tx-b.x,tz-b.z)<1.6&&Math.abs(d2)<0.06}

/* ---------- synchronizacja (host → klienci) ---------- */
function shipNetX(sh){const o={};if(sh.hp!=null&&sh.hp<sh.hpMax)o.h=Math.round(sh.hp);if(sh.sink>0)o.s=+sh.sink.toFixed(3);if(sh.own)o.o=sh.own;if(sh.pilot)o.p=sh.pilot;if(sh.anc)o.a=1;if(sh.grap)o.g=sh.grap;if(sh.plankOK)o.k=1;if(sh.cleared)o.c=1;if(sh.held)o.d=sh.held;return o}
function shipNetApply(sh,X){const V=shV(sh);sh.hpMax=sh.hpMax||Math.round(70+V.len*1.4);const h=X.h!=null?X.h:sh.hpMax;if(h!==sh.hp){sh.hp=h;try{shipDamageVis(sh)}catch(_){}}
  if(X.s>0){if(!(sh.sink>0)){sh.sink=X.s;sh.y0=WATER-V.low.wl*SHU;toast('Statek „'+SHIPT[sh.t].n+'” tonie!','#8fd0ff')}sh.sink=X.s;sh.y=sh.y0-(V.deckY-V.low.wl+14)*SHU*Math.pow(Math.min(1,sh.sink),1.6)}
  sh.own=X.o||null;sh.pilot=X.p||null;sh.anc=X.a||0;sh.grap=X.g||null;sh.plankOK=!!X.k;sh.cleared=X.c||0;sh.held=X.d||null}
FXH.shipctl=m=>{if(!isAuth())return;const sh=SHIPS.get(m.id);if(!sh||sh.pilot!==m.from)return;sh.ctl={th:m.th|0,tu:+m.tu||0};if(m.an!=null)sh.anc=m.an?1:0;if(m.gr!=null)shipGrapple(sh,!!m.gr)};
FXH.shiphelm=m=>{if(!isAuth())return;const sh=SHIPS.get(m.id);if(sh)shipHelmSet(sh,m.from,!!m.on)};
FXH.shove=m=>{if(m.to===NET.id&&player.v){player.v.x+=m.v[0];player.v.y=Math.max(player.v.y,m.v[1]);player.v.z+=m.v[2]}};

/* przejęcie steru: statek bez wrogiej załogi (pokonanej) albo własny */
function shipCanHelm(sh,pid){if(sh.sink>0)return false;if(sh.own&&sh.own!==pid)return false;if(sh.own===pid)return true;if(!sh.crewOn)return !!sh.cleared;for(const id of sh.crew||[]){const e=enemies.get(id);if(e&&e.st!==2&&!e.own)return false}return true}
function shipHelmSet(sh,pid,on){if(on){if(!shipCanHelm(sh,pid))return;for(const o of SHIPS.values())if(o!==sh&&o.own===pid){o.own=null;o.pilot=null;o.anc=1}
    if(!sh.own){sh.own=pid;sh.cleared=1;sh.prov=0;shipOwnCrew(sh)}sh.pilot=pid;sh.anc=0;sh.ctl={th:0,tu:0};sh.v=Math.hypot(sh.vx||0,sh.vz||0)}
  else if(sh.pilot===pid){sh.pilot=null;sh.ctl={th:0,tu:0}}}
/* własna załoga po przejęciu: marynarze pracujący na pokładzie */
function shipOwnCrew(sh){if(!isAuth())return;const V=shV(sh);for(const id of sh.crew||[]){const e=enemies.get(id);if(e&&e.st!==2)removeEnemy(id,true)}sh.crew=[];
  const pts=V.crew.slice(0,4);for(const [x,z] of pts){const [wx,wz]=shipWorld(sh,x,z);const e=makeE('marynarz',Math.max(1,sh.lvl||1),false,wx,sh.y+V.deckY*SHU+0.03,wz,{ship:sh.id,slx:x,slz:z,sly:V.deckY,shx:x,shz:z,shy:V.deckY,own:1});sh.crew.push(e.id)}sh.crewOn=1;
  toast('Statek „'+SHIPT[sh.t].n+'” jest twój — nowa załoga wchodzi na pokład','#9fe870')}
/* haki abordażowe */
function shipGrapple(sh,on){if(!on){const o=sh.grap&&SHIPS.get(sh.grap);if(o)o.held=null;sh.grap=null;sh.plankOK=false;return}
  let best=null,bd=1e9;const V=shV(sh);for(const o of SHIPS.values()){if(o===sh||o.sink>0)continue;const Vo=shV(o),dd=Math.hypot(o.x-sh.x,o.z-sh.z),lim=(V.bw+Vo.bw)*SHU+16;if(dd<lim&&dd<bd){bd=dd;best=o}}
  if(!best){if(isAuth())toast('Żaden statek nie jest w zasięgu haków','#ffb070');return}sh.grap=best.id;best.held=sh.id;sh.v=0;sfx('swing');
  if(SHIPT[best.t].crew==='marynarz'&&!best.own)best.prov=1;toast('Haki abordażowe! Przyciągamy „'+SHIPT[best.t].n+'”','#ffd34d')}

/* ---------- kładki: między zahaczonymi statkami i trap na brzeg z zakotwiczonego statku ---------- */
const PLANKS=[];const PLKM=new THREE.MeshLambertMaterial({color:0x7a5634});
function plankEnds(){const L=[];for(const sh of SHIPS.values()){if(sh.sink>0)continue;const V=shV(sh);
    if(sh.grap&&sh.plankOK){const o=SHIPS.get(sh.grap);if(o&&!(o.sink>0)){const Vo=shV(o),[ox]=shipLocal(sh,o.x,o.z),side=Math.sign(ox||1);for(const z of [V.len*0.12,-V.len*0.22]){const hw=shipHW(V,z),[ax,az]=shipWorld(sh,side*(hw-1.6),z),ay=sh.y+shipTop(V,z)*SHU+0.05;
        const [olx,olz]=shipLocal(o,ax,az),ohw=shipHW(Vo,olz),[bx,bz]=shipWorld(o,Math.sign(olx||-side)*(ohw-1.6),olz),by=o.y+shipTop(Vo,olz)*SHU+0.05;L.push([ax,ay,az,bx,by,bz])}}}
    if(sh.anc&&sh.own){/* trap na brzeg: szukamy lądu z boku statku */for(const side of [1,-1]){const hw=shipHW(V,0),[ax,az]=shipWorld(sh,side*(hw-1.6),0),ay=sh.y+shipTop(V,0)*SHU+0.05,c=Math.cos(sh.ry),s=Math.sin(sh.ry);
        for(let d=2;d<=16;d+=1){const x=ax+c*side*d,z=az-s*side*d;let h=colAt(x,z);if(h===null||h<WATER-0.3){/* v197: pomost w porcie też jest brzegiem */try{const vg=villageGround(x,z,ay+2);if(vg!==null&&vg>=WATER-0.3&&vg<ay+1)h=vg}catch(_){}}if(h!==null&&h>=WATER-0.3){L.push([ax,ay,az,x,h+0.05,z]);break}}if(L.length&&L[L.length-1][0]===ax)break}}}
  return L}
function plankTick(){const L=plankEnds();while(PLANKS.length<L.length){const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),PLKM);m.castShadow=true;m.receiveShadow=true;scene.add(m);PLANKS.push({m})}
  for(let i=0;i<PLANKS.length;i++){const P=PLANKS[i],e=L[i];if(!e){P.m.visible=false;P.e=null;continue}P.e=e;const dx=e[3]-e[0],dy=e[4]-e[1],dz=e[5]-e[2],len=Math.hypot(dx,dy,dz);P.m.visible=true;P.m.position.set((e[0]+e[3])/2,(e[1]+e[4])/2-0.08,(e[2]+e[5])/2);
    P.m.rotation.order='YXZ';P.m.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0);P.m.scale.set(1.5,0.16,len)}}
function plankGround(x,z,y){let b=null;for(const P of PLANKS){const e=P.e;if(!e)continue;const dx=e[3]-e[0],dz=e[5]-e[2],l2=dx*dx+dz*dz||1,t=((x-e[0])*dx+(z-e[2])*dz)/l2;if(t<-0.02||t>1.02)continue;const px=e[0]+dx*t,pz=e[2]+dz*t;if(Math.hypot(x-px,z-pz)>0.8)continue;
    const h=e[1]+(e[4]-e[1])*Math.max(0,Math.min(1,t))+0.03;if(h<=y+1.2&&(b===null||h>b))b=h}return b}
{const _sg=structGround;structGround=function(x,z,y){const b=_sg(x,z,y);if(!PLANKS.length)return b;const p=plankGround(x,z,y);return p!==null&&(b===null||p>b)?p:b}}
/* liny haków między burtami */
const GRL=[];function grappleRopesTick(){const L=[];for(const sh of SHIPS.values())if(sh.grap&&!(sh.sink>0)){const o=SHIPS.get(sh.grap);if(!o)continue;const V=shV(sh),Vo=shV(o),[ox]=shipLocal(sh,o.x,o.z),side=Math.sign(ox||1);
    for(const z of [V.len*0.45,0,-V.len*0.45]){const hw=shipHW(V,z),[ax,az]=shipWorld(sh,side*hw,z),ay=sh.y+shipTop(V,z)*SHU+0.6,[olx,olz]=shipLocal(o,ax,az),[bx,bz]=shipWorld(o,Math.sign(olx||-side)*shipHW(Vo,olz),olz),by=o.y+shipTop(Vo,olz)*SHU+0.6;L.push([ax,ay,az,bx,by,bz])}}
  while(GRL.length<L.length){const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),SHX_ROPE);scene.add(m);GRL.push(m)}
  for(let i=0;i<GRL.length;i++){const m=GRL[i],e=L[i];if(!e){m.visible=false;continue}const dx=e[3]-e[0],dy=e[4]-e[1],dz=e[5]-e[2],len=Math.hypot(dx,dy,dz);m.visible=true;m.position.set((e[0]+e[3])/2,(e[1]+e[4])/2,(e[2]+e[5])/2);m.rotation.order='YXZ';m.rotation.set(-Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(dx,dz),0);m.scale.set(0.07,0.07,len)}}

/* ---------- ładownia: łup czeka w skrzyni na dolnym pokładzie ---------- */
const SHIPHOLD=new Map();
function shipHoldStash(id,L){SHIPHOLD.set(id,L);toast('Abordaż udany! Łup z „'+L.n+'” czeka w skrzyni w ładowni.','#ffd34d');sfx('coin')}
function shipHoldOpen(sh){const L=SHIPHOLD.get(sh.id),cid='ship_'+sh.id;W.chestLoot=W.chestLoot||{};if(L&&!W.chestLoot[cid]){W.chestLoot[cid]={gold:L.gold,pot:L.pot||0,food:0,items:L.items.slice()};gainXp(L.xp||0);SHIPHOLD.delete(sh.id)}
  if(!W.chestLoot[cid])W.chestLoot[cid]={gold:0,pot:0,food:0,items:[]};sfx('open');chestUiOpen(cid,'Ładownia: '+SHIPT[sh.t].n)}

/* ---------- łucznicy na kasztelach ---------- */
EDEF.lucznik_p={...EDEF.pirat,n:'Pirat łucznik',hp:52,dmg:10,ranged:{rng:30,proj:'arrow',cd:2.3}};
function crewArcher(e,sh,V,dt,pl){if(!(SHIPT[sh.t].crew!=='marynarz'||sh.prov)||sh.own)return false;e.acd=(e.acd||1.5)-dt;let tg=null,td=1e9;
  for(const p of pl){if(p.dead||p.stl)continue;const d=Math.hypot(p.p.x-e.p.x,p.p.z-e.p.z);if(d<td&&d<31&&d>4){td=d;tg=p}}if(!tg){if(e.post&&(!e.job||e.job.w!==e.post)){if(e.job&&e.job.i>=0&&sh.jobs)sh.jobs.delete(e.job.i);e.job={i:-1,w:e.post,t:0,age:0,dur:20}}return false}
  e.ry=Math.atan2(tg.p.x-e.p.x,tg.p.z-e.p.z);e.st=e.acd<0.4?1:0;if(e.acd<=0){e.losT=0;let ok=true;try{ok=losClear(e,tg)}catch(_){}e.acd=ok?EDEF[e.t].ranged.cd*(0.8+Math.random()*0.5):0.6;if(ok){try{enemyShoot(e,tg,'arrow',Math.round(eDmg(e)*0.8))}catch(_){}sfx('bow',0.4)}}return true}

/* ---------- załoga w walce: ranni wycofują się, przegrywający skaczą za burtę, spychanie z relingu ---------- */
function crewMorale(e,sh,V,dt,tg,hostile){if(!hostile||e.own)return false;const cap=/^(kapitan|oficer)/.test(e.t);
  if(!cap&&e.hp<e.max*0.28&&!e.retT&&!e.flee){e.retT=7;const cs=V.cst.find(c=>c.stern)||V.cst[0];if(cs){if(e.job&&e.job.i>=0&&sh.jobs)sh.jobs.delete(e.job.i);e.job={i:-1,w:{x:(Math.random()-0.5)*cs.xh,z:(cs.z0+cs.z1)/2,y:cs.top,a:null},t:0,age:0,dur:5}}}
  if(e.retT>0){e.retT-=dt;if(e.retT<=0)e.retT=-1;return true}
  if(!cap&&!e.flee&&sh.killed&&(e.mT=(e.mT||0)-dt)<=0){e.mT=2;let al=0,n=0;for(const id of sh.crew){const o=enemies.get(id);n++;if(o&&o.st!==2)al++}if(al<=Math.max(1,Math.floor(n/3))&&Math.random()<0.35){e.flee=1;const side=e.slx>=0?1:-1;if(e.job&&e.job.i>=0&&sh.jobs)sh.jobs.delete(e.job.i);e.job={i:-1,w:{x:side*(shipHW(V,e.slz)-3.3),z:e.slz,y:V.low.dk,a:null},t:0,age:0,dur:0.2};toast(EDEF[e.t].n+' skacze za burtę!','#9fd0ff')}}
  if(e.flee){if(!e.job||e.job.i>=0||e.job.w.y!==V.low.dk){const side=e.slx>=0?1:-1;e.job={i:-1,w:{x:side*(shipHW(V,e.slz)-3.3),z:e.slz,y:V.low.dk,a:null},t:0,age:0,dur:99}}
    if(Math.hypot(e.job.w.x-e.slx,e.job.w.z-e.slz)<1.8&&Math.abs(e.sly-V.low.dk)<1.2){e.jmp={t:0,side:Math.sign(e.slx||1),x0:e.slx,y0:e.sly}}return true}
  return false}
function crewJumpTick(e,sh,V,dt){const J=e.jmp;J.t+=dt;if(J.t<0){const [wx,wz]=shipWorld(sh,e.slx,e.slz);e.p.set(wx,sh.y+e.sly*SHU+0.03,wz);return}const k=Math.min(1,J.t/1.1),hw=shipHW(V,e.slz);
  e.slx=J.x0+(J.side*(hw+5)-J.x0)*k;const top=shipTop(V,e.slz)+1.5;e.sly=k<0.4?J.y0+(top-J.y0)*(k/0.4):top+(V.low.wl-3-top)*((k-0.4)/0.6);e.st=0;e.speed=0;
  const [wx,wz]=shipWorld(sh,e.slx,e.slz);e.p.set(wx,sh.y+e.sly*SHU,wz);e.ry=sh.ry+(J.side>0?Math.PI/2:-Math.PI/2);
  if(k>=1){try{for(let i=0;i<10;i++)wakeEmit(wx+(Math.random()-0.5)*2,wz+(Math.random()-0.5)*2,WATER+0.06,(Math.random()-0.5)*2,(Math.random()-0.5)*2,1.4,0.6,2.4,0.9);sfx('splash')}catch(_){}
    if(J.dead){e.hp=0}removeEnemy(e.id,true)}}
function crewShove(e,sh,V,tg){const [px,pz]=shipLocal(sh,tg.p.x,tg.p.z),py=(tg.p.y-sh.y)/SHU;if(py<shipTop(V,pz)-0.7||Math.abs(px)<shipHW(V,pz)-3.2)return;
  const side=Math.sign(px||1),c=Math.cos(sh.ry),s=Math.sin(sh.ry),v=[c*side*7,4.5,-s*side*7];if(tg.id===NET.id){if(player.v){player.v.x+=v[0];player.v.y=Math.max(player.v.y,v[1]);player.v.z+=v[2]}toast('Zepchnięty z relingu!','#ff8a7a')}else sendFx({k:'shove',to:tg.id,v})}

/* ---------- tik dodatków jednego statku: wiosła, żagle, flagi, kotwica, skrzynia, LOD, własna załoga ---------- */
function shipExtrasTick(sh,V,g,T,dt,dd){const X=g.userData.x,sp=Math.hypot(sh.vx||0,sh.vz||0);if(!X)return;
  if(dd<320)shipSailAnim2(sh,g.userData.sail,T,sp,dd);
  if(g.userData.flag){g.userData.flag.visible=dd<260;if(dd<200)shipFlagAnim(g.userData.flag.geometry,T,sp)}
  if(g.userData.rope)g.userData.rope.visible=dd<190;
  if(X.oars.length){const vis=dd<240;const row=sp>0.6&&!(sh.sink>0);sh.rowK=(sh.rowK||0)+((row?1:0)-(sh.rowK||0))*Math.min(1,dt*0.8);sh.rowR=(sh.rowR||0)+(Math.min(1.1,0.35+sp*0.09)-(sh.rowR||0))*Math.min(1,dt*0.5);sh.rowP=((sh.rowP||0)+dt*sh.rowR*Math.max(0.15,sh.rowK))%1000;const ph=sh.rowP*Math.PI*2;
    for(const o of X.oars){o.visible=vis;if(!vis)continue;const u=o.userData,q=ph,sw=Math.sin(q)*0.32*sh.rowK;const lift=0.5-0.5*Math.cos(q);const dip=u.dip0-0.17*lift*lift;const rest=-0.1;
      o.rotation.y=(u.side>0?0:Math.PI)+sw*u.side;o.rotation.z=-(rest+(dip-rest)*sh.rowK)}}
  if(X.anchor)X.anchor.visible=!!sh.anc&&dd<260;
  if(X.chest)X.chest.visible=!!(sh.cleared||sh.own)&&dd<160&&!(sh.sink>0);
  if(isAuth()&&sh.own&&!sh.crewOn)shipOwnCrew(sh)}

/* ---------- gracz: ster, skrzynia, sterowanie klawiaturą ---------- */
let PILOT=null,SHPCT=0,SHIPX_PR=null;const PKEY=new Set();
function shipPromptEl(){let el=$('shipprompt');if(!el){el=document.createElement('div');el.id='shipprompt';el.style.cssText='position:fixed;left:50%;bottom:132px;transform:translateX(-50%);background:rgba(20,14,8,.78);color:#f3e6c8;padding:7px 14px;border-radius:8px;font:13px system-ui,sans-serif;z-index:30;pointer-events:none;border:1px solid rgba(201,162,74,.5);text-align:center;max-width:90vw';el.hidden=true;document.body.appendChild(el)}return el}
function shipNearHelm(){for(const sh of SHIPS.values()){if(sh.sink>0)continue;const dd=Math.hypot(sh.x-player.p.x,sh.z-player.p.z);if(dd>110)continue;const V=shV(sh),h=shipHelmPos(V),[lx,lz]=shipLocal(sh,player.p.x,player.p.z),ly=(player.p.y-sh.y)/SHU;
    if(Math.hypot(lx-h[0],lz-h[1])<4.2&&Math.abs(ly-h[2])<1.8)return sh}return null}
function shipNearChest(){for(const sh of SHIPS.values()){if(sh.sink>0||!(sh.cleared||sh.own))continue;const dd=Math.hypot(sh.x-player.p.x,sh.z-player.p.z);if(dd>110)continue;const V=shV(sh),c=shipChestPos(V),[lx,lz]=shipLocal(sh,player.p.x,player.p.z),ly=(player.p.y-sh.y)/SHU;
    if(Math.hypot(lx-c[0],lz-c[1])<4&&Math.abs(ly-c[2])<1.8)return sh}return null}
function shipPilotReq(sh,on){if(isAuth())shipHelmSet(sh,NET.id,on);else{sendFx({k:'shiphelm',id:sh.id,on:on?1:0});if(on){sh.pilot=NET.id;sh.own=sh.own||NET.id}else sh.pilot=null}
  if(on){PILOT=sh.id;try{keys.clear()}catch(_){}PKEY.clear();toast('Przejmujesz ster: W/S – żagle, A/D – kurs, Z – kotwica, G – haki abordażowe, F – puść ster','#ffd34d')}else PILOT=null}
function shipCtlSend(sh,extra){const th=sh._th|0,tu=(PKEY.has('KeyD')?1:0)-(PKEY.has('KeyA')?1:0);if(isAuth()){sh.ctl={th,tu};if(extra){if(extra.an!=null)sh.anc=extra.an;if(extra.gr!=null)shipGrapple(sh,!!extra.gr)}}else sendFx({k:'shipctl',id:sh.id,th,tu,...(extra||{})})}
addEventListener('keydown',e=>{if(uiOpen()||dlg||P2.dead||(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)))return;
  if(PILOT){const sh=SHIPS.get(PILOT);if(!sh){PILOT=null;return}const c=e.code;
    if(['KeyW','KeyS','KeyA','KeyD','KeyZ','KeyG','KeyF','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(c)){e.stopImmediatePropagation();e.preventDefault();const cc={ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD'}[c]||c;if(e.repeat&&cc!=='KeyA'&&cc!=='KeyD')return;PKEY.add(cc);
      if(cc==='KeyW'){sh._th=Math.min(3,(sh._th|0)+1);toast(['Cała wstecz','Stop','Wolno','Pół żagla','Pełne żagle'][sh._th+1],'#f3e6c8');shipCtlSend(sh,{an:0})}
      else if(cc==='KeyS'){sh._th=Math.max(-1,(sh._th|0)-1);toast(['Cała wstecz (wiosła)','Stop','Wolno','Pół żagla','Pełne żagle'][sh._th+1],'#f3e6c8');shipCtlSend(sh)}
      else if(cc==='KeyZ'){const an=sh.anc?0:1;sh.anc=an;if(an)sh._th=0;toast(an?'Kotwica rzucona':'Kotwica podniesiona','#f3e6c8');sfx(an?'splash':'swing');shipCtlSend(sh,{an})}
      else if(cc==='KeyG'){const gr=sh.grap?0:1;shipCtlSend(sh,{gr});if(!gr)toast('Haki odczepione','#f3e6c8')}
      else if(cc==='KeyF'){shipPilotReq(sh,false);toast('Puszczasz ster','#f3e6c8')}
      else shipCtlSend(sh)}return}
  if(e.code==='KeyF'&&!e.repeat&&!CLIMB&&!SHIPB){const h=shipNearHelm();if(h&&shipCanHelm(h,NET.id)){e.stopImmediatePropagation();e.preventDefault();shipPilotReq(h,true);return}
    const c=shipNearChest();if(c){e.stopImmediatePropagation();e.preventDefault();shipHoldOpen(c);return}}},true);
addEventListener('keyup',e=>{if(!PILOT)return;const cc={ArrowLeft:'KeyA',ArrowRight:'KeyD'}[e.code]||e.code;if(PKEY.has(cc)){PKEY.delete(cc);if(cc==='KeyA'||cc==='KeyD'){const sh=SHIPS.get(PILOT);if(sh)shipCtlSend(sh)}}},true);
function shipPlayerTick(dt){const el=shipPromptEl();
  if(PILOT){const sh=SHIPS.get(PILOT);if(!sh||sh.sink>0||P2.dead||(sh.pilot&&sh.pilot!==NET.id)){PILOT=null;el.hidden=true;return}
    /* gracz stoi przy kole sterowym */const V=shV(sh),h=shipHelmPos(V),[wx,wz]=shipWorld(sh,h[0],h[1]);player.p.x=wx;player.p.z=wz;player.p.y=sh.y+h[2]*SHU+0.03;if(player.v)player.v.set(0,0,0);
    SHPCT-=dt;if(SHPCT<=0){SHPCT=0.25;shipCtlSend(sh)}const sp=Math.hypot(sh.vx||0,sh.vz||0);
    el.hidden=false;el.innerHTML='<b>'+esc(SHIPT[sh.t].n)+'</b> · '+(['wstecz','stop','wolno','pół żagla','pełne żagle'][(sh._th|0)+1])+' · '+(sp*3.6).toFixed(0)+' km/h · kadłub '+Math.round(100*(sh.hp??1)/(sh.hpMax||1))+'%'+(sh.anc?' · ⚓':'')+(sh.grap?' · haki':'')+'<br><kbd>W</kbd>/<kbd>S</kbd> żagle · <kbd>A</kbd>/<kbd>D</kbd> kurs · <kbd>Z</kbd> kotwica · <kbd>G</kbd> haki · <kbd>F</kbd> puść ster';return}
  if(P2.dead||CLIMB||SHIPB||dlg){el.hidden=true;return}const h=shipNearHelm();
  if(h&&shipCanHelm(h,NET.id)){el.hidden=false;el.innerHTML='<kbd>F</kbd> Przejmij ster: <b>'+esc(SHIPT[h.t].n)+'</b>';return}
  const c=shipNearChest();if(c){el.hidden=false;el.innerHTML='<kbd>F</kbd> Przeszukaj ładownię';return}el.hidden=true}

/* ---------- dźwięki statków: szum wody przy burcie, skrzypienie, łopot żagli ---------- */
const SHSND={src:null,g:null,f:null,cr:0,fl:0};
function shipSoundTick(dt){if(!AUD.on||!AUD.ctx)return;const C=AUD.ctx;let best=null,bd=60;for(const sh of SHIPS.values()){const d=Math.hypot(sh.x-player.p.x,sh.z-player.p.z);if(d<bd){bd=d;best=sh}}
  if(!SHSND.src){try{const s=C.createBufferSource();s.buffer=AUD.noise;s.loop=true;const f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=600;const g=C.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(AUD.amb||AUD.fx);s.start();Object.assign(SHSND,{src:s,g,f})}catch(_){return}}
  const sp=best?Math.hypot(best.vx||0,best.vz||0):0,near=best?Math.max(0,1-bd/60):0,vol=near*Math.min(1,0.15+sp/6)*0.16;SHSND.g.gain.setTargetAtTime(vol,C.currentTime,0.4);SHSND.f.frequency.setTargetAtTime(380+sp*90,C.currentTime,0.5);
  if(!best||bd>40)return;const t=C.currentTime;const on=(()=>{const V=shV(best),[lx,lz]=shipLocal(best,player.p.x,player.p.z);return Math.abs(lx)<V.bw&&Math.abs(lz)<V.len})();
  SHSND.cr-=dt;if(SHSND.cr<=0){SHSND.cr=(on?2.5:5)+Math.random()*5;try{const f0=140+Math.random()*120;tn(t,0.5+Math.random()*0.5,f0,f0*(0.75+Math.random()*0.2),'sawtooth',0.012*(on?1:0.5),AUD.amb||AUD.fx,0.08);nz(t,0.45,700,300,6,0.02*(on?1:0.5),'bandpass',AUD.amb||AUD.fx)}catch(_){}}
  SHSND.fl-=dt;if(SHSND.fl<=0){SHSND.fl=sp<1?0.5+Math.random()*0.6:2+Math.random()*3;try{nz(t,0.18,320,140,1.2,(sp<1?0.035:0.015)*near,'lowpass',AUD.amb||AUD.fx)}catch(_){}}}

/* ---------- główny tik dodatków ---------- */
TICKS.push(dt=>{if(SPC)return;try{shipPlayerTick(dt)}catch(err){if(!window.__spw){window.__spw=1;console.warn('ster',err)}}try{plankTick();grappleRopesTick()}catch(_){}try{shipSoundTick(dt)}catch(_){}});

/* ---------- v197: abordaż wroga po kładkach — załoga zahaczonego statku przechodzi na statek gracza ---------- */
function crewBoard(e,sh,V,dt){if(/^(kapitan|oficer)/.test(e.t)||EDEF[e.t].ranged)return false;const g=SHIPS.get(sh.held);if(!g||g.grap!==sh.id||!g.plankOK||g.sink>0)return false;
  const Vg=shV(g);let on=false;for(const p of playersList()){if(p.dead)continue;const [lx,lz]=shipLocal(g,p.p.x,p.p.z),ly=(p.p.y-g.y)/SHU;if(Math.abs(lx)<shipHW(Vg,lz)+0.5&&Math.abs(lz)<Vg.len&&ly>Vg.low.lf-1){on=true;break}}if(!on)return false;
  let n=0;for(const id of sh.crew){const o=enemies.get(id);if(o&&(o.brdX||o.brdGo))n++}if(n>=3&&!e.brdGo)return false;
  const E=plankEnds().filter(q=>{const [l1]=shipLocal(sh,q[3],q[5]);return Math.abs(l1)<V.bw+4});if(!E.length)return false;
  let best=null,bd=1e9;for(const q of E){const [blx,blz]=shipLocal(sh,q[3],q[5]);const d=Math.hypot(blx-e.slx,blz-e.slz);if(d<bd){bd=d;best=q}}
  const [blx,blz]=shipLocal(sh,best[3],best[5]),side=Math.sign(blx||1),tx=side*(shipHW(V,blz)-3.4);e.brdGo=1;
  if(!e.job||e.job.i>=0||Math.abs(e.job.w.x-tx)>0.5||Math.abs(e.job.w.z-blz)>0.5){if(e.job&&e.job.i>=0&&sh.jobs)sh.jobs.delete(e.job.i);e.job={i:-1,w:{x:tx,z:blz,y:V.low.dk,a:null},t:0,age:0,dur:99}}
  if(Math.hypot(tx-e.slx,blz-e.slz)<1.8&&Math.abs(e.sly-V.low.dk)<1.2){const [alx,alz]=shipLocal(g,best[0],best[2]),as=Math.sign(alx||1),[ix,iz]=shipWorld(g,as*(shipHW(Vg,alz)-3.4),alz);
    e.brdX={t:0,g:g.id,P:[[e.p.x,e.p.y,e.p.z],[best[3],best[4]+0.05,best[5]],[best[0],best[1]+0.05,best[2]],[ix,g.y+Vg.low.dk*SHU+0.03,iz]]};e.job=null;e.brdGo=0}
  return true}
function crewCrossTick(e,dt){const B=e.brdX,g=SHIPS.get(B.g);if(!g){e.brdX=null;return}B.t+=dt;const seg=Math.min(2,Math.floor(B.t/0.75)),k=Math.min(1,(B.t-seg*0.75)/0.75),a=B.P[seg],b=B.P[seg+1];
  const x=a[0]+(b[0]-a[0])*k,z=a[2]+(b[2]-a[2])*k,y=a[1]+(b[1]-a[1])*k+(seg!==1?Math.sin(k*Math.PI)*0.5:0);e.p.set(x,y,z);e.ry=Math.atan2(b[0]-a[0],b[2]-a[2]);e.speed=4;e.st=0;
  if(B.t>=2.25){const Vg=shV(g),[lx,lz]=shipLocal(g,x,z);e.ship=g.id;e.slx=lx;e.slz=lz;e.sly=Vg.low.dk;e.brd=1;e.brdX=null;e.nav=null;e.navLink=null;e.navClimb=0;e._wp=null;e.job=null;toast(EDEF[e.t].n+' wdziera się na twój pokład!','#ff8a7a')}}
