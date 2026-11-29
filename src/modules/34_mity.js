/* =================== v214: MITY — 5 biomów mitologicznych, ich stwory i bossowie =================== */
/* 84 Nawia (słowiańska kraina umarłych), 85 Popielne Pole Muspelheimu, 86 Las Tysiąca Bram, 87 Dolina Królów, 88 Martwa Gwiazda */
function myDefine(){if(EDEF.weles&&EDEF.obserwator)return;
  const Z=0.252,K='#060303',BONE='#e4dcc4',GOLD='#d8a830',GOLD2='#a87a1a';
  const EY=(gl,o={})=>{const y=o.y??0.305,s=o.s??1,x=o.x??0.11,L=[];for(const g of [-1,1]){L.push([g*x,y,Z,0.15*s,0.13*s,0.014,o.sock||K]);if(gl)L.push([g*(x-0.012),y-0.014,Z+0.01,(o.pw??0.055)*s,(o.ph??0.045)*s,0.01,'!'+gl])}return L};
  const MAW=(y,w,h,n,o={})=>{const L=[[0,y,0.262,w,h,0.012,o.in||K]],tc=o.tc||BONE,tw=w/(n*2.2);for(let i=0;i<n;i++){const x=-w/2+tw*1.1+i*(w-tw*2.2)/Math.max(1,n-1);L.push([x,y+h/2-0.028,0.27,tw,o.tl??0.055,0.01,tc]);if(o.bot!==false)L.push([x+(i%2?tw*0.5:-tw*0.5),y-h/2+0.022,0.27,tw*0.9,(o.tl??0.055)*0.8,0.01,tc])}return L};
  const NOSEH=(y=0.2)=>[[0,y,0.268,0.06,0.065,0.012,K]];
  const CLAW=(c,n,len,y)=>{const L=[];for(let i=0;i<(n||3);i++)L.push([(i-((n||3)-1)/2)*0.055,y??-0.72,0.06,0.024,len||0.16,0.024,c||BONE]);return L};
  const RAGS=(c,y0,len,bw,n)=>{const L=[],N=n||14,hw=0.3*(bw||1),hd=0.21;for(let i=0;i<N;i++){const a=i/N*Math.PI*2,x=Math.sin(a)*hw,z=Math.cos(a)*hd,h=len*(0.55+((i*37)%10)/16);L.push([x,y0-h/2,z,0.07+((i*13)%3)*0.02,h,0.05,i%3?c:darker(c,0.75)])}return L};
  const COVER=(u,H,c)=>{const bw=H.look.build===2?1.24:H.look.build?1.12:1,L=[[0,0.105,0.19,0.14,0.095,0.024,c]];if(H.ex.robe)L.push([0,0.3,0.171,0.085,0.54,0.014,c],[0,-0.47,0,0.62*bw+0.03,0.08,0.44,c]);if(H.ex.armor)L.push([0,0.22,0.204,0.34,0.52,0.024,darker(H.ex.armor,0.85)]);HD(u.torso,L);return bw};
  const ARMS=(u,L)=>{for(const a of [u.la,u.ra])HD(a,L)};const LEGS=(u,L)=>{for(const l of [u.ll,u.rl])HD(l,L)};
  const RIBF=(c,n)=>[0,1,2,3,4].slice(0,n||4).map(k=>[0,0.46-k*0.07,0.168,0.3,0.016,0.01,c]);
  const HU=(k,st,look,ex,w,deco,bp,o={})=>{EDEF[k]=NB_HB(st);HUM[k]={sc:o.sc||1,look,ex:Object.assign({pint:1},ex||{}),w:w||null,rar:o.rar||0};HDECO[k]=u=>{try{deco(u,HUM[k])}catch(e){console.warn('deco',k,e)}};if(bp)MK_BP[k]=bp;if(o.ghost)MK_GHOST[k]=o.ghost;if(o.noleg)MK_NOLEG.add(k);if(o.nohead)MK_NOHEAD.add(k)};
  const R=(k,base,o,map,ex)=>{const d=NB_RC(base,o,map,ex);if(d)EDEF[k]=d;return d};
  const EYE2=(x,y,z,w,h,c,sock)=>[[x,y,z,w*1.5,h*1.6,0.03,sock||K],[-x,y,z,w*1.5,h*1.6,0.03,sock||K],[x,y,z+0.02,w,h,0.02,'!'+c],[-x,y,z+0.02,w,h,0.02,'!'+c]];
  const FANG=(x,y,z,l,c)=>[[x,y,z,0.03,l,0.03,c||BONE],[-x,y,z,0.03,l,0.03,c||BONE]];
  const BASE=(o,parts)=>Object.assign({legs:[],lw:0.1,lh:0.1,lc:'#000',hop:1,sc:1,rng:1.8,cd:1.3,parts},o);
  const HORN=(x,y,z,c,n,dx)=>{const L=[];for(let i=0;i<(n||5);i++)L.push([x+(dx||0.05)*i*Math.sign(x||1),y+i*0.07,z-i*0.025,0.07-i*0.008,0.08,0.07-i*0.008,i%2?c:darker(c,0.8)]);return L};

  /* ======================= 84 NAWIA ======================= */
  /* Weles: rogaty niedźwiedź-wąż, władca Nawii */
  {const d=R('weles','szablozab',{n:'Weles',boss:'troll',sc:3.4,hp:1500,dmg:34,spd:4.4,aggro:30,rng:3.2,cd:1.7,armor:0.2},nbTint('#1a120c','#5a4228',null),[]);
    if(d&&d.hd){const c=d.hd.c,r=d.hd.r;d.parts=d.parts.filter(p=>!(p[2]>c[2]+r*0.55&&p[3]<0.12&&p[4]>0.1));
      d.parts.push(...EYE2(0.13,c[1]+0.1,c[2]+r*0.85,0.06,0.04,'#7aff6a'),...FANG(0.08,c[1]-0.2,c[2]+r*0.9,0.16),[0,c[1]-0.14,c[2]+r*0.92,0.26,0.05,0.04,'#140a06']);
      for(const s of [-1,1]){for(let i=0;i<8;i++){const t=i/7;d.parts.push([s*(0.16+t*0.34),c[1]+0.14+Math.sin(t*2.4)*0.36,c[2]-0.02-t*0.18,0.13-t*0.06,0.13-t*0.05,0.13-t*0.06,i%2?'#d8c8a0':'#b8a880'])}}
      /* ogon węża */for(let i=0;i<12;i++){const t=i/11;d.parts.push([Math.sin(t*5)*0.25,0.9-t*0.35,-1.05-t*1.7,0.34-t*0.22,0.3-t*0.18,0.24,i%2?'#2a3a1a':'#3a4a22'])}
      /* grzywa z futra i mchu na karku */for(let i=0;i<9;i++)d.parts.push([((i*37)%10)/10*0.36-0.18,1.32+(i%3)*0.04,0.75-i*0.13,0.16,0.14,0.14,i%3?'#2a1c12':'#3a5a22'])}}
  /* Baba Jaga */
  HU('baba_jaga',{n:'Baba Jaga',boss:'troll',hp:1100,dmg:24,spd:4.0,aggro:28,rng:2.2,cd:1.4,bh:2.4,ranged:{rng:18,proj:'curse',cd:2.0}},{skin:'#9a9a7a',hairC:'#c8c8c0',hair:'dlugie',beard:'brak',tunic:'#3a2e24',pants:'#2e241c',boots:'#1e1812'},{robe:1,hat:'kaptur'},'kostur',(u,H)=>{const bw=COVER(u,H,'#2e241c');
    HD(u.head,EY('#ffd23a',{s:0.8,y:0.32,pw:0.04,ph:0.03}).concat([[0,0.2,0.33,0.07,0.07,0.18,'#8a8a6a'],[0,0.15,0.42,0.05,0.07,0.05,'#7a7a5a'],[0.03,0.25,0.36,0.03,0.03,0.03,'#5a3a2a']]).concat(MAW(0.08,0.18,0.05,3,{tl:0.05,bot:false})).concat([[0,0.02,0.2,0.08,0.1,0.06,'#8a8a6a'],[0.1,0.42,0.255,0.08,0.02,0.01,'#4a4a3a'],[-0.1,0.42,0.255,0.08,0.02,0.01,'#4a4a3a']]));
    HD(u.torso,RAGS('#3a2e24',-0.6,0.34,bw,16).concat([[0,0.5,0.2,0.1,0.1,0.04,BONE],[0.08,0.42,0.2,0.06,0.06,0.03,BONE],[-0.08,0.42,0.2,0.06,0.06,0.03,BONE],[0,0.3,0.205,0.05,0.12,0.02,'#6a2a1a'],[0.2,-0.1,0.2,0.12,0.14,0.08,'#5a4a2a']]));ARMS(u,CLAW('#7a7a5a',4,0.2,-0.76))},[0.86,0.9,0.86,1.12,1.18,0.9,0.42],{sc:1.15});
  /* Chata na kurzych nogach — chodzi u boku Baby Jagi */
  {const W1='#5a4430',W2='#4a3626',RF='#3a4a2a',LG='#c8a040',P=[];
    P.push([0,2.2,0,1.8,1.3,1.6,W1],[0,2.95,0,2.1,0.2,1.9,RF],[0,3.25,0,1.6,0.4,1.4,RF],[0,3.55,0,1.0,0.3,0.9,RF],[0.5,3.6,-0.3,0.25,0.6,0.25,'#3a3430']);
    for(let y=1.6;y<2.9;y+=0.26)P.push([0,y,0,1.84,0.06,1.64,W2]);
    P.push([0,2.0,0.81,0.5,0.8,0.04,'#1a1410'],[0.55,2.4,0.81,0.35,0.3,0.04,'#0a0806'],[-0.55,2.4,0.81,0.35,0.3,0.04,'#0a0806'],[0.55,2.4,0.83,0.12,0.09,0.02,'!#ffb83a'],[-0.55,2.4,0.83,0.12,0.09,0.02,'!#ffb83a'],[0,2.4,0.83,0.1,0.05,0.02,'#d8d0bc']);
    for(const s of [-1,1]){P.push([s*0.45,1.25,0,0.22,0.5,0.24,LG],[s*0.45,0.75,0.08,0.14,0.6,0.14,LG],[s*0.45,0.42,0.18,0.12,0.2,0.12,LG]);for(const dz of [-0.14,0,0.14])P.push([s*0.45+dz*0.6,0.06,0.3+Math.abs(dz)*0.6,0.06,0.06,0.3,'#a8802a']);P.push([s*0.45,0.06,-0.08,0.06,0.06,0.2,'#a8802a'])}
    for(const [x,z] of [[-0.95,-0.4],[0.95,0.4]])P.push([x,3.0,z,0.1,0.1,0.1,BONE]);
    EDEF.chata_jagi=BASE({n:'Chata na kurzych nogach',hp:600,dmg:26,spd:4.2,aggro:24,rng:2.4,cd:1.8,bh:4,armor:0.3,sc:1.3},P)}
  /* Koszczej Nieśmiertelny */
  HU('koszczej',{n:'Koszczej Nieśmiertelny',boss:'troll',hp:1250,dmg:30,spd:4.2,aggro:28,rng:2.4,cd:1.5,bh:3.2,armor:0.2},{skin:'#c8c4b0',hairC:'#141218',hair:'dlugie',beard:'dluga',tunic:'#1a1420',pants:'#141018',boots:'#0e0a10',cape:1,capeC:'#3a0a14'},{skull:1,glow:'#7aff8a',armor:'#3a3a44'},'miecz',(u,H)=>{COVER(u,H,'#141018');
    HD(u.head,[[0.1,0.3,0.25,0.07,0.06,0.012,'!#7aff8a'],[-0.1,0.3,0.25,0.07,0.06,0.012,'!#7aff8a']].concat(NOSEH(0.2)).concat(MAW(0.1,0.22,0.07,7,{tl:0.04})).concat([[0,0.56,0,0.5,0.1,0.5,GOLD2]]).concat([-0.2,-0.1,0,0.1,0.2].map((x,i)=>[x,0.66+(i===2?0.08:0),0.2,0.06,0.16+(i===2?0.08:0),0.04,GOLD])).concat([[0,0.7,0.225,0.05,0.05,0.02,'!#3aff6a']]));
    HD(u.torso,RIBF('#d8d2bc',5).concat([[0,0.62,0,0.74,0.12,0.44,'#2a2a34'],[0.32,0.62,0,0.16,0.2,0.4,'#3a3a44'],[-0.32,0.62,0,0.16,0.2,0.4,'#3a3a44'],[0,0.2,0.21,0.06,0.06,0.02,'!#3aff6a']]));ARMS(u,CLAW('#c8c4b0',3,0.2,-0.78))},[0.72,1.18,0.7,0.9,1.3,0.7,0.06],{sc:1.55});
  /* latawiec: blada zjawa wiatru, bez nóg */
  HU('latawiec',{n:'Latawiec',hp:80,dmg:12,spd:6.8,aggro:20,rng:1.9,cd:1.0,bh:2.2},{skin:'#c8d4dc',hairC:'#e8eef4',hair:'dlugie',beard:'brak',tunic:'#d8e4ec',pants:'#c8d4dc',boots:'#c8d4dc'},{robe:1},null,(u,H)=>{const bw=COVER(u,H,'#c8d4dc');
    HD(u.head,EY('#9adcff',{s:0.9}).concat(MAW(0.12,0.12,0.08,4,{tl:0.04})).concat(NOSEH()).concat([[0,0.5,-0.2,0.3,0.6,0.08,'#e8eef4'],[0.14,0.3,-0.24,0.08,0.8,0.06,'#d8e4ec'],[-0.14,0.3,-0.24,0.08,0.8,0.06,'#d8e4ec']]));
    HD(u.torso,RAGS('#d8e4ec',-0.6,0.7,bw,18).concat([[0.42,0.4,-0.1,0.5,0.04,0.3,'#e8eef4'],[-0.42,0.4,-0.1,0.5,0.04,0.3,'#e8eef4']]));ARMS(u,CLAW('#e8eef4',3,0.22,-0.78))},[0.86,1.06,0.82,0.94,1.3,0.6,0.1],{ghost:0.62,noleg:1});
  /* poroniec: mały demon-dziecko z zębatą paszczą */
  HU('poroniec',{n:'Poroniec',hp:45,dmg:10,spd:7.2,aggro:16,rng:1.6,cd:0.8,bh:1.2},{skin:'#7a8a7a',hairC:'#1a1a14',hair:'lysy',beard:'brak',tunic:'#3a3a30',pants:'#2e2e26',boots:'#7a8a7a'},{},null,(u,H)=>{COVER(u,H,'#2e2e26');
    HD(u.head,EY('#ff3a2a',{s:1.25,y:0.33,pw:0.05,ph:0.05}).concat(MAW(0.12,0.32,0.14,9,{tl:0.06,in:'#2a0606'})).concat([[0,0.5,0,0.44,0.08,0.44,'#6a7a6a'],[0.24,0.34,0,0.06,0.14,0.04,'#7a8a7a'],[-0.24,0.34,0,0.06,0.14,0.04,'#7a8a7a']]));HD(u.torso,RIBF('#5a6a5a'));ARMS(u,CLAW('#2a2a20',3,0.14,-0.72))},[0.8,0.7,0.8,1.5,1.1,0.8,0.3],{sc:0.62});

  /* ======================= 85 MUSPELHEIM ======================= */
  /* Fenrir: gigantyczny wilk w łańcuchach */
  {const d=R('fenrir','wilk',{n:'Fenrir',boss:'troll',sc:3.8,hp:1600,dmg:38,spd:6.4,aggro:34,rng:3.0,cd:1.4},nbTint('#141418','#5a5a64',null),[]);
    if(d){const IR='#4a4a52',IR2='#6a6a74';d.parts.push(...EYE2(0.085,0.86,0.8,0.05,0.03,'#ffb02a'),...FANG(0.04,0.71,0.99,0.1),...FANG(0.07,0.72,0.97,0.07),[0,0.76,1.0,0.12,0.03,0.03,'#5a0a0a']);
      for(let i=0;i<9;i++){const a=i/9*Math.PI*2;d.parts.push([Math.cos(a)*0.2,0.78+Math.sin(a)*0.18,0.45,0.08,0.08,0.06,i%2?IR:IR2])}
      for(let i=0;i<8;i++)d.parts.push([0.2+i*0.06,0.62-i*0.07,0.3-i*0.12,0.06,0.05,0.09,i%2?IR:IR2],[-0.18,0.42,0.3-i*0.1,0.05,0.07,0.09,i%2?IR:IR2]);
      for(let i=0;i<10;i++)d.parts.push([0,0.86+((i*7)%3)*0.02,0.4-i*0.14,0.09,0.1,0.1,i%2?'#26262c':'#3a3a42'])}}
  /* Jörmungandr: wąż świata */
  {const d=R('jormungandr','dusiciel',{n:'Jörmungandr',boss:'troll',sc:4.6,hp:1800,dmg:40,spd:4.6,aggro:34,rng:3.4,cd:1.8,ranged:{rng:20,proj:'poison',cd:2.6}},nbTint('#0e1a16','#3a6a52',null),[]);
    if(d&&d.hd){const c=d.hd.c,r=d.hd.r;d.parts.push(...EYE2(0.12,c[1]+0.06,c[2]+r*0.6,0.04,0.03,'#ffd23a'),...FANG(0.07,c[1]-0.1,c[2]+r*0.9,0.12));
      for(let i=0;i<16;i++)d.parts.push([0,0.3-i*0.008,1.6-i*0.24,0.08,0.1,0.1,i%2?'#6a9a7a':'#4a7a5a']);for(const s of [-1,1])d.parts.push(...HORN(s*0.12,c[1]+0.2,c[2]-0.05,'#c8c0a0',4,0.03))}}
  /* Surtr: ognisty olbrzym z płonącym mieczem */
  HU('surtr',{n:'Surtr',boss:'troll',hp:1700,dmg:40,spd:3.8,aggro:30,rng:3.4,cd:1.9,bh:5.2,armor:0.25,ranged:{rng:20,proj:'fire',cd:2.6}},{skin:'#1a0e0a',hairC:'#ff6a1a',hair:'dlugie',beard:'dluga',tunic:'#2a140c',pants:'#1a0c08',boots:'#0e0806',build:2},{armor:'#2a1a14'},null,(u,H)=>{COVER(u,H,'#1a0c08');const LV='!#ff6a1a',LV2='!#ffb02a';
    HD(u.head,EY('#ffe25a',{s:0.95}).concat(MAW(0.12,0.26,0.09,6,{in:'!#ff4a0a',tc:'#3a2a20'})).concat([[0,0.56,0,0.56,0.1,0.52,'#2a1a14']]).concat([-0.22,-0.11,0,0.11,0.22].map((x,i)=>[x,0.66+(i%2?0.04:0.12),0,0.08,0.18+(i%2?0:0.1),0.08,i%2?LV2:LV])).concat([[0.18,0.12,0.255,0.02,0.18,0.01,LV],[-0.15,0.2,0.255,0.02,0.14,0.01,LV]]));
    const cr=[];for(let k=0;k<10;k++)cr.push([((k*37)%10)/10*0.5-0.25,0.55-((k*13)%10)/10*0.7,k%2?0.205:-0.205,0.03,0.14,0.01,k%3?LV:LV2]);HD(u.torso,cr.concat([[0,0.62,0,0.84,0.16,0.48,'#2a1a14'],[0.36,0.66,0,0.24,0.22,0.44,'#3a2218'],[-0.36,0.66,0,0.24,0.22,0.44,'#3a2218']]));
    ARMS(u,[[0,-0.3,0.13,0.02,0.2,0.01,LV],[0,-0.55,-0.13,0.02,0.16,0.01,LV2]].concat(CLAW('#2a1a14',4,0.16,-0.76)));HD(u.ra,[[0,-0.8,0.12,0.1,0.1,0.3,'#2a1a14'],[0,-0.8,0.3,0.42,0.08,0.08,'#3a2218'],[0,-0.8,1.0,0.1,0.16,1.4,'!#ff7a1a'],[0,-0.8,1.0,0.04,0.07,1.42,'!#ffe25a'],[0,-0.8,1.74,0.06,0.08,0.1,'!#ffb02a']]);LEGS(u,[[0,-0.3,0.13,0.02,0.24,0.01,LV]])},[1.4,1.14,1.36,0.84,1.42,1.36,0.12],{sc:3.0});
  /* draugr: nieumarły wiking */
  HU('draugr',{n:'Draugr',hp:140,dmg:17,spd:4.4,aggro:20,rng:2.0,cd:1.4,bh:2.4,armor:0.15},{skin:'#5a6a6a',hairC:'#8a8a7a',hair:'dlugie',beard:'dluga',tunic:'#3a3428',pants:'#2e2a22',boots:'#2a241c',build:1},{hat:'helm',armor:'#4a4a4e'},'topor',(u,H)=>{COVER(u,H,'#2e2a22');
    HD(u.head,EY('#7ad8ff',{s:0.9,pw:0.05,ph:0.03}).concat(MAW(0.12,0.2,0.06,5,{tl:0.045})).concat(NOSEH()).concat([[0,0.62,0,0.5,0.1,0.5,'#5a5a5e'],[0.27,0.66,0,0.06,0.2,0.06,'#d8d0bc'],[-0.27,0.66,0,0.06,0.2,0.06,'#d8d0bc'],[0.3,0.82,0,0.05,0.14,0.05,'#c8c0a8'],[-0.3,0.82,0,0.05,0.14,0.05,'#c8c0a8'],[0,0.36,0.275,0.05,0.2,0.02,'#5a5a5e']]));
    HD(u.torso,[[0,0.25,0.21,0.4,0.36,0.02,'#5a5a5e'],[0,0.62,-0.2,0.62,0.1,0.06,'#3a3020']].concat(RAGS('#3a3428',-0.62,0.26,1.12,14)));HD(u.la,[[0,-0.5,0.2,0.5,0.5,0.06,'#6a4a2a'],[0,-0.5,0.23,0.14,0.14,0.04,'#8a8a90']]);ARMS(u,CLAW('#5a6a6a',3,0.14,-0.74))},[1.06,1.04,1.04,1,1.08,1.04,0.14]);
  /* jotun: lodowy olbrzym */
  HU('jotun',{n:'Lodowy jotun',hp:460,dmg:28,spd:3.6,aggro:24,rng:3.0,cd:1.9,bh:4.6,armor:0.2,ranged:{rng:22,proj:'rock',cd:3.4}},{skin:'#8ab0c8',hairC:'#e8f4ff',hair:'dlugie',beard:'dluga',tunic:'#5a7a92',pants:'#4a6a82',boots:'#3a5a72',build:2},{},null,(u,H)=>{COVER(u,H,'#4a6a82');const IC='#c8e8ff',IC2='#a8d0f0';
    HD(u.head,EY('#c8f0ff',{s:0.85}).concat(MAW(0.12,0.24,0.08,6,{tc:IC})).concat([[0,0.56,0,0.56,0.1,0.52,IC2]]).concat([-0.2,0,0.2].map((x,i)=>[x,0.7+(i===1?0.06:0),0,0.08,0.22+(i===1?0.1:0),0.08,IC])));
    HD(u.torso,[[0.32,0.66,0,0.22,0.28,0.4,IC],[-0.32,0.66,0,0.22,0.28,0.4,IC],[0.38,0.84,0,0.1,0.2,0.1,IC2],[-0.38,0.84,0,0.1,0.2,0.1,IC2],[0,0.3,0.21,0.4,0.3,0.02,IC2]]);ARMS(u,[[0,-0.25,0,0.3,0.12,0.3,IC]].concat(CLAW(IC,4,0.18,-0.76)));LEGS(u,[[0,-0.45,0,0.3,0.12,0.3,IC]])},[1.36,1.1,1.32,0.85,1.4,1.32,0.2],{sc:2.3});
  /* walkiria-upiór: zjawa w zbroi z kruczymi skrzydłami */
  HU('walkiria_upior',{n:'Walkiria-upiór',hp:130,dmg:18,spd:6.0,aggro:22,rng:2.4,cd:1.2,bh:2.4},{skin:'#b8c0c8',hairC:'#e8e4d8',hair:'dlugie',beard:'brak',tunic:'#3a3a44',pants:'#2e2e36',boots:'#2a2a30'},{hat:'helm',armor:'#6a6a74'},'wlocznia',(u,H)=>{COVER(u,H,'#2e2e36');
    HD(u.head,EY('#a8f0ff',{s:0.85}).concat(MAW(0.12,0.14,0.05,4,{tl:0.035})).concat([[0,0.62,0,0.5,0.1,0.5,'#8a8a94'],[0.26,0.68,-0.05,0.04,0.14,0.22,'#e8e8f0'],[-0.26,0.68,-0.05,0.04,0.14,0.22,'#e8e8f0'],[0.28,0.78,-0.12,0.03,0.12,0.16,'#d8d8e0'],[-0.28,0.78,-0.12,0.03,0.12,0.16,'#d8d8e0']]));
    const W=[];for(const s of [-1,1])for(let k=0;k<6;k++)W.push([s*(0.3+k*0.12),0.5+k*0.06-(k>3?(k-3)*0.12:0),-0.24,0.14,0.42-k*0.03,0.04,k%2?'#16141a':'#24222a']);HD(u.torso,W.concat(RAGS('#2e2e36',-0.6,0.5,1,16)));ARMS(u,CLAW('#b8c0c8',3,0.16,-0.76))},[0.9,1.08,0.88,0.96,1.18,0.8,0.06],{ghost:0.78,noleg:1});

  /* ======================= 86 LAS TYSIĄCA BRAM ======================= */
  /* Gashadokuro: olbrzymi szkielet */
  HU('gashadokuro',{n:'Gashadokuro',boss:'troll',hp:1650,dmg:38,spd:3.6,aggro:30,rng:3.4,cd:2.0,bh:5.0,armor:0.15},{skin:'#e8e2cc',hairC:'#e8e2cc',hair:'lysy',beard:'brak',tunic:'#e8e2cc',pants:'#d8d2bc',boots:'#d8d2bc'},{skull:1,glow:'#ff3a2a'},null,(u,H)=>{
    HD(u.head,[[0.11,0.3,0.25,0.11,0.1,0.012,K],[-0.11,0.3,0.25,0.11,0.1,0.012,K],[0.11,0.29,0.26,0.05,0.04,0.01,'!#ff3a2a'],[-0.11,0.29,0.26,0.05,0.04,0.01,'!#ff3a2a']].concat(NOSEH(0.2)).concat(MAW(0.09,0.26,0.09,8,{tl:0.045})));
    const rb=[];for(let k=0;k<6;k++)rb.push([0,0.5-k*0.1,0.17,0.46,0.04,0.02,BONE],[0.22,0.5-k*0.1,0,0.03,0.04,0.36,BONE],[-0.22,0.5-k*0.1,0,0.03,0.04,0.36,BONE]);
    HD(u.torso,rb.concat([[0,0.2,0,0.08,0.8,0.08,'#d8d2bc'],[0,0.2,-0.18,0.1,0.8,0.04,'#d8d2bc'],[0,0.15,0,0.36,0.6,0.3,'#141010']]));ARMS(u,[[0,-0.3,0,0.12,0.6,0.12,BONE]].concat(CLAW(BONE,4,0.22,-0.8)));LEGS(u,[[0,-0.3,0,0.12,0.7,0.12,BONE]])},[0.8,1.2,0.78,1.1,1.4,0.6,0.3],{sc:3.6});
  /* Orochi: ośmiogłowy wąż */
  {const d=R('orochi','dusiciel',{n:'Yamata no Orochi',boss:'troll',sc:3.8,hp:1700,dmg:36,spd:4.4,aggro:30,rng:3.4,cd:1.6,ranged:{rng:18,proj:'fire',cd:2.4}},nbTint('#2a0a0a','#a83a2a',null),[]);
    if(d&&d.hd){const c=d.hd.c,r=d.hd.r;d.parts.push(...EYE2(0.1,c[1]+0.06,c[2]+r*0.6,0.04,0.03,'#ffe03a'));
      for(let h=0;h<7;h++){const a=(h-3)*0.38,L=0.7+(h%2)*0.25,bx=Math.sin(a)*0.5,bz=1.1;
        for(let i=0;i<6;i++){const t=i/5;d.parts.push([bx+Math.sin(a)*L*t,0.3+t*(0.6+(h%3)*0.15),bz+Math.cos(a)*L*t*0.6,0.14,0.14,0.14,i%2?'#8a2a1e':'#6a1e16'])}
        const hx=bx+Math.sin(a)*L,hy=0.3+0.6+(h%3)*0.15,hz=bz+Math.cos(a)*L*0.6;d.parts.push([hx,hy,hz+0.12,0.2,0.16,0.32,'#7a2418'],[hx+0.06,hy+0.05,hz+0.26,0.04,0.03,0.03,'!#ffe03a'],[hx-0.06,hy+0.05,hz+0.26,0.04,0.03,0.03,'!#ffe03a'],[hx,hy-0.06,hz+0.28,0.14,0.03,0.02,'#2a0606'],[hx+0.04,hy-0.08,hz+0.3,0.02,0.05,0.02,BONE],[hx-0.04,hy-0.08,hz+0.3,0.02,0.05,0.02,BONE])}
      for(let i=0;i<14;i++)d.parts.push([0,0.3-i*0.008,1.4-i*0.25,0.1,0.08,0.12,i%2?'#d8a830':'#a87a1a'])}}
  /* Raijin: demon burzy w pierścieniu bębnów */
  HU('raijin',{n:'Raijin',boss:'troll',hp:1400,dmg:30,spd:4.6,aggro:30,rng:2.6,cd:1.5,bh:3.6,ranged:{rng:22,proj:'bolt',cd:2.0}},{skin:'#3a6aa8',hairC:'#e8e8f0',hair:'afro',beard:'brak',tunic:'#e8d8a8',pants:'#d8c890',boots:'#3a6aa8',build:2},{},null,(u,H)=>{COVER(u,H,'#d8c890');
    HD(u.head,EY('#ffff8a',{s:1.1,y:0.32}).concat(MAW(0.11,0.3,0.1,8,{tl:0.05,in:'#4a0a0a'})).concat([[0,0.22,0.27,0.08,0.06,0.03,'#2a4a88'],[0.13,0.42,0.255,0.12,0.03,0.01,K],[-0.13,0.42,0.255,0.12,0.03,0.01,K]]).concat(HORN(0.12,0.56,0,'#e8d8a8',4,0.02)).concat(HORN(-0.12,0.56,0,'#e8d8a8',4,0.02)));
    const D=[];for(let k=0;k<8;k++){const a=k/7*Math.PI;D.push([Math.cos(a)*0.9,0.4+Math.sin(a)*0.75,-0.32,0.24,0.24,0.14,'#8a1e14'],[Math.cos(a)*0.9,0.4+Math.sin(a)*0.75,-0.25,0.16,0.16,0.02,'#e8d8a8'],[Math.cos(a)*0.9,0.4+Math.sin(a)*0.75,-0.24,0.06,0.06,0.01,'#3a2a1a'])}for(let k=0;k<12;k++){const a=k/11*Math.PI;D.push([Math.cos(a)*0.9,0.4+Math.sin(a)*0.75,-0.4,0.06,0.06,0.04,'#5a3a1a'])}
    HD(u.torso,D.concat([[0,-0.2,0,0.68,0.2,0.46,'#e8d8a8'],[0.12,-0.3,0.23,0.06,0.3,0.01,'#3a6aa8'],[-0.42,0.62,0,0.4,0.06,0.04,'#e8e0c8'],[0.42,0.62,0,0.4,0.06,0.04,'#e8e0c8']]));ARMS(u,CLAW('#e8d8a8',3,0.14,-0.74));HD(u.ra,[[0,-0.8,0.15,0.08,0.08,0.4,'#6a4a2a'],[0,-0.8,0.38,0.14,0.14,0.08,'#d8d0bc']])},[1.24,1.06,1.2,1.1,1.3,1.18,0.12],{sc:2.0});
  /* kappa */
  HU('kappa',{n:'Kappa',hp:70,dmg:12,spd:5.4,aggro:16,rng:1.7,cd:1.0,bh:1.5},{skin:'#5a8a4a',hairC:'#2a4a20',hair:'dlugie',beard:'brak',tunic:'#4a7a3a',pants:'#3a6a2a',boots:'#5a8a4a'},{},null,(u,H)=>{COVER(u,H,'#3a6a2a');
    HD(u.head,EY('#ffe03a',{s:1.1,y:0.33,pw:0.06,ph:0.05}).concat([[0,0.14,0.3,0.24,0.08,0.12,'#d8b83a'],[0,0.11,0.36,0.2,0.03,0.04,'#b8982a'],[0,0.53,0,0.34,0.04,0.34,'#7ab8d8'],[0,0.55,0,0.26,0.02,0.26,'!#a8e8ff']]));
    const sh=[];for(let k=0;k<5;k++)for(let j=0;j<4;j++)sh.push([-0.24+j*0.16,0.52-k*0.15,-0.26,0.14,0.13,0.08,(k+j)%2?'#5a4a2a':'#4a3a1e']);HD(u.torso,sh.concat([[0,0.2,0.2,0.36,0.6,0.02,'#c8c88a']]));ARMS(u,CLAW('#3a6a2a',3,0.1,-0.72))},[0.92,0.8,0.98,1.2,1.0,0.9,0.32],{sc:0.78});
  /* oni: czerwony demon z maczugą */
  HU('oni',{n:'Oni',hp:220,dmg:24,spd:4.2,aggro:22,rng:2.4,cd:1.6,bh:3.0,armor:0.1},{skin:'#b82a1e',hairC:'#141010',hair:'afro',beard:'brak',tunic:'#e8c860',pants:'#d8a830',boots:'#b82a1e',build:2},{},'buzdygan',(u,H)=>{COVER(u,H,'#d8a830');
    HD(u.head,EY('#ffe03a',{s:1.05}).concat(MAW(0.12,0.3,0.1,6,{tl:0.07,in:'#3a0606'})).concat(FANG(0.1,0.2,0.275,0.1)).concat([[0,0.24,0.28,0.1,0.08,0.04,'#a8221a'],[0.13,0.42,0.255,0.14,0.04,0.01,K],[-0.13,0.42,0.255,0.14,0.04,0.01,K]]).concat(HORN(0.14,0.56,0.02,'#e8e0c8',4,0.02)).concat(HORN(-0.14,0.56,0.02,'#e8e0c8',4,0.02)));
    const T=[];for(let k=0;k<8;k++)T.push([-0.28+k*0.08,-0.42,0.22,0.07,0.14,0.02,k%2?'#141010':'#e8c860']);HD(u.torso,T.concat([[0,-0.42,0,0.68,0.2,0.46,'#e8c860']]));ARMS(u,CLAW('#e8e0c8',3,0.12,-0.74))},[1.3,1.08,1.24,1.0,1.36,1.24,0.14],{sc:1.6});
  /* chōchin-obake: żywy papierowy lampion */
  {const P=[],PA='#f0e0b0',PA2='#e8d098',RB='#3a1a10';for(let k=0;k<7;k++){const w=0.5+Math.sin(k/6*Math.PI)*0.25;P.push([0,0.9+k*0.13,0,w,0.12,w,k%2?PA:PA2],[0,0.96+k*0.13,0,w+0.02,0.02,w+0.02,RB])}P.push([0,0.82,0,0.4,0.08,0.4,'#1a1010'],[0,1.86,0,0.4,0.08,0.4,'#1a1010'],[0,1.96,0,0.06,0.14,0.06,'#1a1010'],[0,1.35,0,0.5,0.5,0.5,'!#ffb04a']);
    P.push([0.12,1.5,0.39,0.12,0.14,0.02,K],[0.11,1.5,0.4,0.05,0.06,0.01,'!#ff3a1a'],[-0.08,1.2,0.39,0.36,0.14,0.02,'#2a0606'],[-0.08,1.13,0.41,0.14,0.22,0.02,'#d83a4a'],[0.2,1.18,0.4,0.03,0.05,0.01,BONE]);for(const [x,z] of [[-0.25,0.2],[0.25,-0.1],[0,0.3]])P.push([x,0.4,z,0.04,0.7,0.04,PA2]);
    EDEF.chochin=BASE({n:'Chōchin-obake',hp:60,dmg:10,spd:5.0,aggro:18,bh:2.0,ranged:{rng:14,proj:'fire',cd:3.0}},P)}
  /* rokurokubi: kobieta z wydłużoną szyją */
  HU('rokurokubi',{n:'Rokurokubi',hp:110,dmg:14,spd:4.6,aggro:20,rng:3.0,cd:1.3,bh:3.6},{skin:'#e8dcc8',hairC:'#0a0808',hair:'dlugie',beard:'brak',tunic:'#a82a3a',pants:'#8a1e2e',boots:'#e8dcc8'},{robe:1},null,(u,H)=>{const bw=COVER(u,H,'#8a1e2e');
    HD(u.head,EY('#1a0a0a',{s:0.85,y:0.31}).concat(MAW(0.12,0.16,0.04,4,{tl:0.03,in:'#5a0a0a'})).concat([[0,0.12,0.265,0.12,0.02,0.01,'#c82a3a'],[0,0.5,-0.1,0.4,0.12,0.34,'#0a0808'],[0,0.64,-0.1,0.16,0.14,0.16,'#0a0808'],[0.12,0.62,-0.1,0.02,0.16,0.02,GOLD]]));
    const N=[];for(let k=0;k<10;k++)N.push([Math.sin(k*0.6)*0.08,0.62+k*0.12,0.02,0.12,0.13,0.12,k%2?'#e8dcc8':'#dcd0bc']);HD(u.torso,N.concat([[0,0.1,0.21,0.5,0.1,0.02,'#e8c860']]).concat(RAGS('#a82a3a',-0.62,0.3,bw,14)));u.head.position.y+=1.2;ARMS(u,CLAW('#e8dcc8',3,0.12,-0.74))},[0.82,1.0,0.8,1,1.1,0.8,0.04]);

  /* ======================= 87 DOLINA KRÓLÓW ======================= */
  /* Apophis: wąż chaosu */
  {const d=R('apophis','dusiciel',{n:'Apophis',boss:'troll',sc:4.4,hp:1750,dmg:38,spd:4.8,aggro:32,rng:3.4,cd:1.6,ranged:{rng:20,proj:'curse',cd:2.4}},nbTint('#140a1e','#5a2a7a',null),[]);
    if(d&&d.hd){const c=d.hd.c,r=d.hd.r;d.parts.push(...EYE2(0.12,c[1]+0.06,c[2]+r*0.6,0.05,0.03,'#ff3a8a'),...FANG(0.07,c[1]-0.1,c[2]+r*0.9,0.14));
      for(const s of [-1,1])for(let i=0;i<5;i++)d.parts.push([s*(0.2+i*0.07),c[1]+0.05-i*0.01,c[2]-0.1-i*0.05,0.08,0.4-i*0.05,0.04,i%2?'#3a1a4a':'#2a0e3a']);
      for(let i=0;i<16;i++)d.parts.push([0.16*(i%2?1:-1),0.24-i*0.006,1.7-i*0.24,0.06,0.06,0.06,'!#c86aff'])}}
  /* Sfinks: lew z ludzką twarzą */
  {const d=R('sfinks','tygrys',{n:'Sfinks',boss:'troll',sc:3.6,hp:1600,dmg:34,spd:4.6,aggro:30,rng:3.0,cd:1.6,armor:0.3},nbTint('#7a5a2a','#d8b878',null),[]);
    if(d&&d.hd){const c=d.hd.c,r=d.hd.r,f=c[2]+r*0.9;d.parts=d.parts.filter(p=>!(p[2]>c[2]&&p[1]>c[1]-r*0.6));
      d.parts.push([0,c[1],c[2]+r*0.3,0.42,0.5,0.4,'#d8b878'],[0,c[1]+0.05,f,0.32,0.36,0.04,'#c8a868'],[0.08,c[1]+0.1,f+0.02,0.07,0.04,0.02,K],[-0.08,c[1]+0.1,f+0.02,0.07,0.04,0.02,K],[0.08,c[1]+0.1,f+0.03,0.03,0.02,0.01,'!#5ae8ff'],[-0.08,c[1]+0.1,f+0.03,0.03,0.02,0.01,'!#5ae8ff'],[0,c[1]+0.02,f+0.04,0.05,0.08,0.04,'#b89858'],[0,c[1]-0.08,f+0.02,0.12,0.02,0.02,'#6a4a2a'],[0,c[1]-0.18,f-0.02,0.06,0.12,0.06,'#3a5aa8']);
      for(const s of [-1,1])for(let i=0;i<5;i++)d.parts.push([s*0.24,c[1]+0.12-i*0.1,c[2]+r*0.25,0.1,0.11,0.32,i%2?'#3a5aa8':GOLD]);d.parts.push([0,c[1]+0.28,c[2]+r*0.25,0.5,0.1,0.42,GOLD],[0,c[1]+0.34,c[2]+r*0.25,0.4,0.06,0.36,'#3a5aa8'],[0,c[1]+0.3,f+0.02,0.06,0.1,0.06,GOLD])}}
  /* Lamassu: skrzydlaty byk z brodatą głową */
  {const d=R('lamassu','nosorozec',{n:'Lamassu',boss:'troll',sc:2.2,hp:1550,dmg:34,spd:4.4,aggro:30,rng:3.2,cd:1.7,armor:0.35},nbTint('#5a4a3a','#c8b090',null),[]);
    if(d&&d.hd){const c=d.hd.c,r=d.hd.r,f=c[2]+r*0.7;d.parts=d.parts.filter(p=>!(p[2]>c[2]+r*0.3&&p[1]>c[1]-r*0.4));
      d.parts.push([0,c[1]+0.2,c[2]+r*0.25,0.6,0.62,0.56,'#c8b090'],[0.12,c[1]+0.32,f,0.12,0.06,0.03,K],[-0.12,c[1]+0.32,f,0.12,0.06,0.03,K],[0.12,c[1]+0.32,f+0.01,0.05,0.03,0.02,'!#ffd23a'],[-0.12,c[1]+0.32,f+0.01,0.05,0.03,0.02,'!#ffd23a'],[0,c[1]+0.2,f+0.03,0.08,0.12,0.05,'#a89070']);
      for(let k=0;k<5;k++)for(let j=0;j<4;j++)d.parts.push([-0.21+j*0.14,c[1]+0.02-k*0.13,f-0.05+k*0.01,0.12,0.12,0.06,(k+j)%2?'#3a2a1e':'#4a3628']);
      d.parts.push([0,c[1]+0.6,c[2]+r*0.25,0.6,0.22,0.56,'#6a5a4a'],[0,c[1]+0.74,c[2]+r*0.25,0.5,0.08,0.46,GOLD]);for(const s of [-1,1])d.parts.push(...HORN(s*0.32,c[1]+0.5,c[2]+r*0.25,GOLD2,3,0.03));
      for(const s of [-1,1])for(let k=0;k<8;k++)d.parts.push([s*(0.62+k*0.015),2.0+k*0.07,0.9-k*0.3,0.07,0.7-k*0.05,0.34,k%2?'#b8a080':'#a89070'],[s*(0.63+k*0.015),2.0+k*0.07+0.36-k*0.025,0.9-k*0.3,0.08,0.06,0.34,GOLD2])}}
  /* strażnik Anubisa: szakalogłowy wojownik */
  HU('anubis_straznik',{n:'Strażnik Anubisa',hp:170,dmg:19,spd:4.8,aggro:22,rng:2.4,cd:1.3,bh:2.8,armor:0.2},{skin:'#141218',hairC:'#141218',hair:'lysy',beard:'brak',tunic:'#e8dcc0',pants:'#d8c8a8',boots:'#141218'},{armor:'#d8a830'},'wlocznia',(u,H)=>{COVER(u,H,'#d8c8a8');
    HD(u.head,[[0,0.2,0.36,0.2,0.16,0.28,'#141218'],[0,0.14,0.5,0.1,0.08,0.06,'#0a080c'],[0.08,0.3,0.255,0.08,0.04,0.02,GOLD],[-0.08,0.3,0.255,0.08,0.04,0.02,GOLD],[0.08,0.3,0.27,0.04,0.025,0.01,'!#ffe03a'],[-0.08,0.3,0.27,0.04,0.025,0.01,'!#ffe03a'],[0.15,0.66,0,0.08,0.34,0.1,'#141218'],[-0.15,0.66,0,0.08,0.34,0.1,'#141218'],[0.15,0.66,0.05,0.04,0.24,0.02,GOLD],[-0.15,0.66,0.05,0.04,0.24,0.02,GOLD]]);
    HD(u.torso,[[0,0.52,0.21,0.5,0.14,0.02,GOLD],[0,0.44,0.215,0.44,0.05,0.02,'#3a5aa8'],[0,-0.44,0.22,0.16,0.32,0.02,GOLD],[0,-0.44,0,0.66,0.2,0.46,'#e8dcc0']]);ARMS(u,[[0,-0.45,0,0.24,0.08,0.24,GOLD]].concat(CLAW('#141218',3,0.12,-0.74)))},[1.0,1.12,0.96,0.9,1.16,0.96,0.04],{sc:1.25});
  /* skarabeusz-olbrzym */
  R('skarabeusz_o','kamienny_skarabeusz',{n:'Skarabeusz wielki',hp:120,dmg:16,spd:4.4,aggro:16,sc:1.7,armor:0.4},nbTint('#0e1a2a','#3a7aa8','#5ae8ff'),[[0,1.16,0.1,0.7,0.04,0.7,GOLD],[0,1.18,0.1,0.3,0.04,0.3,'!#5ae8ff']].concat(EYE2(0.16,0.6,1.04,0.05,0.04,'#ffe03a')).concat(FANG(0.12,0.42,1.04,0.14,GOLD)));
  /* skorpionoczłek */
  HU('skorpionoczlek',{n:'Skorpionoczłek',hp:180,dmg:20,spd:4.6,aggro:22,rng:2.6,cd:1.3,bh:2.6,armor:0.15,ranged:{rng:14,proj:'poison',cd:3.0}},{skin:'#8a5a2a',hairC:'#1a1010',hair:'lysy',beard:'dluga',tunic:'#5a3a1a',pants:'#4a2e14',boots:'#3a2410'},{armor:'#6a4a24'},'wlocznia',(u,H)=>{COVER(u,H,'#4a2e14');const CH='#4a2e14',CH2='#6a4220';
    HD(u.head,EY('#ffb02a',{s:0.9}).concat(MAW(0.12,0.2,0.06,5)).concat(NOSEH()).concat([[0,0.56,0,0.5,0.1,0.5,CH2],[0,0.66,0,0.36,0.1,0.36,CH]]));
    const T=[];for(let k=0;k<9;k++){const t=k/8;T.push([0,-0.4+t*1.2+Math.sin(t*2.6)*0.25,-0.25-Math.sin(t*3.1)*0.5,0.22-t*0.08,0.18-t*0.05,0.2-t*0.06,k%2?CH:CH2])}T.push([0,0.9,0.15,0.08,0.24,0.08,'#1a0e06'],[0,0.82,0.28,0.04,0.12,0.04,'!#7aff3a']);HD(u.torso,T.concat([[0,0.2,0.21,0.44,0.5,0.02,CH2]]));
    ARMS(u,[[0,-0.7,0.12,0.16,0.12,0.28,CH],[0.06,-0.78,0.28,0.06,0.16,0.08,CH2],[-0.06,-0.78,0.28,0.06,0.16,0.08,CH2]]);LEGS(u,[[0,-0.3,0.1,0.26,0.1,0.06,CH2],[0,-0.6,0.1,0.26,0.1,0.06,CH2]])},[1.06,1.04,1.04,0.96,1.1,1.06,0.12],{sc:1.3});

  /* ======================= 88 MARTWA GWIAZDA ======================= */
  /* Pożeracz Gwiazd: ośmiornicowaty kolos z oczami na mackach */
  {const P=[],S1='#1a0e2a',S2='#2a1640',S3='#3a2058',GL='!#c86aff';
    for(const [y,w,z] of [[2.2,2.4,0.1],[2.8,2.8,0],[3.5,3.0,-0.1],[4.2,2.8,-0.3],[4.8,2.3,-0.5],[5.3,1.6,-0.7],[5.7,0.9,-0.8]])P.push([0,y,z,w,0.7,w*0.92,y%1.4<0.7?S1:S2]);
    for(let k=0;k<9;k++)P.push([((k*37)%10)/10*2.2-1.1,3.6+((k*13)%10)/10*1.6-0.8,1.3-Math.abs(((k*37)%10)/10-0.5),0.14,0.14,0.04,GL]);
    P.push([0,3.4,1.38,1.0,0.7,0.06,K],[0,3.4,1.41,0.6,0.42,0.04,'!#ff3a8a'],[0,3.4,1.44,0.2,0.3,0.02,K],[0.7,3.9,1.2,0.4,0.3,0.06,K],[0.7,3.9,1.23,0.24,0.16,0.03,'!#ffe03a'],[-0.7,3.9,1.2,0.4,0.3,0.06,K],[-0.7,3.9,1.23,0.24,0.16,0.03,'!#ffe03a'],[0,2.4,1.25,1.2,0.3,0.1,'#0a0410']);
    for(let t=0;t<8;t++){const a=t/8*Math.PI*2;for(let i=0;i<8;i++){const q=i/7,rr=1.1+q*1.6;P.push([Math.cos(a)*rr,1.8-q*1.5+Math.sin(q*4+t)*0.2,Math.sin(a)*rr,0.42-q*0.26,0.36-q*0.2,0.42-q*0.26,i%2?S2:S3])}
      if(t%2===0){const ex=Math.cos(a)*2.9,ez=Math.sin(a)*2.9;P.push([ex,0.6,ez,0.3,0.3,0.3,'#e8e0f0'],[ex+Math.cos(a)*0.16,0.62,ez+Math.sin(a)*0.16,0.14,0.14,0.04,'!#ffe03a'])}}
    for(let k=0;k<5;k++){const a=k*1.3;P.push([Math.cos(a)*0.5,5.3+k*0.18,Math.sin(a)*0.5-0.4,0.2,0.4,0.2,GL])}
    EDEF.pozeracz_gwiazd=BASE({n:'Pożeracz Gwiazd',boss:'troll',hp:2000,dmg:40,spd:3.2,aggro:34,rng:4.0,cd:2.0,bh:5.6,armor:0.25,sc:1.8,ranged:{rng:24,proj:'curse',cd:2.2}},P)}
  /* Strażnik Bramy: unoszący się kamienny pierścień z twarzą */
  {const P=[],S1='#3a3640',S2='#4a4652',S3='#2a2630',GL='!#9a6aff';
    for(let k=0;k<24;k++){const a=k/24*Math.PI*2;P.push([Math.cos(a)*1.7,2.6+Math.sin(a)*1.7,0,0.5,0.5,0.6,k%3?S1:S2]);if(k%3===0)P.push([Math.cos(a)*1.7,2.6+Math.sin(a)*1.7,0.31,0.16,0.16,0.02,GL])}
    P.push([0,2.6,0,2.6,2.6,0.1,'!#2a1a5a'],[0,2.6,0.06,2.0,2.0,0.02,'!#4a2a8a']);
    P.push([0,2.6,0.1,1.0,1.2,0.5,S2],[0.22,2.8,0.36,0.2,0.12,0.04,K],[-0.22,2.8,0.36,0.2,0.12,0.04,K],[0.22,2.8,0.38,0.1,0.06,0.02,'!#e8dcff'],[-0.22,2.8,0.38,0.1,0.06,0.02,'!#e8dcff'],[0,2.6,0.38,0.12,0.24,0.06,S1],[0,2.28,0.36,0.44,0.08,0.04,K],[0,3.16,0.36,0.6,0.08,0.06,S3]);
    for(const [x,y] of [[-1.2,0.5],[1.2,0.5],[0,0.2]])P.push([x,y,0,0.4,0.3,0.4,S3]);
    EDEF.straznik_bramy=BASE({n:'Strażnik Bramy',boss:'troll',hp:1800,dmg:34,spd:3.0,aggro:32,rng:3.6,cd:2.0,bh:4.6,armor:0.45,sc:1.6,ranged:{rng:24,proj:'bolt',cd:2.0}},P)}
  /* cień z oczami */
  {const P=[];for(let k=0;k<16;k++){const a=k*2.4,r=0.15+(k%4)*0.12;P.push([Math.cos(a)*r,0.5+((k*7)%6)*0.2,Math.sin(a)*r,0.22+(k%3)*0.06,0.22+(k%3)*0.06,0.22+(k%3)*0.06,k%2?'#060408':'#100a16'])}
    for(let k=0;k<9;k++){const a=k*0.9;P.push([Math.cos(a)*0.3,0.7+(k%4)*0.2,0.64,0.1,0.07,0.02,'!#ffffff'],[Math.cos(a)*0.3,0.7+(k%4)*0.2,0.655,0.035,0.05,0.01,K])}
    P.push([0,0.5,0.62,0.44,0.1,0.02,'#2a0612'],[0,0.5,0.63,0.36,0.04,0.01,'#e8e0d0']);EDEF.cien_oczy=BASE({n:'Cień o wielu oczach',hp:90,dmg:14,spd:5.4,aggro:22,bh:1.9},P)}
  /* kryształowy owad */
  R('krysztalowy_owad','pszczola',{n:'Kryształowy owad',hp:55,dmg:11,spd:6.8,aggro:18,sc:1.2,armor:0.3},nbTint('#1e0e3a','#9a6ae8','#e8a8ff'),[[0,1.1,-0.2,0.06,0.3,0.06,'!#c890ff'],[0.1,1.0,0.1,0.05,0.24,0.05,'!#e8b8ff'],[-0.1,1.0,0.1,0.05,0.24,0.05,'!#e8b8ff']].concat(EYE2(0.14,0.76,0.68,0.06,0.07,'#ff3aff')));
  /* obserwator: latające oko */
  {const P=[],L='#e8e0d8';for(const [dy,w] of [[-0.42,0.4],[-0.3,0.72],[-0.15,0.88],[0,0.94],[0.15,0.88],[0.3,0.72],[0.42,0.4]])P.push([0,1.4+dy,0,w,0.16,w,dy===0?'#d8ccc0':L]);P.push([0,1.4,0.44,0.56,0.56,0.08,'#8a2a8a'],[0,1.4,0.48,0.38,0.38,0.04,'!#ff3aa8'],[0,1.4,0.51,0.16,0.24,0.02,K],[0.12,1.52,0.52,0.06,0.06,0.01,'#ffffff']);
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2;P.push([Math.cos(a)*0.42,1.4+Math.sin(a)*0.42,0.42,0.12,0.04,0.04,'#c83a3a'])}
    for(let k=0;k<6;k++){const a=k/6*Math.PI*2;for(let i=0;i<4;i++)P.push([Math.cos(a)*(0.3+i*0.08),0.84-i*0.1,Math.sin(a)*(0.3+i*0.08)-0.1,0.08-i*0.012,0.16,0.08-i*0.012,i%2?'#6a2a4a':'#4a1a3a'])}
    EDEF.obserwator=BASE({n:'Obserwator',hp:70,dmg:12,spd:4.8,aggro:26,bh:1.8,ranged:{rng:20,proj:'curse',cd:2.6}},P)}

  /* ---------- głosy i poświaty ---------- */
  try{Object.assign(CRS,{weles:['bearroar','grunt','slam'],baba_jaga:['moan','screech','whoosh'],chata_jagi:[null,'grunt','slam'],koszczej:['moan','grunt','whoosh'],latawiec:['moan','moan',null],poroniec:['screech','screech','bite'],fenrir:['growl','growl','bite'],jormungandr:[null,'grunt','bite'],surtr:['bearroar','grunt','slam'],draugr:['moan','grunt',null],jotun:['bearroar','grunt','slam'],walkiria_upior:['moan','screech','whoosh'],gashadokuro:['moan','grunt','slam'],orochi:[null,'screech','bite'],raijin:['bearroar','grunt','slam'],kappa:[null,'grunt','bite'],oni:['bearroar','grunt','slam'],rokurokubi:['moan','screech','bite'],apophis:[null,'screech','bite'],sfinks:['bearroar','growl','slam'],lamassu:['bearroar','grunt','slam'],anubis_straznik:[null,'grunt',null],skorpionoczlek:['screech','grunt',null],pozeracz_gwiazd:['moan','grunt','slam'],straznik_bramy:[null,'grunt','whoosh'],cien_oczy:['moan','moan',null],obserwator:[null,'moan',null]});
    Object.assign(GLOWL,{weles:[0.5,1,0.4,5,0.8],koszczej:[0.5,1,0.6,4,0.7],surtr:[1,0.45,0.1,7,1],gashadokuro:[1,0.25,0.15,5,0.7],orochi:[1,0.8,0.2,5,0.8],raijin:[0.8,0.9,1,6,0.9],chochin:[1,0.7,0.3,4,0.8],apophis:[0.8,0.4,1,5,0.8],sfinks:[0.4,0.9,1,4,0.6],skarabeusz_o:[0.4,0.9,1,3,0.5],pozeracz_gwiazd:[0.8,0.4,1,8,1],straznik_bramy:[0.6,0.4,1,7,1],krysztalowy_owad:[0.8,0.6,1,3,0.6],obserwator:[1,0.3,0.7,3,0.6],baba_jaga:[1,0.85,0.3,3,0.5]})}catch(_){}
  /* ---------- gdzie się pojawiają ---------- */
  NB_add(BIOME_E,{latawiec:[84],poroniec:[84],poludnica:[84],bies:[84],strzyga:[84],licho:[84],cien:[84,88],
    draugr:[85,5,24],jotun:[85,5,47],walkiria_upior:[85],salamandra:[85],magmowy_szlam:[85],weglowy_wilk:[85],
    kappa:[86,13],oni:[86],kitsune:[86],chochin:[86],rokurokubi:[86],
    anubis_straznik:[87],skarabeusz_o:[87,4],skorpionoczlek:[87,4],mumia:[87],mumia_kaplan:[87],burza_piaskowa:[87],
    cien_oczy:[88],krysztalowy_owad:[88],obserwator:[88],golem_meteor:[88]});
  try{for(const t of ['latawiec','poroniec','walkiria_upior','rokurokubi','chochin','cien_oczy'])BIO.NIGHT.add(t);Object.assign(BIO.PACK,{draugr:3,kappa:3,anubis_straznik:2,poroniec:3,krysztalowy_owad:3})}catch(_){}
}
try{myDefine()}catch(e){console.warn('mity',e)}whenReady(()=>{try{myDefine()}catch(e){console.warn('mity',e)}});

