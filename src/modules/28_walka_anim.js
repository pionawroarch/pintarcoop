// ===== v165: chwyt broni w ciosach — nadgarstek prowadzi ostrze (zamach: broń odchylona do tyłu, uderzenie: ostrze przedłuża ramię w kierunku ciosu) =====
function wristTh(u,kind,combo,k){
  const spear=u.wkey&&/^(wlocznia|halabarda)/.test(u.wkey);
  if(spear){if(combo===2){const w=ease(k/0.42),st=ease((k-0.42)/0.2),rc=ease((k-0.7)/0.3);return L3(L3(0.2,-0.3,w),0.9,st)*(1-rc)}
    const w=ease(k/0.34),st=ease((k-0.34)/0.14),rc=ease((k-0.62)/0.38);return L3(L3(0.3,0.9,w),1.45,st)*(1-rc)}
  if(kind==='dagger'){const w=ease(k/0.3),st=ease((k-0.3)/0.22),rc=ease((k-0.6)/0.4);return L3(L3(0,0.5,w),1.35,st)*(1-rc)}
  if(combo===3){const w=ease(k/0.22),rc=ease((k-0.78)/0.22);return 1.25*w*(1-rc)}
  const ws=u.two?0.42:0.36,se=u.two?0.62:0.58,w=ease(k/ws),st=ease((k-ws)/(se-ws)),rc=ease((k-0.72)/0.28);
  return L3(L3(0,u.two?0.45:-0.45,w),1.25,st)*(1-rc)}
{const _ac=animCombat;animCombat=function(g,kind,combo,k){_ac(g,kind,combo,k);const u=g.userData;if(!u||!u.wm||u._kb)return;if(kind!=='melee'&&kind!=='fist'&&kind!=='dagger')return;
  const th=wristTh(u,kind,combo,k);wmPivot(u.wm,th,0);if(u.wm2&&kind==='dagger')wmPivot(u.wm2,th,0)}}
// moment trafienia zgrany z animacją: obrażenia w chwili, gdy ostrze dochodzi do celu (a nie zawsze w 42% ruchu)
function atkImpact(u,kind,combo){if(kind==='dagger'||kind==='fist')return 0.4;
  const spear=u.wkey&&/^(wlocznia|halabarda)/.test(u.wkey);if(spear&&combo!==3)return combo===2?0.52:0.42;
  if(u.two){if(combo<2&&u.avar)return u.avar===1?0.52:0.5;return combo===2?0.58:combo===3?0.45:0.5}
  if(combo<2&&u.avar)return u.avar===1?0.4:0.47;return combo===2?0.52:combo===3?0.42:0.47}

// ===== v165: jazda na oswojonych stworzeniach — każdy zwierzak/stwór (poza drobnymi, wodnymi i człekokształtnymi) może nieść jeźdźca; małe rosną pod siodło =====
function petRideEnd(){if(!PET)return;if(PET.rideSc){PET.m.scale.multiplyScalar(1/PET.rideSc);PET.rideSc=0}PET.seat=0}
function petRideFit(){if(!PET||!PET.m)return 0;const t=PET.t,d=EDEF[t];if(!d||d.sea||d.swim||NOMOUNT.has(t)||(typeof HUM!=='undefined'&&HUM[t]))return 0;
  const h=mountH(t,PET.m);if(h){PET.seat=h;return 1}
  let raw=0;try{const B=hbLocal(PET.m);if(B)raw=(B[4]-B[1])*(PET.m.scale?PET.m.scale.y:1)}catch(_){}if(raw<0.28)return 0;
  const f=Math.min(3.4,1.25/raw);PET.rideSc=f;PET.m.scale.multiplyScalar(f);PET.seat=Math.max(0.6,raw*f*0.74);return 1}
toggleMount=function(){
  if(VH.mode===3){VH.mode=0;petRideEnd();player.p.y+=0.1;return}
  if(VH.mode!==0||P2.dead)return;if(!PET)return toast('Nie masz przy sobie oswojonego zwierzaka (P — kompani, T — oswajanie).','#ff8a7a');
  const pd=petDef();if(pd&&pd.down>Date.now())return toast((pd.name||'Zwierzak')+' jest ranny — nie da się na nim jechać.','#ff8a7a');
  if(player.swim)return toast('Nie w wodzie','#ff8a7a');
  if(!petRideFit())return toast('Na tym zwierzaku nie da się jeździć','#ff8a7a');
  VH.mode=3;PET.p.copy(player.p);sfx('neigh',0.4);toast((pd&&pd.name||EDEF[PET.t].n)+' — jazda wierzchem · Shift: galop · R: zsiadasz','#cfe8ff')};
TICKS.push(()=>{if(PET&&PET.rideSc&&VH.mode!==3)petRideEnd()});
// v166: topory dwuręczne trzymane bliżej ostrza (dłoń wyżej na stylisku, koniec trzonka wystaje za dłonią)
const WSHIFT={'topor|dwureczny':-0.55};
{const _sw=setWeapon;setWeapon=function(g,base,rar,vr,lk,sd){_sw.apply(this,arguments);const u=g&&g.userData;if(!u||!u.wm||u._wsh===u.wm)return;u._wsh=u.wm;
  let v=vr;if(base&&!v&&WEAPV[base]){const d=WEAPV[base].find(x=>x[2]===1&&x[3]===1)||WEAPV[base][0];v=d[0]}const dz=WSHIFT[base+'|'+v];if(!dz)return;
  const gg=u.wm.geometry.clone();gg.translate(0,0,dz);gg.userData={...(u.wm.geometry.userData||{})};u.wm.geometry=gg;for(const c of u.wm.children)c.position.z+=dz;u.ikGrip=null;u.ikB=null}}
// v167: ciosy z obrotem — obraca się cała postać (tułów z nogami), a nie sam tułów na nieruchomych biodrach
{const _ac2=animCombat;animCombat=function(g,kind,combo,k){_ac2(g,kind,combo,k);const u=g.userData;if(!u||!u.mir||!u.torso)return;
  const spear=u.wkey&&/^(wlocznia|halabarda)/.test(u.wkey);
  if(combo===3&&(kind==='melee'||kind==='fist')&&!(spear&&combo!==3)){const ty=u.torso.rotation.y;u.mir.rotation.y=-ty;u.torso.rotation.y=0.18*Math.sin(Math.min(1,k)*Math.PI);
    const st=Math.sin(Math.min(1,k/0.8)*Math.PI*3);if(u.ll){u.ll.rotation.x=-0.35*Math.max(0,st)-0.2;u.rl.rotation.x=0.35*Math.max(0,-st)-0.05}}else u.mir.rotation.y=0}}
{const _ach=animChar;animChar=function(g,speed,dt,air,swim){const u=g&&g.userData;if(u&&u.mir&&u.mir.rotation.y)u.mir.rotation.y=0;return _ach.apply(this,arguments)}}
// v168: strzał z kuszy oburącz — kolba przy barku na wysokości twarzy, prawa dłoń na spuście, lewa podtrzymuje łoże z przodu; odrzut i przeładowanie (kusza w dół, lewa ręka naciąga cięciwę)
function crossbowPose(g,k){const u=g.userData,T=u.torso;if(!u.wm)return;
  const up=ease(k/0.2),fire=k>=0.42?Math.exp(-(k-0.42)*22):0,rl=k>0.55?Math.sin(Math.min(1,(k-0.55)/0.42)*Math.PI):0,sw=k<0.42?Math.sin(k*30)*0.01:0;
  let rax=L3(-0.3,-0.95,up)-fire*0.35+sw,raz=L3(-0.1,-0.6,up),rex=L3(-0.6,-0.65,up),lax=L3(-0.5,-1.65,up)-fire*0.3-sw,laz=L3(0.3,0.85,up),lex=L3(-0.6,-0.4,up),piv=L3(0.6,1.5,up)+fire*0.25;
  if(rl>0){rax=L3(rax,-0.35,rl);raz=L3(raz,-0.3,rl);rex=L3(rex,-0.9,rl);piv=L3(piv,2.6,rl);lax=L3(lax,-0.9,rl);laz=L3(laz,0.6,rl);lex=L3(lex,-1.4,rl)}
  u.ra.rotation.set(rax,0,raz);u.re.rotation.x=rex;u.la.rotation.set(lax,0,laz);u.le.rotation.x=lex;u._kb=1;u.ikOff=true;wmPivot(u.wm,piv,-fire*0.05);
  T.rotation.set(-fire*0.1+rl*0.3,0,0);if(u.head)u.head.rotation.set(0.1*up-fire*0.06+rl*0.25,-0.08*up,0);if(u.ll){u.ll.rotation.x=-0.15*up-rl*0.25;u.rl.rotation.x=0.1*up+fire*0.08}}
{const _ac3=animCombat;animCombat=function(g,kind,combo,k){const u=g&&g.userData;if(kind==='staff'&&u&&u.wkey&&u.wkey.startsWith('kusza')){crossbowPose(g,k);return}return _ac3(g,kind,combo,k)}}