/* bossowie biomów (kilku na biom — losowany jeden) i przy miejscach mocy */
try{Object.assign(NB_BIOB,{
  84:[{t:'weles',p:0.22,msg:'Ziemia Nawii drży — wychodzi Weles!'},{t:'baba_jaga',p:0.22,night:1,msg:'Słychać tupot kurzych nóg… nadchodzi Baba Jaga!'},{t:'koszczej',p:0.2,msg:'Zimny wiatr niesie śmiech Koszczeja Nieśmiertelnego!'}],
  85:[{t:'fenrir',p:0.22,msg:'Łańcuchy pękają — Fenrir jest wolny!'},{t:'surtr',p:0.2,msg:'Popiół wzbija się w niebo — Surtr unosi płonący miecz!'},{t:'jormungandr',p:0.18,msg:'Spod popiołu wypełza Jörmungandr!'}],
  86:[{t:'gashadokuro',p:0.22,night:1,msg:'Ponad drzewami wstaje Gashadokuro!'},{t:'orochi',p:0.2,msg:'Osiem głów syczy z mgły — Yamata no Orochi!'},{t:'raijin',p:0.2,msg:'Niebo grzmi jak bęben — zstępuje Raijin!'}],
  87:[{t:'apophis',p:0.2,night:1,msg:'Słońce gaśnie w oczach węża — Apophis!'},{t:'sfinks',p:0.22,msg:'Piasek osuwa się z posągu… Sfinks się porusza!'},{t:'lamassu',p:0.2,msg:'Skrzydlaty strażnik bram budzi się — Lamassu!'}],
  88:[{t:'pozeracz_gwiazd',p:0.22,msg:'Z krateru wynurza się Pożeracz Gwiazd!'},{t:'straznik_bramy',p:0.22,msg:'Kamienny pierścień unosi się nad ziemią — Strażnik Bramy!'}]});
  Object.assign(NB_BOSS,{jaga:{t:'baba_jaga',obj:'soulfire',r:30,night:1,msg:'Ogień dusz gaśnie… z mgły wychodzi Baba Jaga!'},kolosK:{t:'sfinks',obj:'kingcolossus',r:40,msg:'Posąg króla drży — u jego stóp budzi się Sfinks!'},rdzen:{t:'straznik_bramy',obj:'starcore',r:36,msg:'Rdzeń gwiazdy pulsuje — Strażnik Bramy się budzi!'}})}catch(e){console.warn('mity bossy',e)}
/* Baba Jaga przyprowadza swoją chatę */
{const _mp=makeE;makeE=function(t,...a){const e=_mp(t,...a);try{if(t==='baba_jaga'&&e&&EDEF.chata_jagi){const x=e.p.x+4,z=e.p.z+3,h=colAt(x,z);if(h!==null)_mp('chata_jagi',e.lvl||1,false,x,Math.max(h,WATER)+0.2,z,{})}}catch(_){}return e}}

/* klimat biomów */
function myBiomeFx(dt){if(SPC||!S)return;const b=biomeAt(player.p.x,player.p.z);if(b<84||b>88)return;const R=Math.random;
  const em=(n,c,o)=>{const a=R()*6.28,d=1+R()*14;try{PFX.emit(player.p.x+Math.cos(a)*d,player.p.y+(o.y!=null?o.y:3+R()*4),player.p.z+Math.sin(a)*d,n,c,o)}catch(_){}};
  if(b===84){if(R()<dt*5)em(1,['#c8d0d8','#e0e6ea'],{sp:0.12,up:0.02,life:5,size:0.4,g:0,y:R()*1.4});if(R()<dt*1.5)em(1,['#7ac8ff','#a8e0ff'],{sp:0.3,up:0.5,life:3,size:0.08,g:0,y:0.5+R()*2})}
  if(b===85){if(R()<dt*14)em(1,['#ff6a1a','#ffb02a','#ff3a0a'],{sp:0.6,up:1.2,life:2,size:0.05,g:0,y:R()*2});if(R()<dt*8)em(1,['#2a2420','#4a4038'],{sp:0.3,up:-0.3,life:4,size:0.06,g:-0.2,y:6})}
  if(b===86&&R()<dt*6)em(1,['#ffc8d8','#ffb0c8','#f0e0e8'],{sp:0.5,up:-0.4,life:4,size:0.06,g:-0.2,y:5+R()*3});
  if(b===87&&R()<dt*10)em(1,['#e8d0a0','#d8c090'],{sp:1.6,up:0.1,life:2,size:0.04,g:0,y:R()*2});
  if(b===88){if(R()<dt*8)em(1,['#c86aff','#8a4ad8','#e8b8ff'],{sp:0.15,up:0.3,life:4,size:0.06,g:0,y:R()*3});if(R()<dt*0.6)em(1,['#ffffff'],{sp:2,up:-3,life:1.2,size:0.1,g:-1,y:12})}}
TICKS.push(dt=>{try{myBiomeFx(dt)}catch(_){}});
