    // ===== v103: dekoracje nowych biomów (8 vox = 1 m) =====
    // 53 pływająca wyspa: odwrócony stożek skalny z darnią, drzewkiem, pnączami i wodospadem — unosi się ~14 m nad ziemią
    {const Y=112,RK='#7a7068',RK2='#8a8076',DR='#5a3a22',GRS='#5aa03a',GR2='#6ab048';for(let k=0;k<7;k++){const r=30-k*4.2,y=Y-k*6;P(-r,y,-r*0.9,r*2,6,r*1.8,k%2?RK:RK2)}P(-31,Y+6,-28,62,3,56,DR);P(-31,Y+9,-28,62,2,56,GRS);for(const [x,z,w,d] of [[-20,-14,14,10],[6,4,16,12],[-8,12,10,8]])P(x,Y+11,z,w,1,d,GR2);
     P(-2,Y+11,-10,4,22,4,'#5a3a22');P(-12,Y+30,-20,24,10,22,'#3f8a3a');P(-7,Y+40,-15,14,6,12,'#4a9a42');P(14,Y+11,10,6,5,6,'#4a8a32');P(-22,Y+11,6,4,3,4,'#e8c040');P(18,Y+11,-16,3,3,3,'#d870c0');
     for(const [x,z,l] of [[-24,-6,26],[20,-12,34],[8,22,22],[-10,-24,30],[26,8,18]])for(let k=0;k<l;k+=3)P(x+(k%6?1:0),Y-k,z,1.4,3,1.4,k%9?'#3a7a2a':'#5aa03a');
     for(let k=0;k<Y+8;k+=4){const bb=[28,Y+8-k,-2,3,4,6,k%8?'#a8d8f8':'#d8f0ff'];bb.nc=1;G.push(bb)}P(24,0,-6,14,1,14,'#a8d8f8');OBJGEO.floatisle=mk([[[RK,RK2,'#6a6058'],'stone']])}
    // 54 martwe drzewo: szary skręcony pień, nagie konary, dziupla
    {const A='#4a4440',B='#5a544e',C2='#3a3430';P(-3,0,-3,6,4,6,C2);P(-2.4,4,-2.4,4.8,26,4.8,A);P(-2,30,-2,4,10,4,B);P(2,18,-1,10,2.4,2.4,A);P(10,18,-1,2.4,10,2.4,B);P(10,28,-1,6,2,2,A);P(-12,24,-1,10,2.4,2.4,A);P(-12,26,-1,2.4,8,2.4,B);P(-16,33,-1,5,2,2,A);P(-1,36,1,2,2,10,A);P(-1,37,10,2,7,2,B);P(-1,34,-10,2,2,9,A);P(-1,36,-11,2,6,2,B);P(-1,12,2.3,2,3,0.4,'#120e0c');
     for(const [x,z] of [[4,3],[-4,-3],[3,-4]])P(x,0,z,3,1.4,2,C2);OBJGEO.deadtree=mk([[[A,B,C2],'wood']])}
    // 55 gejzer: stożek z osadów mineralnych, kolorowe baseny tarasowe, kolumna pary
    {const M1='#e8dcc0',M2='#d8a860',M3='#c87a3a',W1='#5ac0c8';P(-26,0,-26,52,1,52,M2);P(-20,1,-20,40,1.4,40,M1);P(-14,2.4,-14,28,2,28,M2);P(-9,4.4,-9,18,3,18,M1);P(-5,7.4,-5,10,3,10,M3);P(-3,10.4,-3,6,0.6,6,'#3a8a9a');
     for(const [x,z,w] of [[-22,-4,8],[14,8,9],[-6,16,7],[6,-20,8]]){P(x,1,z,w,1.2,w,M3);P(x+1,1.5,z+1,w-2,0.8,w-2,W1)}/* v158: kolumna pary/wody animowana cząstkami (27_efekty) */OBJGEO.geyser=mk([[[M1,M2,M3],'stone']])}
    // 56 dynia z liśćmi i wąsem
    {P(-4,0,-4,8,6,8,'#e07a1a');P(-4.4,1,-2,8.8,4,4,'#d06a10');P(-2,1,-4.4,4,4,8.8,'#d06a10');P(-0.6,6,-0.6,1.2,2.4,1.2,'#5a7a2a');P(1,6,-1,4,0.6,3,'#4a8a32');P(-6,0,2,4,0.6,3,'#4a8a32');OBJGEO.pumpkin=mk()}
    // 57 strach na wróble: krzyż z kijów, słomiany kapelusz, łachmany, wrona
    {P(-0.6,0,-0.6,1.2,18,1.2,'#6b4a2b');P(-8,13,-0.5,16,1,1,'#6b4a2b');P(-3,9,-1.6,6,7,3.2,'#8a5a3a');P(-3.6,10,-1.8,1.2,6,3.6,'#6a7a3a');P(-2,16,-2,4,4,4,'#d8c070');P(-4,20,-4,8,0.8,8,'#c8a858');P(-2,20.8,-2,4,2.4,4,'#b89848');P(-9,12,-0.8,2,3,1.6,'#d8c070');P(7,12,-0.8,2,3,1.6,'#d8c070');for(const dx of [-1,0.6])P(dx,17.4,2,0.6,0.6,0.2,'#1a1410');P(5,14,-0.8,2.4,1.6,1.6,'#1a1a1e');P(6.6,14.6,-0.4,1,0.6,0.6,'#d8a020');OBJGEO.scarecrow=mk()}
    // 58 stóg siana z widłami
    {const H1='#d8b850',H2='#c8a840',H3='#e8c860';for(let k=0;k<6;k++){const r=14-k*2.2;P(-r,k*4,-r,r*2,4,r*2,k%2?H1:H2)}P(-2,24,-2,4,2,4,H3);P(10,0,6,0.8,16,0.8,'#6b4a2b');P(9.4,15,5.4,2,0.4,2,'#8a8f94');OBJGEO.haystack=mk([[[H1,H2,H3],'wood']])}
    // 59 bryła lodu z zamrożonym stworem w środku
    {const I1='#bfe4f4',I2='#a8d4ec',I3='#d8f0fa';P(-14,0,-12,28,20,24,I2);P(-12,20,-10,22,8,20,I1);P(-6,28,-6,10,6,10,I3);P(-5,4,-13,10,12,0.6,'#3a3a40');P(-3,6,-13.2,6,6,0.6,'#6a5a4a');P(-1,13,-13.3,2,1,0.4,'#ff4a4a');P(2,13,-13.3,2,1,0.4,'#ff4a4a');for(const [x,z,h] of [[16,4,14],[-18,-6,10],[8,14,18]])P(x,0,z,4,h,4,I3);OBJGEO.iceblock=mk([[[I1,I2,I3],'stone']])}
    // 60 skała otchłani: czarny monolit z fioletowymi żyłami, lewitujące odłamki
    {const D1='#1a1220',D2='#2a1a34';P(-8,0,-8,16,30,16,D1);P(-6,30,-6,12,14,12,D2);P(-3,44,-3,6,10,6,D1);for(const [x,y,z,w,h,d] of [[-8.4,6,-2,0.6,18,1.2],[7.8,12,3,0.6,22,1.2],[-2,20,7.8,1.2,16,0.6],[3,4,-8.4,1.2,20,0.6]])P(x,y,z,w,h,d,'#b860ff');for(const [x,y,z,s] of [[-14,40,4,4],[12,52,-6,5],[2,64,10,3],[-6,58,-12,3]]){P(x,y,z,s,s,s,D2);P(x+s/4,y+s/4,z+s/4,s/2,s/2,s/2,'#d898ff')}OBJGEO.voidrock=mk([[[D1,D2],'stone']])}
    // 61 chata na palach w delcie: pomost, trzcinowy dach, sieci i łódka
    {const WD2='#7a5a38',WD3='#5a4028',TH='#b8a060';for(const [x,z] of [[-12,-10],[12,-10],[-12,10],[12,10],[0,-10],[0,10]])P(x-1,0,z-1,2,16,2,WD3);P(-16,16,-14,32,1.6,28,WD2);P(-12,17.6,-10,24,14,20,'#8a6a44');P(-16,31.6,-14,32,2,28,TH);P(-13,33.6,-11,26,2,22,'#c8b070');P(-10,35.6,-8,20,2,16,TH);P(-6,37.6,-4,12,2,8,'#c8b070');
     P(-2,17.6,9.6,4,8,0.6,'#3a2414');P(-9,23,9.6,4,4,0.6,'#ffcf6a');P(5,23,9.6,4,4,0.6,'#ffcf6a');P(-3,4,14,6,0.8,14,WD2);for(let k=0;k<6;k++)P(-3,4+k*2.2,14+k*0.4,6,0.8,1.2,WD3);P(10,0,16,4,2,14,'#8a5a30');P(10.6,1.6,17,2.8,0.4,12,'#5a3a22');for(let k=0;k<5;k++)P(-16,18+k*2,-14.2,0.3,2,8,'#c8b890');OBJGEO.stilthut=mk([[[WD2,WD3,'#8a6a44'],'wood']])}
    // 62 słup mostu linowego z liną i deskami urwanymi nad krawędzią wąwozu
    {P(-6,0,-1,2,22,2,'#5a4028');P(4,0,-1,2,22,2,'#5a4028');P(-6,22,-1.2,12,1.4,2.4,'#6b4a2b');for(let k=0;k<6;k++)P(-4,1+k*0.15,2+k*4,8,0.8,3.4,k%2?'#8a6240':'#7a5532');for(const x of [-5,5])for(let k=0;k<6;k++)P(x-0.3,8-k*0.6,2+k*4,0.6,0.6,4,'#c8b080');OBJGEO.ropepost=mk([[[ '#5a4028','#6b4a2b'],'wood']])}
    // 63 kamień runiczny: menhir z wyrytymi świecącymi runami i mchem
    {const R1='#6e6a70',R2='#5a565c';P(-5,0,-3,10,26,6,R1);P(-4,26,-2.5,8,6,5,R2);P(-3,32,-2,5,3,4,R1);for(let k=0;k<6;k++)P(-2+(k%2)*2,4+k*4,3,1.4,2.4,0.4,'#7ad8ff');P(-6,0,-4,12,2,8,'#5a7a3a');P(3,6,-3.4,3,5,0.6,'#5a7a3a');OBJGEO.runestone=mk([[[R1,R2],'stone']])}
    // 64 odłamek otchłani (mały, świecący)
    {P(-1.5,0,-1.5,3,9,3,'#2a1a34');P(-0.8,9,-0.8,1.6,4,1.6,'#c890ff');P(2,0,1,2,5,2,'#1a1220');P(2.4,5,1.4,1.2,2,1.2,'#b860ff');OBJGEO.voidshard=mk()}
    // 65 suchy krzak z kolcami
    {for(const [x,z,h] of [[-3,0,8],[2,-2,10],[0,3,7],[3,2,6],[-2,-3,9]]){P(x-0.4,0,z-0.4,0.8,h,0.8,'#5a4a3a');P(x-2,h-2,z-0.3,4,0.6,0.6,'#4a3a2a')}OBJGEO.deadbush=mk()}
    // ===== v105: dekoracje kolejnych biomów =====
    // 66 łuk skalny z czerwonego piaskowca (warstwy)
    {const R=['#b8552e','#c8663a','#a84a28','#d87a48'];for(const sx of [-1,1])for(let y=0;y<56;y+=4){const w=14-Math.abs(y-20)*0.12;P(sx*26-w/2+(y>40?-sx*(y-40)*0.4:0),y,-7,w,4,14,R[(y/4)%4])}for(let x=-30;x<=30;x+=4){const yy=56+Math.cos(x/30*1.4)*6;P(x-2,yy,-6,4,6,12,R[((x+30)/4)%4])}OBJGEO.redarch=mk([[R,'stone']])}
    // 67 meteoryt: czarna bryła z żarzącymi się szczelinami w odłamkach
    {const M1='#2a2422',M2='#3a302c';P(-14,0,-12,28,16,24,M1);P(-10,16,-9,20,8,18,M2);P(-6,24,-5,10,4,10,M1);for(const [x,y,z,w,h,d] of [[-14.4,4,-2,0.6,9,1.4],[13.8,6,3,0.6,7,1.4],[-3,3,11.8,1.4,10,0.6],[4,10,-12.4,1.4,6,0.6],[-2,16.2,-2,6,0.6,1.4]])P(x,y,z,w,h,d,'#ff7a1a');for(const [x,z] of [[-22,8],[18,-14],[20,12],[-18,-16]]){P(x,0,z,5,4,5,M2);P(x+1,4,z+1,2,1,2,'#ff9a3a')}OBJGEO.meteor=mk([[[M1,M2],'stone']])}
    // 68 drzewo bursztynowe: jasny pień, złoto-pomarańczowa korona z kroplami żywicy
    {const T1='#7a5a3a',T2='#8a6a48',L1='#e0a030',L2='#f0c048',L3='#c87a20';P(-2.5,0,-2.5,5,30,5,T1);P(-1.5,10,1.6,3,3,1,'#f4b030');P(1.6,18,-1,1,3,2,'#f4b030');P(2,20,-1,10,2.6,2.6,T2);P(-11,23,-1,10,2.6,2.6,T2);P(-14,28,-14,28,12,28,L1);P(-11,40,-11,22,8,22,L2);P(-6,48,-6,12,5,12,L1);P(10,24,-6,10,8,10,L3);P(-18,26,0,10,8,10,L2);P(-4,24,8,10,8,10,L3);for(const [x,z] of [[-12,-12],[10,10],[12,-10],[-10,10]])P(x,30,z,3,2,3,'#ffd060');OBJGEO.ambertree=mk([[[T1,T2],'wood']])}
    // 69 drzewo krwawe: czarny pień, karmazynowe liście, czerwony sok spływający po korze
    {const T1='#2a1a18',T2='#3a2420',L1='#8a1a1a',L2='#a82a22',L3='#6a1010';P(-2.5,0,-2.5,5,26,5,T1);P(-0.5,8,2.5,1,8,0.4,'#7a0a0a');P(2.5,12,0,0.4,6,1,'#7a0a0a');P(2,16,-1,12,2.4,2.4,T2);P(12,16,-1,2.4,8,2.4,T1);P(-13,20,-1,12,2.4,2.4,T2);P(-13,20,-1,2.4,8,2.4,T1);P(-12,24,-12,24,10,24,L1);P(-9,34,-9,18,7,18,L2);P(-5,41,-5,10,4,10,L1);P(9,22,-5,9,7,9,L3);P(-18,24,-4,9,7,9,L3);for(let k=0;k<6;k++)P(-10+k*4,22,(k%2?8:-10),0.8,3+k%3,0.8,L2);OBJGEO.bloodtree=mk([[[T1,T2],'wood']])}
    // 70 olbrzymi świecący grzyb: biały trzon, turkusowy kapelusz z kropkami, blaszki
    {const GP={st:'#e4e6f0',st2:'#c4ccd8',ring:'#f2f6fc',ring2:'#d8e0ea',gill:'#7af4f4',gill2:'#c8ffff',c1:'#24c0c4',c2:'#1aa2aa',c3:'#14808a',sp:'#d8ffff',sp2:'#a8fcff'},A=shroomL(4.7,GP,{sh:5.4,sw:0.95,seed:21});G.push(...A.L);for(const [x,z,kk,sd] of [[13,7,1.5,2],[-15,8,1.1,4],[8,-15,1.3,6]])G.push(...shroomL(kk,GP,{x,z,sh:4.6,sw:1.1,seed:sd}).L);OBJGEO.glowshroom=mk();OBJGEO.glowshroom.userData.cb=A.CB}
    // 71 olbrzymi kwiat (różowy) i 72 (słonecznik)
    {P(-1,0,-1,2,40,2,'#4a8a32');P(1,14,-1,8,1,4,'#5aa040');P(-9,24,-1,8,1,4,'#5aa040');const C='#e86a9a',C2='#f08ab0';for(let q=0;q<8;q++){const a=q/8*Math.PI*2,x=Math.cos(a)*7,z=Math.sin(a)*7;P(x-4,40,z-4,8,1.5,8,q%2?C:C2)}P(-4,40.5,-4,8,3,8,'#f0d040');P(-2,43,-2,4,1,4,'#e8a020');OBJGEO.giantflower=mk()}
    {P(-1.2,0,-1.2,2.4,46,2.4,'#5a9a3a');P(1,18,-1,10,1,5,'#4a8a32');P(-11,28,-1,10,1,5,'#4a8a32');for(let q=0;q<12;q++){const a=q/12*Math.PI*2,x=Math.cos(a)*8.5,z=Math.sin(a)*8.5;P(x-2.5,44,z-2.5,5,1.2,5,q%2?'#f0c020':'#f8d840')}P(-6,44.4,-6,12,2.4,12,'#5a3a1a');for(let k=0;k<6;k++)P(-5+(k%3)*4,46.8,-4+Math.floor(k/3)*6,2,0.6,2,'#3a2410');OBJGEO.giantflower2=mk()}
    // 73 kolumny bazaltowe (sześciokątne słupy różnej wysokości)
    {const B1='#2a2a2e',B2='#36363c',B3='#22222a';for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const h=6+((i*7+j*13+50)%6)*4;const x=i*5+(j%2?2.5:0),z=j*4.4;P(x-2.3,0,z-2,4.6,h,4,[B1,B2,B3][(i+j+6)%3]);P(x-2.3,h,z-2,4.6,0.4,4,'#4a4a52')}OBJGEO.basaltcol=mk([[[B1,B2,B3],'stone']])}
    // 74 świecąca trzcina, 75 czerwona iglica skalna (hoodoo)
    {for(const [x,z,h] of [[-2,0,14],[1,-2,18],[2,2,12],[-1,3,16],[3,0,10]]){P(x-0.4,0,z-0.4,0.8,h,0.8,'#1a5a5a');P(x-0.8,h,z-0.8,1.6,3,1.6,'#4ae8d8')}OBJGEO.glowreed=mk()}
    {const R=['#b8552e','#c8663a','#a84a28'];for(let y=0;y<60;y+=5){const w=10-y*0.09+Math.sin(y)*1.2;P(-w/2,y,-w/2,w,5,w,R[(y/5)%3])}P(-7,60,-7,14,4,14,'#7a6a5a');OBJGEO.hoodoo=mk([[R,'stone']])}
    // ===== v113: dekoracje 12 nowych biomów =====
    // 76 czaszka tytana: sklepienie czaszki z szwami, głębokie oczodoły, łuki brwiowe, nos, szczęka z zębami, skręcony róg, pęknięcia, mech i pnącza, żebro i kręgi obok
    {const SK='#d8d0bc',SK2='#c8bea8',SK3='#b8ae98',SK4='#e4dccA'.toLowerCase(),DK='#1a1612',DK2='#2a221c',MS='#5a7a3a',MS2='#6a8a42',CR='#8a8070';
     P(-38,0,-34,76,3,68,'#8a8070');for(const [x,z,w,d] of [[-36,-30,18,10],[18,-32,16,12],[-30,26,12,10],[24,20,14,12]])P(x,2,z,w,2.4,d,CR);
     for(let k=0;k<7;k++){const s2=1-k*0.11,w=60*s2,d=52*s2;P(-w/2,3+k*6,-d/2-2,w,6,d,k%2?SK:SK2)}P(-16,45,-14,32,5,24,SK4);P(-10,50,-9,20,3,14,SK);
     for(const [x,y,z,w,h,d] of [[-1,30,-26,2,22,0.6],[-1,44,-14,2,0.6,24],[-22,24,-20,0.6,18,16],[21.4,24,-20,0.6,18,16],[-12,40,-24,24,0.6,1]])P(x,y,z,w,h,d,SK3);
     for(const sx of [-1,1]){const ex=sx<0?-24:6;P(ex-1,27,21,20,4,5,SK2);P(ex,14,22.6,18,13,3,DK);P(ex+2,12,22.4,14,2,3,DK);P(ex+3,16,24.8,12,9,0.6,DK2);P(ex+6,18,25.2,6,5,0.4,'#3a1a10')}
     P(-5,6,22.6,10,8,3,DK);P(-3,4,22.6,6,2,3,DK);P(-6,14,22,12,2,4,SK2);P(-28,0,20,56,6,7,SK3);for(let k=0;k<11;k++){const x=-25+k*4.8,tall=k%3===1?7.6:6;P(x,6-tall+6,26.4,3.4,tall,2.4,k%2?'#efe8d6':'#e4dcc8')}
     P(-26,-1,30,52,5,6,SK3);for(let k=0;k<10;k++)P(-23+k*4.8,3.6,30.6,3.2,4,2,'#e8e0cc');
     let hx=26,hy=34,hz=-6;for(let k=0;k<14;k++){const w=9-k*0.55;P(hx,hy,hz,w,5.6,w,k%3===2?SK3:k%2?SK2:SK);hx+=3.2+k*0.1;hy+=4.6-k*0.3;hz+=Math.sin(k*0.7)*1.6}P(hx,hy,hz,2,4,2,'#f4eedc');
     P(-34,22,-8,10,8,10,SK3);P(-40,26,-6,7,6,7,SK2);P(-44,30,-5,5,4,5,SK);
     for(const [x,y,z,w,h,d] of [[-20,49,-12,18,1.6,14],[8,40,-26,12,2,8],[24,8,-22,10,10,1.4],[-30,8,14,1.4,12,8],[2,47,4,8,1.2,10]])P(x,y,z,w,h,d,MS);for(let k=0;k<8;k++){const x=-24+k*7;P(x,30-k%3*4,24.6,1.2,10+k%4*3,1.2,MS2);P(x-1,24-k%3*4,25,3,2,1,'#e8c84a')}
     for(let k=0;k<6;k++)P(34+k*5,0,10+Math.sin(k)*3,5,7-k*0.6,6,k%2?SK:SK2);for(let k=0;k<5;k++){const a=0.5+k*0.22;P(-46-k*2,0,-28+k*12,3.4,20+k*2,3.4,SK2);P(-46-k*2,20+k*2,-28+k*12,12,3,3.4,SK3)}
     OBJGEO.titanskull=mk([[[SK,SK2,SK3,SK4,'#efe8d6','#e4dcc8','#e8e0cc','#f4eedc'],'bone']])}
    // 77 miecz tytana: szeroka głownia ze zbroczem i wyszczerbieniami, rdza, jelec z czaszkami, owinięta rękojeść, głowica z klejnotem, gruz, porzucony hełm i chorągiew
    {const ST='#8a8e94',ST2='#a8aeb4',ST3='#6e7278',RS='#8a4a2a',RS2='#a85a30',GD='#b8902a',GD2='#d8b040',LT='#4a3020',LT2='#2a1a10';
     P(-18,0,-16,36,3,32,'#7a7068');for(const [x,z,w,h] of [[-14,6,7,6],[8,-12,6,5],[11,8,5,7],[-10,-12,8,4],[2,12,4,3]])P(x,0,z,w,h,w,'#6a6058');for(let k=0;k<6;k++)P(-6+k*2.2,3,-4.6+(k%2)*8.4,2,1.4-k*0.15,1.6,'#5a5048');
     for(let y=3;y<66;y+=3){const nk=(y*7)%11<2?1.2:0;P(-5+nk,y,-1.6,10-nk,3,3.2,(y/3)%4===1?ST2:ST)}P(-1,3,-1.9,2,60,3.8,ST3);P(-0.4,3,-2.1,0.8,58,4.2,'#55595e');
     for(const [y,h,x] of [[10,5,-5.2],[22,7,2.6],[36,4,-5.2],[48,6,2.8],[58,3,-4]])P(x,y,-1.7,2.6,h,3.4,y%2?RS:RS2);for(let k=0;k<5;k++)P(-5.4,8+k*11,-1.7,0.6,2,3.4,'#5a5048');
     P(-20,66,-3.4,40,4,6.8,GD);P(-22,65,-3.8,4,7,7.6,GD2);P(18,65,-3.8,4,7,7.6,GD2);for(const sx of [-1,1]){P(sx*24-2.4,64.6,-2.6,4.8,4.8,5.2,'#d8d0bc');P(sx*24-1.6,66,2.6,1.2,1.2,0.3,'#1a1612');P(sx*24+0.4,66,2.6,1.2,1.2,0.3,'#1a1612')}P(-3,64,-3.6,6,8,7.2,GD2);P(-1.2,66.4,3.6,2.4,2.4,0.4,'#c8302a');
     P(-2.2,70,-2.2,4.4,22,4.4,LT);for(let y=71;y<92;y+=2.4){P(-2.6,y,-2.6,5.2,1,5.2,LT2);P(-2.5,y+1.2,-2.5,5,0.6,5,'#6a4a2a')}P(-4.4,92,-4.4,8.8,6,8.8,GD);P(-3.4,98,-3.4,6.8,2,6.8,GD2);P(-1.4,94,4.4,2.8,2.8,0.6,'#3a8ac8');P(-1.4,94,-5,2.8,2.8,0.6,'#3a8ac8');P(-0.8,100,-0.8,1.6,1.6,1.6,'#c8302a');
     P(9,3,6,6,4,6,'#7a7e84');P(9.5,7,6.5,5,1.6,5,'#6a6e74');P(10,5,12.1,4,1,0.3,'#1a1612');P(-14,3,-8,0.8,22,0.8,'#4a3020');P(-14,16,-8,0.4,7,6,'#7a1f1f');P(-14,17,-8,0.5,3,6,'#c9a24a');
     OBJGEO.titanblade=mk([[[ST,ST2,ST3,'#55595e','#7a7e84'],'metal'],[[GD,GD2],'metal']])}
    // 78 skamieniałe drzewo: spękany kamienny pień z korzeniami, rozgałęzienia, kryształowe kiście w trzech barwach ze szpicami, odłamki u stóp
    {const T1='#6e6c72',T2='#7e7c82',T3='#5e5c62',C1='#9ae0e8',C2='#c8a8f0',C3='#e8f8ff',C4='#7ac8e0';
     P(-3,0,-3,6,30,6,T1);P(-4,0,-4,8,5,8,T2);for(const [x,z,w,d] of [[3,-1,6,2],[-9,-1,6,2],[-1,3,2,6],[-1,-9,2,6]])P(x,0,z,w,2.4,d,T3);for(let y=4;y<28;y+=5)P(-3.2,y,-1+(y%3),6.4,0.5,0.4,T3);
     P(2,14,-1,10,2.6,2.6,T2);P(10,14,-1,2.6,9,2.6,T1);P(10,22,-1,6,2,2,T2);P(-12,18,-1,10,2.6,2.6,T2);P(-12,18,-1,2.6,8,2.6,T1);P(-16,25,-1,5,2,2,T2);P(-1,26,1,2.6,2.6,10,T2);P(-1,26,10,2.6,7,2.6,T1);P(-1,30,-10,2.6,2.6,9,T2);
     for(const [x,y,z,s,c] of [[-6,30,-6,12,C1],[-4,40,-4,8,C3],[13,22,-4,8,C2],[-19,26,-4,8,C1],[-4,32,10,8,C2],[12,30,3,6,C4],[-11,35,4,6,C2],[-4,32,-14,7,C4]]){P(x,y,z,s,s*0.6,s,c);P(x+s*0.2,y+s*0.6,z+s*0.2,s*0.6,s*0.4,s*0.6,C3);for(const [ax,az] of [[0.1,0.1],[0.75,0.2],[0.3,0.75]])P(x+s*ax,y+s*0.9,z+s*az,s*0.18,s*0.5,s*0.18,c);P(x+s*0.4,y-s*0.25,z+s*0.4,s*0.15,s*0.3,s*0.15,c)}
     for(const [x,z,h,c] of [[6,5,4,C1],[-7,6,3,C2],[5,-7,5,C4]]){P(x,0,z,1.4,h,1.4,c);P(x+0.3,h,z+0.3,0.8,1.4,0.8,C3)}OBJGEO.stonetree=mk([[[T1,T2,T3],'stone'],[[C1,C2,C3,C4],'crystal']])}
    // 79 solny filar
    {const W1='#f4f2ee',W2='#e8e4dc',P1='#f0d8d8',B1='#d8e8f0';let y=0;for(let k=0;k<9;k++){const w=12-k*0.9+Math.sin(k*1.7)*1.6,ox=Math.sin(k*2.1)*1.4,h=3+(k%3);P(ox-w/2,y,-w/2+Math.cos(k)*1.2,w,h,w,[W1,W2,P1,W1,B1][k%5]);y+=h}P(-8,0,-8,16,1,16,W2);for(const [x,z] of [[7,3],[-8,-5],[3,-8]])P(x,0,z,3,4,3,W1);OBJGEO.saltpillar=mk([[[W1,W2,P1,B1],'crystal']])}
    // 80 kłąb chmury (bez kolizji)
    {for(const [x,y,z,w,h,d,c] of [[-14,0,-8,28,6,16,'#f4f6fa'],[-10,5,-6,18,6,12,'#ffffff'],[-2,3,-10,14,7,14,'#eef2f8'],[-18,2,-2,10,5,10,'#e8ecf4'],[6,1,2,12,5,10,'#f8faff'],[-4,9,-4,8,4,8,'#ffffff']]){const bb=[x,y,z,w,h,d,c];bb.nc=1;G.push(bb)}OBJGEO.cloudpuff=mk()}
    // 81 tęczowa skała w pasy
    {const R=['#c84a3a','#e07a3a','#e8b84a','#d8d0a0','#5aa88a','#6a7ac8','#a86ab8'];let y=0;for(let k=0;k<14;k++){const w=16-k*0.8+Math.sin(k*1.3)*1.4,h=3;P(-w/2,y,-w/2*0.8,w,h,w*0.8,R[k%7]);y+=h}P(-6,y,-5,12,3,10,R[0]);OBJGEO.rainbowrock=mk([[R,'stone']])}
    // 82 smołowa kałuża z bąblami i zatopioną gałęzią
    {const K1='#141210',K2='#1e1a16',K3='#2a2420';P(-14,0,-12,28,1.2,24,K1);P(-10,1.2,-8,20,1,16,K2);for(const [x,z,s] of [[-4,-2,3],[3,3,2.4],[6,-4,1.8],[-7,4,2],[0,6,1.4]])P(x,1.6,z,s,s*0.7,s,K3);P(8,0,6,2,12,2,'#3a2e24');P(8,10,6,6,1.6,1.6,'#3a2e24');P(-12,0,-10,4,3,3,'#3a2e24');OBJGEO.tarpit=mk([[[K1,K2,K3],'stone']])}
    // 83 drzewo latarni: skręcony pień z korzeniami, warstwowa korona z prześwitami, latarnie z daszkami i ramkami na łańcuszkach, świetliki
    {const T1='#3a2a1e',T2='#4a3626',T3='#2e2018',L1='#2a4a24',L2='#34582c',L3='#3e6634',L4='#24401e',LA='#ffc850',LB='#ff9a3a',FR='#2a2420';
     for(let y=0;y<30;y+=3){const o=Math.sin(y*0.15)*0.8;P(-3+o,y,-3,6,3,6,y%6?T1:T3)}for(const [x,z,w,d] of [[3,-1,6,2],[-9,-1,6,2],[-1,3,2,7],[-1,-10,2,7]])P(x,0,z,w,2,d,T2);
     P(2,18,-1,11,2.4,2.4,T2);P(12,18,-1,2.4,6,2.4,T1);P(-13,22,-1,11,2.4,2.4,T2);P(-13,22,-1,2.4,5,2.4,T1);P(-1,24,2,2.4,2.4,10,T2);P(-1,26,-12,2.4,2.4,11,T2);
     P(-17,28,-17,34,6,34,L4);P(-16,34,-16,32,7,32,L1);P(-12,41,-12,24,7,24,L2);P(-7,48,-7,14,5,14,L3);P(-3,53,-3,6,3,6,L2);for(const [x,z,w] of [[10,-10,10],[-22,-4,10],[-6,12,11],[8,8,9],[-14,-18,9]])P(x,26,z,w,8,w,[L2,L3,L1][Math.abs(x+z)%3]);
     for(const [x,z] of [[-17,-6],[17,4],[-2,-17],[4,17],[-12,15],[13,-14]])P(x,30,z,1,1,1,L4);
     for(const [x,z,l] of [[-14,-14,6],[12,-12,8],[-12,12,5],[13,12,7],[0,-15,9],[-15,0,6],[15,0,5],[2,15,8],[-6,-8,4],[7,6,5]]){const c=(Math.abs(x)+Math.abs(z))%2?LA:LB;P(x+0.35,28-l,z+0.35,0.3,l,0.3,FR);P(x-0.8,28-l-0.6,z-0.8,2.2,0.6,2.2,'#3a2a1e');P(x-0.4,28-l-1.2,z-0.4,1.4,0.6,1.4,'#3a2a1e');P(x-0.6,28-l-4,z-0.6,1.8,3,1.8,c);for(const [ax,az] of [[-0.7,-0.7],[0.9,-0.7],[-0.7,0.9],[0.9,0.9]])P(x+ax,28-l-4.2,z+az,0.25,3.4,0.25,FR);P(x-0.7,28-l-4.6,z-0.7,2,0.6,2,'#3a2a1e')}
     for(let k=0;k<6;k++)P(-12+k*5,10+k*3,(k%2?9:-9),0.5,0.5,0.5,'#fff4a0');OBJGEO.lanterntree=mk([[[T1,T2,T3],'wood']])}
    // 84 szronowe drzewo: srebrzysta kora, gałęzie, warstwy szronu z nawisami śniegu i soplami, lodowe kryształki, zaspy
    {const T1='#c8d4dc',T2='#a8b8c4',T3='#98a8b4',F1='#e8f4fc',F2='#c8e4f4',F3='#ffffff',IC='#b8e0f8';P(-2.5,0,-2.5,5,26,5,T2);for(let y=3;y<24;y+=4)P(-2.7,y,-1,5.4,0.6,2,T3);P(-4,0,-4,8,2.4,8,F3);for(const [x,z] of [[4,2],[-6,3],[2,-6]])P(x,0,z,4,1.6,3,F1);
     P(2,14,-1,9,2,2,T1);P(9,14,-1,2,6,2,T2);P(-11,18,-1,9,2,2,T1);P(-11,18,-1,2,5,2,T2);P(-1,20,2,2,2,8,T1);
     for(let k=0;k<7;k++){const s2=28-k*3.8,y=12+k*5.4;P(-s2/2,y,-s2/2,s2,3.6,s2,k%2?F1:F2);P(-s2/2-1,y+3.4,-s2/2-1,s2+2,1,s2+2,F3);for(let q=0;q<8;q++){const a=q*Math.PI/4+k*0.4,r=s2/2+0.2;P(Math.cos(a)*r-0.4,y-2.4-(q%3),Math.sin(a)*r-0.4,0.8,2.4+(q%3),0.8,IC)}}
     P(-1,50,-1,2,5,2,F3);P(-0.5,55,-0.5,1,2,1,IC);for(const [x,y,z] of [[8,22,6],[-9,30,-5],[5,36,-6],[-6,18,8]])P(x,y,z,1.2,1.2,1.2,'#e0f4ff');OBJGEO.frosttree=mk([[[T1,T2,T3],'wood'],[[F1,F2,F3,IC],'crystal']])}
    // 85 wybielony martwy koral i muszle
    {const C1='#f0ece0',C2='#e8d8d0',C3='#d8c8b8';P(-10,0,-8,20,2,16,'#c8b898');for(const [x,z,h] of [[-4,-2,14],[3,2,10],[0,-4,8],[5,-3,12]]){P(x-1,2,z-1,2,h,2,C1);P(x,2+h*0.5,z-1,5,1.4,1.4,C2);P(x+4,2+h*0.5,z-1,1.4,5,1.4,C1);P(x-5,2+h*0.7,z-1,5,1.4,1.4,C3);P(x-5,2+h*0.7,z-1,1.4,4,1.4,C2)}for(const [x,z] of [[-8,5],[7,6]])P(x,2,z,2.4,1.2,2,'#e8b8a0');OBJGEO.deadcoral=mk([[[C1,C2,C3],'bone']])}
    // 86 drzewo oplecione pajęczyną z kokonami, 87 kokony i jaja pająków
    {const T1='#2a2420',T2='#3a322a',WB='#e8e4ec',WB2='#d4d0dc';P(-2.5,0,-2.5,5,32,5,T1);P(2,16,-1,12,2.4,2.4,T2);P(12,16,-1,2.4,10,2.4,T1);P(-13,20,-1,11,2.4,2.4,T2);P(-13,20,-1,2.4,10,2.4,T1);P(-1,28,1,2.4,2.4,10,T2);
     for(const [x,y,z,w,h,d] of [[2,6,-0.2,12,12,0.2],[-12,10,0.4,12,12,0.2],[-0.2,14,2,0.2,12,10]]){const bb=[x,y,z,w,h,d,WB];bb.nc=1;G.push(bb)}
     for(const [x,y,z] of [[12,10,-0.4],[-13,12,-0.4],[-1,20,10]]){P(x-1.2,y,z-1.2,2.4,4,2.4,WB);P(x-0.2,y+4,z-0.2,0.4,2,0.4,WB2)}OBJGEO.webtree=mk([[[T1,T2],'wood']])}
    {const WB='#e8e4ec',WB2='#d4d0dc',GN='#b8c8a0';P(-8,0,-8,16,0.6,16,'#c8c4cc');for(const [x,z,s] of [[-3,-2,4],[2,2,3],[3,-4,2.6],[-4,4,3.2],[0,0,2]]){P(x-s/2,0.6,z-s/2,s,s*1.3,s,WB);P(x-s/3,0.6+s*1.3,z-s/3,s*0.66,s*0.3,s*0.66,WB2)}P(6,0,6,1,10,1,'#3a322a');P(5,4,5,3,5,3,WB);{const bb=[-8,0.6,6,14,6,0.2,WB2];bb.nc=1;G.push(bb)}OBJGEO.cocoon=mk([[[WB,WB2],'cloth']])}
    // 88 kamienna latarnia (tōrō)
    {const S1='#9a968c',S2='#8a867c',S3='#aaa69c';P(-4,0,-4,8,2,8,S2);P(-1.6,2,-1.6,3.2,8,3.2,S1);P(-3.4,10,-3.4,6.8,1.6,6.8,S2);P(-2.6,11.6,-2.6,5.2,4,5.2,S3);P(-1.6,12.4,2.62,3.2,2.4,0.1,'#ffc860');P(-1.6,12.4,-2.72,3.2,2.4,0.1,'#ffc860');P(-5,15.6,-5,10,1.6,10,S2);P(-3.6,17.2,-3.6,7.2,1.4,7.2,S1);P(-1.4,18.6,-1.4,2.8,2,2.8,S3);P(-4,0,3,4,0.8,3,'#5a8a3a');OBJGEO.stonelantern=mk([[[S1,S2,S3],'stone']])}
    // 89 olbrzymie zardzewiałe koło zębate: obręcz z zębami, piasta z nitami, sześć szprych, drugie mniejsze koło, łańcuch, piasek nawiany na dół
    {/* v151: barwy rdzy i miedzi dobrane tak, by shader nie malował na nich słojów drewna */const R1='#a24a2c',R2='#c47a44',R3='#7a3424',R4='#d08a50',MT='#5a5a5e',MT2='#4a4a50',Rr=24,cy=Rr*0.6;
     for(let i=0;i<40;i++){const a=i/40*Math.PI*2,x=Math.cos(a)*Rr,y=cy+Math.sin(a)*Rr;if(y<-2)continue;P(x-2.6,Math.max(0,y-2.6),-2.4,5.2,5.2,4.8,i%4===0?R4:i%3?R1:R2);if(i%2===0){const tx=Math.cos(a)*(Rr+4),ty=cy+Math.sin(a)*(Rr+4);if(ty>0)P(tx-2,ty-2,-1.8,4,4,3.6,R3)}}
     for(let i=0;i<6;i++){const a=i/6*Math.PI*2+0.3;for(let r=5;r<Rr-2;r+=2.6){const x=Math.cos(a)*r,y=cy+Math.sin(a)*r;if(y>0)P(x-1.3,y-1.3,-1.4,2.6,2.6,2.8,R3)}}
     P(-5,cy-5,-3.4,10,10,6.8,MT);P(-3,cy-3,-4.4,6,6,8.8,MT2);for(let k=0;k<8;k++){const a=k/8*Math.PI*2;P(Math.cos(a)*4-0.5,cy+Math.sin(a)*4-0.5,3.4,1,1,0.6,'#8a8a90')}
     const r2=10,cx2=Rr+12,cy2=r2*0.5;for(let i=0;i<20;i++){const a=i/20*Math.PI*2,x=cx2+Math.cos(a)*r2,y=cy2+Math.sin(a)*r2;if(y<-1)continue;P(x-2,Math.max(0,y-2),4,4,4,3.6,i%2?R1:R3);if(i%2===0&&y>1)P(cx2+Math.cos(a)*(r2+3)-1.4,cy2+Math.sin(a)*(r2+3)-1.4,4.4,2.8,2.8,2.8,R2)}P(cx2-2.4,cy2-2.4,3.4,4.8,4.8,5,MT);
     for(let k=0;k<10;k++)P(-Rr-14+k*2.4,0.6+(k%2)*0.4,8+Math.sin(k)*1.5,2.2,1,1.4,k%2?MT:MT2);
     P(-Rr-8,0,-10,Rr*2+28,2,20,'#6a5a46');P(-Rr-4,2,-6,14,3,12,'#7a6a52');P(Rr-4,2,-8,10,2.4,14,'#7a6a52');for(const [x,z] of [[-20,8],[18,-8],[10,9]])P(x,0,z,5,3,4,'#4a3a2a');
     OBJGEO.gear=mk([[[R1,R2,R3,R4,MT,MT2],'metal']])}
    // 90 rury: dwa pionowe kominy z kołnierzami, poziomy przewód z kolanami, manometr, koło zaworu, nity, kałuża oleju, para (bez kolizji)
    {const R1='#b86a3a',R2='#c47a44',R3='#7a3424',MT='#4a4a50',MT2='#5a5a62',VR='#c8302a';
     for(const sx of [-1,1]){for(let y=0;y<26;y+=6.5)P(sx*10-2,y,-2,4,6.5,4,y%13?R1:R2);for(let y=0;y<26;y+=6.5)P(sx*10-2.5,y,-2.5,5,0.8,5,MT2);P(sx*10-3,0,-3,6,2,6,MT)}
     P(-12,24,-2,24,4,4,R1);for(let x=-10;x<10;x+=4)P(x,23.6,-2.5,0.8,4.8,5,MT2);P(-12.6,23,-2.6,4.2,6,5.2,MT);P(8.4,23,-2.6,4.2,6,5.2,MT);
     P(-1,28,-1,2,4,2,MT);P(-3.4,32,-0.5,6.8,0.8,1,VR);P(-0.5,29.6,-3.4,1,5.6,0.8,VR);P(-0.6,32,-0.6,1.2,0.8,1.2,'#e8c040');
     P(4,18,1.8,3,3,1,'#2a2a2e');P(4.3,18.3,2.6,2.4,2.4,0.3,'#f4f0e6');P(5.3,19.2,2.95,0.3,1.2,0.1,'#c8302a');P(4.8,21,1.9,1,1.6,0.8,MT);
     P(-8,8,-6,2,2,4,R3);P(-8,0,-10,2,10,2,R3);P(-14,0,-8,28,0.6,14,'#5a4a3a');P(2,0.6,4,8,0.2,5,'#141210');
     /* v151: para jako nieregularne kłęby zamiast schodkowej kolumny */{const PU=(x,y,z,r,c)=>{for(const [ox,oy,oz,k] of [[0,0,0,1],[r*0.45,r*0.25,r*0.2,0.7],[-r*0.4,r*0.35,-r*0.25,0.65],[r*0.1,r*0.6,-r*0.35,0.55]]){const w=r*k;const bb=[x+ox-w/2,y+oy,z+oz-w/2,w,w*0.8,w,c];bb.nc=1;G.push(bb)}};/* v158: para animowana cząstkami */void PU}OBJGEO.pipe=mk([[[R1,R2,R3,MT,MT2],'metal']])}
    // ===== v201: dekoracje 8 nowych biomów (8 vox = 1 m) =====
    {const Pn=(...b)=>{P(...b);G[G.length-1].nc=1};
    // 91 stary omszały dąb lasu mgieł: gruby skręcony pień, korzenie, konary, gęsta ciemna korona, zwisające brody porostów, huby
    {const BK='#4a3a2a',BK2='#3a2c20',MS='#5a7a3a',MS2='#7a9a5a',LV='#2f4a26',LV2='#3a5a2e',LV3='#24381e',LC='#8a9a7a';
     P(-5,0,-5,10,30,10,BK);P(-4,30,-4,8,8,8,BK2);for(const [x,z,w,d] of [[-9,-2,4,4],[5,-3,5,4],[-3,5,4,5],[-2,-9,4,4],[6,4,4,4]])P(x,0,z,w,4,d,BK2);
     for(const [x,y,z,w,h,d] of [[-5.2,4,-2,0.6,20,4],[4.6,8,-3,0.6,16,5],[-2,2,4.6,4,18,0.6]])P(x,y,z,w,h,d,MS);
     for(const [x,y,z,w,d] of [[5,22,-1,16,4],[-21,26,-2,16,4],[-2,24,5,4,16],[-1,28,-21,4,16]])P(x,y,z,w,4,d,BK2);
     for(const [x,y,z,w,h,d,c] of [[-28,34,-26,56,12,52,LV],[-22,46,-20,44,10,40,LV2],[-14,56,-12,28,8,24,LV],[-32,30,-8,14,8,18,LV3],[18,32,-14,14,10,20,LV3],[-10,30,18,22,8,12,LV2],[-8,28,-34,18,8,10,LV3]])Pn(x,y,z,w,h,d,c);
     for(const [x,z,h] of [[-24,-20,10],[20,-18,14],[-26,10,12],[14,16,9],[-6,22,11],[24,4,13],[-18,-26,8],[4,-28,12]])P(x,34-h,z,0.8,h,0.8,LC);
     for(const [x,y,z] of [[5,10,-1],[-5.6,16,1],[1,20,5]])P(x,y,z,3,0.8,2.4,'#c8a878');P(-11,0,-11,22,0.5,22,MS);OBJGEO.mistoak=mk([[[BK,BK2],'wood']])}
    // 92 omszały głaz z grzybkami
    {P(-7,0,-6,14,9,12,'#6e6a66');P(-5,9,-4,10,3,8,'#7a7672');P(-7.2,6,-6.2,14.4,4,12.4,'#4f6a32');P(-5,10,-4.2,10,2.2,8.4,'#5a7a3a');for(const [x,z,c] of [[8,2,'#c84a3a'],[8.6,-2,'#e8dcc8'],[-8.4,3,'#c84a3a']]){P(x-0.3,0,z-0.3,0.6,1.6,0.6,'#e8e0d0');P(x-1,1.6,z-1,2,0.8,2,c)}OBJGEO.mossstone=mk([[['#6e6a66','#7a7672'],'stone']])}
    // 93 złamana marmurowa kolumna z kanelurami i odłamanym bębnem
    {const MB='#d8d2c4',MB2='#c4bcac',MB3='#b0a898';P(-8,0,-8,16,3,16,MB2);P(-6.5,3,-6.5,13,2,13,MB);P(-4.5,5,-4.5,9,26,9,MB);for(const [x,z,w,d] of [[-4.7,-2,0.4,1],[4.3,1,0.4,1],[-1,-4.7,1,0.4],[1.5,4.3,1,0.4],[-4.7,2.4,0.4,1],[4.3,-2.6,0.4,1]])P(x,5,z,w,26,d,MB3);
     for(const [x,z,h] of [[-4.5,-4.5,4],[0,-4.5,2],[-4.5,0,3],[1.5,1.5,1.5]])P(x,31,z,4.5,h,4.5,MB);P(10,0,-4,16,9,9,MB2);P(26,0,-3,2,8,7,MB3);P(-14,0,6,6,2,4,MB3);P(-10,0,8,3,1,3,MB2);OBJGEO.column=mk([[[MB,MB2],'stone']])}
    // 94 fragment akweduktu: trzy łuki, kanał na szczycie, odłamany koniec i pnącza
    {const S1='#c8b898',S2='#b4a484',S3='#9a8a6a',VN='#4f8a3a';for(const x of [-50,-18,14]){P(x,0,-6,8,56,12,S1);P(x-1,0,-7,10,4,14,S2);for(let k=0;k<5;k++)P(x-1,10+k*10,-6.4,10,0.6,12.8,S3)}
     for(const x0 of [-42,-10]){for(let k=0;k<7;k++){const a=k/6*Math.PI,cx=x0+12+Math.cos(a)*-12,cy=46+Math.sin(a)*9;P(cx-2.4,cy,-6,4.8,4,12,S2)}}
     P(-52,56,-7,74,8,14,S1);P(-52,64,-7,74,2,3,S2);P(-52,64,4,74,2,3,S2);P(-52,64,-4,74,0.6,8,'#5a8ab0');for(const [x,y,z,w,h,d] of [[24,0,-4,10,6,8],[30,0,4,6,4,6],[22,6,-2,6,4,6]])P(x,y,z,w,h,d,S2);P(14,56,-7,6,4,14,S1);
     for(const [x,h] of [[-50,30],[-17,22],[15,40]])P(x-0.4,56-h,6,1.2,h,0.6,VN);for(const [x,h] of [[-44,18],[-6,26]])P(x,64-h,-7.4,1,h,0.6,VN);OBJGEO.aqueduct=mk([[[S1,S2],'stone']])}
    // 95 bezgłowy posąg na cokole (głowa leży obok)
    {const MB='#d0cabc',MB2='#b8b0a0',MB3='#a49c8c';P(-8,0,-8,16,4,16,MB2);P(-7,4,-7,14,6,14,MB);P(-6.6,9.4,-6.6,13.2,0.8,13.2,MB3);P(-4,10,-2.5,8,14,5,MB);P(-5,24,-3,10,8,6,MB);P(-3,10,-3,6,14,0.6,MB3);P(5,26,-1.5,3,10,3,MB);P(5,36,-1.5,3,2,3,MB3);P(-8,22,-1.5,3,10,3,MB);P(-1.5,32,-1.5,3,2,3,MB3);
     P(9,0,6,6,6,6,MB);P(10,2,11.8,1.2,1,0.4,'#7a7468');P(12.6,2,11.8,1.2,1,0.4,'#7a7468');P(11.4,0,12,1,1.6,0.4,MB3);P(9,5.6,6,6,1,6,MB3);OBJGEO.rstatue=mk([[[MB,MB2],'stone']])}
    // 96 mozaika w trawie: koło z gwiazdą, brakujące płytki
    {const T=['#c8a050','#3a6a9a','#a8402a','#e8e0d0','#2a7a5a'];for(let i=-15;i<15;i+=2)for(let j=-15;j<15;j+=2){const d=Math.hypot(i+1,j+1);if(d>15)continue;if(Math.abs(Math.sin(i*12.9+j*78.2)*43758)%1<0.12)continue;const c=d<4?T[0]:d<6?T[2]:d<9?(((Math.atan2(j,i)*8/Math.PI)|0)%2?T[1]:T[3]):d<11?T[4]:d<13?T[3]:T[1];P(i,0,j,2,0.4,2,c)}OBJGEO.mosaic=mk()}
    // 97 burzowa iglica: stożek z warstw, metalowy pręt, świecący kryształ i lewitujące odłamki, ślady osmalenia
    {const SP='#4a4a54',SP2='#5a5a66',SP3='#3a3a44';for(let k=0;k<9;k++){const w=14-k*1.4;P(-w/2,k*8,-w/2,w,8,w,k%2?SP:SP2)}for(const [x,z] of [[-8,-2],[6,4],[-2,7]])P(x,0,z,4,6,4,SP3);P(-0.4,72,-0.4,0.8,14,0.8,'#8a8a90');P(-2,86,-2,4,6,4,'!#9ad8ff');P(-1,92,-1,2,3,2,'!#e8f6ff');
     for(const [x,y,z] of [[6,80,0],[-6,84,3],[2,90,-6]])P(x,y,z,1.6,2.4,1.6,'!#7ac8ff');P(-10,0,-10,20,0.4,20,'#26262c');for(let k=0;k<5;k++)P(-6+k*3,8+k*12,6.2-k*0.6,0.6,4,0.4,'!#7ac8ff');OBJGEO.stormspire=mk([[[SP,SP2],'stone']])}
    // 98 trzaskający kryształ burzy
    {P(-4,0,-4,8,1,8,'#3a3a44');for(const [x,z,w,h,c] of [[0,0,2.4,10,'!#7ac8ff'],[2.4,1,1.6,6,'!#b8e4ff'],[-2,1.6,1.4,7,'!#5aa8ff'],[0.6,-2.4,1.2,5,'!#e8f6ff']])for(let k=0;k<3;k++){const ww=w*(1-k*0.25);P(x-ww/2,k*h/3,z-ww/2,ww,h/3+0.02,ww,c)}OBJGEO.stormcrystal=mk()}
    // 99 spalone drzewo: zwęglony pień, kikuty konarów, żarzące się pęknięcia, popiół
    {const CH='#1e1a18',CH2='#2a2420',EM='!#ff6a1a';P(-3,0,-3,6,44,6,CH);P(-2,44,-2,4,8,4,CH2);for(const [x,y,z,w,h,d] of [[3,26,-1,10,2.4,2.4],[-12,32,0,12,2.4,2.4],[-1,22,3,2.4,2.4,9],[-1,36,-10,2.4,2.4,10],[12,26,-1,2.4,6,2.4],[-12,34,0,2.4,5,2.4]])P(x,y,z,w,h,d,CH2);
     for(const [x,y,z,w,h,d] of [[3.05,8,-1,0.2,6,0.6],[-3.25,14,0.5,0.2,8,0.6],[0.5,4,3.05,0.6,5,0.2],[-1,20,-3.25,0.6,7,0.2]])P(x,y,z,w,h,d,EM);for(const [x,z] of [[-6,-2],[4,4],[-2,6]])P(x,0,z,4,2,3,CH2);P(-8,0,-8,16,0.4,16,'#4a4846');OBJGEO.burnttree=mk([[[CH,CH2],'wood']])}
    // 100 tlący się pień z żarem i iskrami
    {P(-5,0,-5,10,7,10,'#221c18');P(-4,7,-4,8,1,8,'#3a2a1a');P(-3,7.6,-3,6,0.8,6,'!#ff6a1a');P(-1.6,8,-1.6,3.2,0.8,3.2,'!#ffc04a');for(const [x,z] of [[-7,2],[6,-3],[3,6]])P(x,0,z,2,1.2,2,'#2a2420');P(-7.2,0,1.6,0.8,0.5,0.8,'!#ff6a1a');P(6,1,-3,0.6,0.4,0.6,'!#ff8a2a');P(-8,0,-8,16,0.3,16,'#4a4846');OBJGEO.emberstump=mk([[['#221c18'],'wood']])}
    // 101 płacząca wierzba: pochylony pień, kopuła korony, zasłony zwisających gałązek
    {const BK='#5a4a34',BK2='#4a3c2a',L1='#7ab048',L2='#8ac058',L3='#6aa03c';P(-4,0,-4,8,14,8,BK);P(-3,14,-3,7,12,7,BK2);P(-2,26,-1,6,8,6,BK);for(const [x,z,w,d] of [[-8,-1,4,3],[4,-3,4,3],[-2,4,3,4]])P(x,0,z,w,3,d,BK2);
     for(const [x,y,z,w,h,d,c] of [[-22,34,-22,44,10,44,L1],[-26,32,-16,52,8,32,L1],[-16,32,-26,32,8,52,L2],[-16,44,-16,32,6,32,L2],[-10,50,-10,20,4,20,L1],[-26,30,-12,8,6,24,L3],[18,30,-12,8,6,24,L3]])Pn(x,y,z,w,h,d,c);
     for(let k=0;k<40;k++){const a=k/40*Math.PI*2,r=21+(k%3)*2,x=Math.cos(a)*r,z=Math.sin(a)*r,h=18+((k*7)%9);P(x,34-h,z,1.4,h,1.4,k%2?L1:L2)}for(let k=0;k<14;k++){const a=k/14*Math.PI*2+0.2,r=12;P(Math.cos(a)*r,16,Math.sin(a)*r,1.2,18,1.2,L3)}OBJGEO.willow=mk([[[BK,BK2],'wood']])}
    // 102 kępa pałki wodnej i trzcin
    {for(let k=0;k<11;k++){const x=Math.sin(k*2.3)*4,z=Math.cos(k*1.7)*4,h=12+(k*5)%8;P(x,0,z,0.6,h,0.6,k%3?'#5a8a3a':'#6a9a42');if(k%2===0)P(x-0.5,h,z-0.5,1.6,3.6,1.6,'#6a4228')}for(let k=0;k<6;k++)P(Math.sin(k*4.1)*5-1,0,Math.cos(k*3.3)*5,1.6,6,0.3,'#7aa84a');OBJGEO.cattail=mk()}
    // 103 rząd winorośli na palikach z drutem i kiściami winogron
    {const PS='#6a4a2a',VL='#5a8a32',VL2='#6a9a3a';for(const x of [-20,0,20])P(x-0.6,0,-0.6,1.2,15,1.2,PS);P(-20,13,-0.2,40,0.3,0.3,'#8a8a8a');P(-20,8,-0.2,40,0.3,0.3,'#8a8a8a');
     for(let k=0;k<10;k++){const x=-19+k*4;Pn(x,7,-2.4,4.4,7,4.8,k%2?VL:VL2);if(k%2===0){P(x+1,5,-2.8,1.6,2.4,1.2,'#5a2a6a');P(x+1.3,3.8,-2.6,1,1.2,0.8,'#4a1a5a')}else P(x+1.5,5.2,2,1.4,2,1,'#8ab040')}for(const x of [-20,0,20])P(x-1.5,0,-1.5,3,0.6,3,'#5a4030');OBJGEO.vinerow=mk([[[PS],'wood']])}
    // 104 tłocznia wina: kadź, śruba z belką, beczki, daszek
    {const W1='#7a5030',W2='#5a3a22',IR='#3a3a40';for(let k=0;k<12;k++){const a=k/12*Math.PI*2;P(Math.cos(a)*8-1.6,0,Math.sin(a)*8-1.6,3.2,8,3.2,k%2?W1:W2)}P(-7,0,-7,14,1,14,W2);P(-7,6,-7,14,1.2,14,'#5a2a4a');P(-1,0,-1,2,22,2,IR);P(-12,18,-1,24,2.4,2.4,W1);P(-2,20,-2,4,2,4,IR);
     for(const [x,z] of [[16,-6],[16,4],[-18,6]]){P(x-3,0,z-3,6,9,6,W1);P(x-3.2,1.5,z-3.2,6.4,0.6,6.4,IR);P(x-3.2,7,z-3.2,6.4,0.6,6.4,IR)}P(22,0,-12,1.4,24,1.4,W2);P(-24,0,-12,1.4,24,1.4,W2);P(22,0,12,1.4,24,1.4,W2);P(-24,0,12,1.4,24,1.4,W2);Pn(-26,24,-14,50,2,28,'#a8603a');Pn(-26,26,-14,50,1,28,'#8a4a2a');OBJGEO.winepress=mk([[[W1,W2],'wood']])}
    // 105 kurhan: kopiec z darnią, dolmen przy wejściu, menhir na szczycie
    {const GR='#5a7a3a',GR2='#4a6a30',ST='#8a8478',ST2='#6e6a62';for(let k=0;k<6;k++){const r=26-k*4.2;P(-r,k*2.6,-r,r*2,2.8,r*2,k%2?GR:GR2)}P(-3,15,-3,6,18,6,ST);P(-2,33,-2,4,3,4,ST2);for(let k=0;k<3;k++)P(-3.1,18+k*5,-1,0.3,2,2,'!#9affd0');
     P(-10,0,24,4,14,4,ST);P(6,0,24,4,14,4,ST);P(-11,14,22,22,4,8,ST2);P(-6,0,26,12,12,0.6,'#1a1612');for(const [x,z] of [[-30,-6],[28,8],[-18,24],[20,-24]])P(x,0,z,4,3,3,ST2);OBJGEO.kurhan=mk([[[ST,ST2],'stone']])}
    // 106 krąg kamieni: dziesięć menhirów z nadprożami, ołtarz, runy świecące nocą
    {const ST='#8a8478',ST2='#7a746a',ST3='#9a948a';for(let k=0;k<10;k++){const a=k/10*Math.PI*2,x=Math.cos(a)*28,z=Math.sin(a)*28,h=20+(k*7)%8;P(x-3,0,z-3,6,h,6,k%2?ST:ST3);P(x-3.1,h*0.5,z-1,0.3,3,2,'!#9affd0');P(x-1,h*0.5,z-3.1,2,3,0.3,'!#9affd0');if(k%3===0){const a2=(k+1)/10*Math.PI*2;P(Math.min(x,Math.cos(a2)*28)-3,h,Math.min(z,Math.sin(a2)*28)-3,Math.abs(Math.cos(a2)*28-x)+6,4,Math.abs(Math.sin(a2)*28-z)+6,ST2)}}
     P(-7,0,-4,14,6,8,ST2);P(-7.2,6,-4.2,14.4,0.6,8.4,'#6a6058');P(-2,6.6,-1,4,0.4,2,'!#9affd0');for(let k=0;k<6;k++){const a=k/6*Math.PI*2;P(Math.cos(a)*12-1,0,Math.sin(a)*12-1,2,0.4,2,'#c8c0b0')}OBJGEO.stonecircle=mk([[[ST,ST2,ST3],'stone']])}
    // 107 rozcięta geoda: dwie skalne połówki, wnętrze wyłożone kryształami
    {/* v204: zaokrąglona, niższa kopuła skalna rozcięta na pół (wcześniej płaskie bloki 28 j. wysokości wyglądały jak czarne ściany) */
     const RK='#8a8078',RK2='#9a9088',RK3='#7a726a',AG='#d8d0e0',AG2='#b8a8c8',C1='!#c890ff',C2='!#7ae8e0',C3='!#ff9ad8',R=12,TH=2.6,G=4.5,ST=1.6;
     for(const sd of [-1,1])for(let y=0,i=0;y<R-0.5;y+=ST,i++){const r=Math.sqrt(R*R-(y+ST/2)*(y+ST/2)),ri=r-TH;
       for(let z=-r;z<r;z+=1.6){const zc=z+0.8,w2=r*r-zc*zc;if(w2<=0.4)continue;const w=Math.sqrt(w2),wi=ri>0&&ri*ri-zc*zc>0?Math.sqrt(ri*ri-zc*zc):0,col=(i+Math.floor((zc+20)/5))%3===0?RK3:i%2?RK:RK2;
         const x0=G+wi,x1=G+w;P(sd>0?x0:-x1,y,z,x1-x0,ST+0.02,1.62,col);
         if(wi>0){P(sd>0?x0-0.25:-x0,y,z,0.25,ST+0.02,1.62,i%2?AG:AG2);const hh=((Math.floor(zc*3)+i*7)%5);if(hh<2&&y<R-3){const cw=0.6+hh*0.3;P(sd>0?x0-0.25-cw:-x0+0.25,y+0.2,z+0.4,cw,0.9+hh*0.4,0.8,hh?C2:C1)}if(hh===3&&y<R-3)P(sd>0?x0-0.9:-x0+0.25,y+0.5,z+0.2,0.65,0.6,0.6,C3)}}}
     for(let k=0;k<7;k++){const x=-1.4+((k*7)%5)*0.7,z=-8+k*2.6;P(x-0.5,0,z,1.0,1.6+(k%3)*1.2,1.0,k%2?C1:C2)}P(-16,0,-14,32,0.3,28,'#6a6460');
     for(const [x,z,w,h] of [[-17,-6,3,2],[16,4,2.6,1.6],[-12,12,2.2,1.4],[13,-11,3,1.8]])P(x,0,z,w,h,w,RK2);OBJGEO.geode=mk([[[RK,RK2,RK3,AG,AG2],'stone']])}
    // 108 kępa kolorowych kryształów
    {P(-5,0,-5,10,1,10,'#5a5450');for(const [x,z,w,h,c] of [[0,0,2.6,12,'!#c890ff'],[3,1,1.8,7,'!#7ae8e0'],[-2.6,2,1.6,8,'!#ff9ad8'],[1,-3,1.4,6,'!#e0c8ff'],[-2,-2,1.2,5,'!#7ae8e0']])for(let k=0;k<3;k++){const ww=w*(1-k*0.25);P(x-ww/2,k*h/3,z-ww/2,ww,h/3+0.02,ww,c)}OBJGEO.crystalcl=mk()}
    // 109 labirynt ruin: kamienne mury z przejściami, brama z rogatą czaszką, arena z ołtarzem w środku (leże minotaura)
    {const S1='#a89a80',S2='#948670',S3='#7e7260',H=22,T=3,Lw=(x,z,w,d)=>P(x,0,z,w,H,d,(x+z)%3?S1:S2);const R=92;
     Lw(-R,-R,R*2,T);Lw(-R,R-T,R-14,T);Lw(14,R-T,R-14,T);Lw(-R,-R,T,R*2);Lw(R-T,-R,T,R*2);
     Lw(-70,-70,110,T);Lw(-70,-70,T,60);Lw(-70,12,T,58);Lw(67,-70,T,100);Lw(-46,67,113,T);Lw(-46,-46,T,92);Lw(-46,-46,70,T);Lw(43,-46,T,70);Lw(-22,43,68,T);Lw(-22,-22,T,44);Lw(20,-22,T,30);Lw(-22,-22,22,T);Lw(4,20,40,T);Lw(-68,40,22,T);Lw(46,-20,21,T);Lw(-90,-30,20,T);Lw(70,30,20,T);
     for(const [x,z] of [[-60,-88],[40,-92],[-92,40],[88,-10],[0,65],[-30,10]])P(x,H-6,z,8,6,T+0.4,'#6a6050');
     P(-14,0,R-6,4,30,6,S2);P(10,0,R-6,4,30,6,S2);P(-14,30,R-6,28,4,6,S1);P(-3,34,R-5,6,6,4,'#e8e0c8');for(const d of [-1,1]){P(d*6-1,36,R-4.6,2,2,2,'#e8e0c8');P(d*9-1,38,R-4.6,2,4,2,'#e8e0c8')}P(-2,35,R-3.2,1.2,1.2,0.4,'#1a1410');P(1,35,R-3.2,1.2,1.2,0.4,'#1a1410');
     P(-6,0,-4,12,4,8,S3);P(-6.2,4,-4.2,12.4,0.6,8.4,'#6a2a22');for(let k=0;k<8;k++){const a=k/8*Math.PI*2;P(Math.cos(a)*14-1,0,Math.sin(a)*14-1,2,8,2,S2)}for(const [x,z] of [[-10,8],[9,-9],[12,6]]){P(x,0,z,3,1.2,2,'#e8e0c8')}OBJGEO.labirynt=mk([[[S1,S2,S3],'stone']])}
    // ===== v209: dekoracje mrocznych biomów =====
    // 110 wisielcze drzewo: czarny, skręcony pień, nagie konary, pętle i klatka
    {const B1='#1e1a18',B2='#141210',RP='#6a5a3e';P(-3,0,-3,6,34,6,B1);P(-2.5,34,-2.5,5,6,5,B2);for(const [x,z,w,d] of [[-6,-1,3,3],[3,-2,3,3],[-1,3,3,3]])P(x,0,z,w,3,d,B2);P(-3.3,10,-1,0.4,8,2,'#0a0908');P(2.9,18,-1.5,0.4,6,2,'#0a0908');P(-1,22,2.9,2,6,0.4,'#0a0908');for(const [x,y,z] of [[-22,38,-1],[22,30,-1],[6,48,-1],[-8,44,-1]])P(x,y,z,1.4,1.4,1.4,'#0a0a0a');
     P(2,26,-1,22,3,3,B1);P(22,24,-1,3,6,3,B2);P(-22,30,-1,22,3,3,B1);P(-24,30,-1,3,8,3,B2);P(-1,32,2,3,3,18,B1);P(-1,22,-20,3,3,18,B2);P(6,38,-1,3,10,3,B2);P(-8,36,-1,3,8,3,B2);
     for(const [x,z,h] of [[14,0,10],[-14,0,12],[0,14,9]]){P(x,29-h,z,0.6,h,0.6,RP);P(x-1.4,27-h,z-1.4,2.8,0.6,2.8,RP);P(x-1.6,24.6-h,z-0.3,0.6,2.4,0.6,RP);P(x+1,24.6-h,z-0.3,0.6,2.4,0.6,RP);P(x-1,24-h,z-0.3,2.6,0.6,0.6,RP)}
     {const cx=-1,cz=-14,cy=10;P(cx,cy+8,cz,0.6,4,0.6,'#3a3a3e');for(const [a,b] of [[-3,-3],[3,-3],[-3,3],[3,3]])P(cx+a-0.3,cy,cz+b-0.3,0.6,8,0.6,'#3a3a3e');P(cx-3.3,cy+7.6,cz-3.3,6.6,0.6,6.6,'#3a3a3e');P(cx-3.3,cy,cz-3.3,6.6,0.6,6.6,'#3a3a3e');P(cx-1,cy+0.6,cz-1,2.4,2,1.6,'#d8d0bc');P(cx-0.8,cy+2.6,cz-0.6,1.8,1.6,1.4,'#e0d8c4')}
     OBJGEO.gallowtree=mk([[[B1,B2],'wood']])}
    // 111 szubienica z klatką
    {const W1='#3a2e22',W2='#2a2018',IR='#3a3a3e';P(-1.5,0,-1.5,3,40,3,W1);P(-1.5,38,-1.5,22,3,3,W1);P(1,30,-1,2,8,2,W2);P(16,28,-0.3,0.6,10,0.6,IR);
     for(const [a,b] of [[-4,-4],[4,-4],[-4,4],[4,4]])P(16+a-0.3,14,b-0.3,0.6,14,0.6,IR);P(11.7,27.6,-4.3,8.6,0.8,8.6,IR);P(11.7,14,-4.3,8.6,0.8,8.6,IR);for(const k of [-2,0,2])P(16+k-0.2,14,-4.3,0.4,14,0.4,IR);
     P(14.5,14.8,-1.5,3,2,2.4,'#d8d0bc');P(15,16.8,-1,2.2,2,1.8,'#e4dcc8');P(15.2,18.8,-0.8,1.8,1.8,1.6,'#e4dcc8');P(15.5,19.6,0.75,0.4,0.4,0.1,'#141210');P(16.4,19.6,0.75,0.4,0.4,0.1,'#141210');P(-5,0,-5,10,1,10,'#3a3026');OBJGEO.gibbet=mk([[[W1,W2],'wood']])}
    // 112 stos kości i czaszek
    {const BN='#d8d0bc',BN2='#c4bca6',D='#1a1612';P(-5,0,-4,10,2,8,BN2);P(-4,2,-3,8,2,6,BN);for(const [x,z,r] of [[-2,-1,0],[2,1,1],[0,2,2],[3,-2,0],[-3,2,1]]){P(x-1,3+r*0.4,z-1,2,2,2,BN);P(x-0.6,3.8+r*0.4,z+0.9,0.5,0.5,0.2,D);P(x+0.2,3.8+r*0.4,z+0.9,0.5,0.5,0.2,D)}
     for(const [x,z,w,d] of [[-7,0,6,0.8],[4,-5,0.8,6],[-4,4,7,0.8],[5,3,0.8,5]])P(x,0,z,w,0.8,d,BN2);OBJGEO.bonepile=mk([[[BN,BN2],'stone']])}
    // 113 pulsujący worek mięsny (świeci od środka)
    {const F1='#6a1a1a',F2='#8a2a24',F3='#4a0e0e';P(-6,0,-6,12,2,12,F3);P(-5,2,-5,10,8,10,F1);P(-6,4,-4,12,4,8,F1);P(-4,4,-6,8,4,12,F1);P(-4,10,-4,8,4,8,F2);P(-2.5,14,-2.5,5,2,5,F1);for(const [x,y,z,w,h,d] of [[-5.3,2,-1,0.4,8,0.6],[4.9,3,1,0.4,7,0.6],[-1,2,4.9,0.6,8,0.4],[2,4,-5.3,0.6,6,0.4],[-3,10,-4.2,4,0.4,0.4],[1,8,4.2,3,0.4,0.4]])P(x,y,z,w,h,d,'#3a0606');for(const [x,y,z] of [[3,7,-5.4],[-5.4,8,2],[1,12,-4.2]])P(x,y,z,1.2,1.2,0.4,'#c8a040');P(-3,4,-5.2,6,5,0.4,'!#ff3a3a');P(-5.2,4,-2,0.4,5,4,'!#ff5a3a');P(-1.5,11,-4.2,3,2,0.3,'!#ff6a4a');
     for(const [x,z] of [[-8,3],[7,-4],[5,7],[-6,-8]])P(x,0,z,2,1.2,2,F2);for(const [x,z,h] of [[-6,6,6],[6,-6,5]])P(x,0,z,0.8,h,0.8,'#d8d0bc');OBJGEO.fleshsac=mk([[[F1,F2,F3],'stone']])}
    // 114 przeklęta chata: deski na oknach, krzyże na drzwiach, dziurawy dach
    {const W1='#4a3e30',W2='#3a3026',W3='#5a4a38',RF='#2e2620',BD='#6a5a44';P(-14,0,-10,28,16,20,W1);for(let y=0;y<16;y+=2)P(-14.2,y,-10.2,28.4,0.4,20.4,W2);
     for(let k=0;k<6;k++){P(-16,16+k*2.2,-12+k*0.0,32,1.4,24-k*4,RF);}P(-16,16,-12,32,1.4,24,RF);P(-5,24,-2,6,4,6,'#1a1612');
     P(-3,0,9.8,6,11,0.6,'#2a2018');P(-2.6,6,10.4,5.2,0.6,0.3,'#d8d0bc');P(-0.3,3.6,10.4,0.6,5,0.3,'#d8d0bc');P(-11,7,9.8,6,5,0.4,'#0e0c0a');P(6,7,9.8,6,5,0.4,'#0e0c0a');
     for(const ox of [-11,6]){P(ox-0.5,7.5,10.3,7,1,0.5,BD);P(ox-0.5,10,10.3,7,1,0.5,BD);P(ox+2.5,6.5,10.4,1,6,0.4,BD)}P(-14.4,6,-4,0.6,5,6,'#0e0c0a');P(-14.9,7,-4.5,0.5,1,7,BD);P(-14.9,9.5,-4.5,0.5,1,7,BD);
     P(8,16,4,4,14,4,'#3a3430');for(const [x,z] of [[-12,10.6],[10,10.6]])P(x,0,z,3,3,1.6,'#3a3026');P(-15,0,6,2,6,2,'#4a4038');P(-15.4,6,5.6,2.8,0.6,2.8,'#3a3026');P(13,0,-12,0.6,10,0.6,'#3a3026');P(10,10,-12.3,6,0.6,0.6,'#3a3026');P(-18,0,-14,36,0.4,28,'#2e2a22');for(const [x,z] of [[18,-6],[-19,4]])P(x,0,z,3,5,0.6,W3);OBJGEO.cursedhut=mk([[[W1,W2,W3],'wood'],[[RF],'stone']])}
    // 115 drewniany krzyż na mogile ze świecą
    {P(-3,0,-5,6,1.6,10,'#3a3026');P(-0.6,0,-3,1.2,12,1.2,'#4a3a2a');P(-3,8,-3,6,1.2,1.2,'#4a3a2a');P(1.4,1.6,1,0.8,1.4,0.8,'#e8e0d0');P(1.6,3,1.2,0.4,0.6,0.4,'!#ffb04a');P(-2,1.6,2,1.4,0.6,1,'#5a2a2a');OBJGEO.woodcross=mk([[['#4a3a2a','#3a3026'],'wood']])}
    // 116 dzwonnica przeklętej wsi: kamienna podstawa, drewniana wieża, dzwon, nadpalony krzyż
    {const S1='#5a5650',S2='#4a4640',W1='#3a2e22',W2='#2a2018';P(-10,0,-10,20,22,20,S1);for(let y=0;y<22;y+=4)P(-10.3,y,-10.3,20.6,0.6,20.6,S2);P(-3,0,9.6,6,10,0.6,'#141210');
     for(const [a,b] of [[-8,-8],[6,-8],[-8,6],[6,6]])P(a,22,b,2,26,2,W1);P(-9,22,-9,18,1.4,18,W2);P(-9,46,-9,18,1.4,18,W2);for(let k=0;k<6;k++)P(-11+k*0.6,47.4+k*3,-11+k*0.6,22-k*1.2*2+k*0,2,22-k*2.4,W2);
     P(-3,36,-3,6,7,6,'#6a5a3a');P(-3.6,34.6,-3.6,7.2,1.6,7.2,'#5a4a2e');P(-0.5,33,-0.5,1,2,1,'#3a3026');P(-0.4,66,-0.4,0.8,12,0.8,'#1a1612');P(-3,72,-0.4,6,0.8,0.8,'#1a1612');
     P(-14,0,-14,28,0.4,28,'#2e2a22');for(const [x,z] of [[-13,9],[12,-12],[11,11]]){P(x-0.4,0,z-0.4,0.8,7,0.8,'#3a3026');P(x-2,5,z-0.4,4,0.8,0.8,'#3a3026')}OBJGEO.belltower=mk([[[S1,S2],'stone'],[[W1,W2],'wood']])}
    // 117 obelisk Pustki: czarny, unosi się nad ziemią, blade fioletowe runy
    {const O1='#0e0c12',O2='#1a1620';P(-3,6,-3,6,28,6,O1);P(-2.5,34,-2.5,5,4,5,O2);P(-1.5,38,-1.5,3,3,3,O1);P(-0.6,41,-0.6,1.2,2,1.2,O2);P(-3.5,4,-3.5,7,1.4,7,O2);
     for(const y of [12,19,26])P(-3.1,y,-1,0.3,3,2,'!#7a5aa8');for(const y of [15,23])P(-1,y,-3.1,2,3,0.3,'!#6a4a98');for(const [x,z] of [[-7,-5],[6,-6],[5,6],[-6,5]])P(x-0.8,0,z-0.8,1.6,1.6,1.6,'#2a2830');P(-6,0,-6,12,0.3,12,'#3a3a40');OBJGEO.voidobelisk=mk([[[O1,O2],'stone']])}
    // 118 złamana włócznia z podartym sztandarem
    {P(-0.4,0,-0.4,0.8,26,0.8,'#4a3a2a');P(-0.6,24,-0.6,1.2,1,1.2,'#6a6a70');P(-0.3,26,-0.3,0.6,3,0.6,'#8a8a90');for(let k=0;k<6;k++)P(0.4,22-k*2,-0.15,7-((k*3)%4),2,0.3,k%2?'#5a1a1a':'#3a1414');P(3,10,-0.15,1,3,0.3,'#5a1a1a');P(-3,0,-2,6,0.8,4,'#3a3026');P(1,0.8,0,3,1,1.6,'#d8d0bc');OBJGEO.bannerb=mk([[['#4a3a2a'],'wood']])}
    // 119 szare, martwe drzewo (Pustka, jamy, mięsne bagno)
    {const G1='#5a5a5c',G2='#4a4a4c';P(-2.5,0,-2.5,5,24,5,G1);P(-2,24,-2,4,6,4,G2);for(const [x,z,w,d] of [[-5,-1,2.6,2.6],[2.6,-1.5,2.6,2.6],[-1,2.6,2.6,2.6]])P(x,0,z,w,2,d,G2);P(-2.8,8,-1,0.4,10,2,'#3e3e40');P(-0.5,14,2.6,1.4,6,0.4,'#3e3e40');P(2,18,-1,12,2,2,G1);P(12,18,-1,2,8,2,G2);P(-14,22,-1,14,2,2,G1);P(-14,22,-1,2,9,2,G2);P(-1,20,2,2,2,12,G2);P(-1,26,-12,2,2,12,G1);P(3,28,-1,2,8,2,G2);OBJGEO.greytree=mk([[[G1,G2],'wood']])}
    // 120 wielka pajęczyna między palami
    {const ST='#3a3026',WB='#e8e4dc';P(-12,0,-0.6,1.2,22,1.2,ST);P(11,0,-0.6,1.2,22,1.2,ST);for(let k=0;k<5;k++){const y=4+k*4;P(-11,y,-0.1,22,0.25,0.2,WB)}for(const x of [-8,-3,2,7])P(x,2,-0.1,0.25,19,0.2,WB);
     for(const [x,y,w,h] of [[-10,20,8,0.25],[3,19,8,0.25],[-6,3,0.25,6]])P(x,y,-0.1,w,h,0.2,WB);P(-1.5,9,-0.6,3,4,1.2,'#e0dcd0');P(-1,13,-0.4,2,1.4,0.8,'#d8d4c8');OBJGEO.web=mk([[[ST],'wood']])}
    // 121 krwawe drzewo: czerwone liście, z kory sączy się czerwony sok
    {const B1='#3a1a14',B2='#2a1210',L1='#7a1410',L2='#9a1c14',L3='#5a0e0a',SAP='#8a0a0a';P(-3,0,-3,6,26,6,B1);for(const [x,z,w,d] of [[-6,-1,3,3],[3,-2,3,3]])P(x,0,z,w,3,d,B2);P(3,20,-1,10,3,3,B1);P(-12,22,-1,10,3,3,B1);
     for(const [x,y,z,w,h,d,c] of [[-18,26,-16,36,10,32,L1],[-14,36,-12,28,8,24,L2],[-8,44,-6,16,6,12,L1],[-22,24,-6,10,6,14,L3],[12,24,-10,10,8,16,L3],[-6,30,12,14,8,10,L2],[4,32,-22,12,8,8,L3],[-26,30,4,8,6,10,L1],[16,30,6,8,8,10,L2],[-2,48,-2,8,4,8,L2]])P(x,y,z,w,h,d,c);for(const [x,z,h] of [[-16,-12,6],[14,8,8],[-20,10,5],[6,-18,7],[-4,14,6],[18,-6,5]])P(x,26-h,z,1.2,h,1.2,L3);for(const [x,z] of [[-12,-14],[10,10],[-18,6],[4,-16]])P(x,24-8,z,0.6,0.6,0.6,SAP);
     for(const [x,y,z] of [[3.05,8,0],[-3.05,12,-1],[0,6,3.05]])P(x-0.2,y,z-0.2,0.4,6,0.4,SAP);P(-1,0,3.2,3,0.3,2,SAP);for(const [x,z] of [[-14,8],[10,-12],[6,12]])P(x,0,z,2,0.2,2,L2);OBJGEO.bloodtree2=mk([[[B1,B2],'wood']])}
    // 122 ołtarz krwi: kamienny stół, krąg świec, symbol, czerwona poświata
    {const S1='#4a3e3a',S2='#3a302c';P(-8,0,-5,16,7,10,S1);P(-8.5,7,-5.5,17,1,11,S2);P(-6,8,-3,12,0.3,6,'#6a0a0a');P(-1.5,8.3,-1.5,3,0.3,3,'!#ff2a2a');
     for(let k=0;k<12;k++){const a=k/12*Math.PI*2,x=Math.cos(a)*16,z=Math.sin(a)*16;P(x-0.4,0,z-0.4,0.8,1.6,0.8,'#e8e0d0');P(x-0.2,1.6,z-0.2,0.4,0.6,0.4,'!#ffb04a')}
     for(let k=0;k<24;k++){const a=k/24*Math.PI*2;P(Math.cos(a)*12-0.5,0.05,Math.sin(a)*12-0.5,1,0.2,1,'!#8a1010')}for(const [x,z] of [[-10,8],[10,-8]]){P(x-1,0,z-1,2,14,2,S2);P(x-2.4,14,z-1.4,4.8,1,2.8,S1);P(x-1,15,z-0.6,2,2,1.2,'#d8d0bc')}OBJGEO.bloodaltar=mk([[[S1,S2],'stone']])}
    // ===== v214/v216: dekoracje biomów mitologicznych (dopracowane) =====
    // 123 srebrna brzoza Nawii: smukły biały pień z czarnymi znaczeniami, płaczące srebrne gałęzie, błękitne ogniki
    {const B1='#ecebef',B2='#d4d4dc',BK='#24242a',L1='#c8d4dc',L2='#a8bac6',L3='#dce6ec',L4='#8ea4b2';
     P(-1.8,0,-1.8,3.6,46,3.6,B1);P(-1.4,46,-1.4,2.8,8,2.8,B2);for(const [y,s] of [[3,1],[8,-1],[13,1],[19,-1],[24,1],[30,-1],[35,1],[41,-1]]){P(-1.9,y,s>0?-1.9:0.3,3.8,0.8,1.6,BK);P(s>0?0.6:-1.9,y+2,-1.9,1.3,0.6,3.8,BK)}
     for(const [x,z,w,d] of [[-4,-1,2.4,2],[2,-1.5,2.4,2.4],[-1,2,2,2.4]])P(x,0,z,w,1.6,d,B2);
     const AR=[[1,0,30,12],[-1,0,34,13],[0,1,38,10],[0,-1,27,11],[1,1,42,8],[-1,-1,44,8],[1,-1,36,9],[-1,1,24,10]];
     for(const [ax,az,y,l] of AR){for(let k=0;k<l;k+=2){const x=ax*(1.5+k),z=az*(1.5+k),yy=y+Math.min(k,6)*0.6-Math.max(0,k-6)*0.5;P(x-0.6,yy,z-0.6,1.2,1,1.2,B2);if(k>2&&k%2===0){const hl=7+((k*7+y)%5)*2;P(x-1.4,yy-hl,z-1.4,2.8,hl,2.8,(k+y)%3?L1:L2);P(x-0.9,yy-hl-2,z-0.9,1.8,2,1.8,L3)}}}
     P(-6,44,-6,12,8,12,L1);P(-4,52,-4,8,5,8,L3);P(-9,40,-5,5,6,10,L4);P(4,40,-5,5,6,10,L2);
     for(const [x,y,z] of [[-9,22,-7],[10,26,5],[-5,18,10],[7,31,-9],[0,14,-11],[-12,30,3]])P(x,y,z,0.7,0.7,0.7,'!#9adcff');
     P(-6,0,-6,12,0.3,12,'#7a8088');for(const [x,z] of [[-5,4],[4,-5]])P(x,0,z,1.2,1.2,1.2,'#d8d0bc');OBJGEO.silverbirch=mk([[[B1,B2],'wood']])}
    // 124 kościany łuk: dwa rzędy żeber olbrzyma, czaszka-zwornik ze świecącymi oczodołami, słupy z czaszek, wiszące latarnie
    {const BN='#ddd5c0',BN2='#c4bca6',BN3='#b0a890',D='#14110e';
     for(const z of [-3,3])for(let k=0;k<15;k++){const a=k/14*Math.PI,x=Math.cos(a)*15,y=Math.sin(a)*24,w=k%2?2.6:3.2;P(x-w/2,y,z-1.3,w,3,2.6,k%3?BN:BN2)}
     for(let k=1;k<14;k+=2){const a=k/14*Math.PI;P(Math.cos(a)*15-0.6,Math.sin(a)*24+0.6,-2,1.2,1.2,4,BN3)}
     for(const x of [-17.5,12.5]){for(let j=0;j<4;j++){P(x,j*3,-3,5,3,6,j%2?BN:BN2);P(x+(x<0?3.5:0.3),j*3+0.8,3.05,1.1,1,0.2,D);P(x+(x<0?0.4:3.4),j*3+0.8,3.05,1.1,1,0.2,D)}P(x-0.5,12,-3.5,6,1.2,7,BN3)}
     P(-4,23,-4,8,7,8,BN);P(-3,22,-3,6,2,6,BN2);P(-2.8,25.8,3.9,2.2,2.2,0.3,D);P(0.6,25.8,3.9,2.2,2.2,0.3,D);P(-2.3,26.3,4,1.2,1.2,0.3,'!#7ac8ff');P(1.1,26.3,4,1.2,1.2,0.3,'!#7ac8ff');P(-0.5,24.4,3.95,1,1,0.2,D);for(let i=0;i<5;i++)P(-2.4+i*1.1,22.6,3.95,0.7,1,0.2,i%2?BN3:BN);
     P(-5,29,-1,2,3,2,BN2);P(3,29,-1,2,3,2,BN2);P(-6.4,31,-1,1.6,2.4,1.6,BN3);P(4.8,31,-1,1.6,2.4,1.6,BN3);
     for(const x of [-9,8]){P(x+0.4,13,-0.2,0.3,6,0.3,'#3a3430');P(x-0.6,10.4,-1.2,2.3,2.6,2.3,BN2);P(x-0.2,10.9,-0.8,1.5,1.6,1.5,'!#9adcff')}OBJGEO.bonearch=mk([[[BN,BN2,BN3],'stone']])}
    // 125 ognisko dusz: krąg kamieni, misa na postumencie, wielowarstwowy niebieski płomień, rzeźbione bałwany-kumiry, ogniki
    {const S1='#5e5e66',S2='#4a4a52',S3='#6e6e76',WD='#4a3a2a',WD2='#3a2c20';
     for(let k=0;k<12;k++){const a=k/12*Math.PI*2,h=1.6+(k%3)*0.8;P(Math.cos(a)*8-1.1,0,Math.sin(a)*8-1.1,2.2,h,2.2,k%2?S1:S2)}P(-6,0,-6,12,0.5,12,'#2a2a30');
     P(-2.5,0.5,-2.5,5,2.5,5,S3);P(-1.6,3,-1.6,3.2,2,3.2,S2);P(-3.4,5,-3.4,6.8,1.4,6.8,S1);P(-3.6,6.4,-3.6,7.2,0.8,7.2,S2);
     P(-2.4,7.2,-2.4,4.8,3,4.8,'!#3a90ff');P(-1.8,10.2,-1.8,3.6,3.2,3.6,'!#5ab8ff');P(-1.2,13.4,-1.2,2.4,3,2.4,'!#8ad0ff');P(-0.6,16.4,-0.6,1.2,2.6,1.2,'!#c8ecff');P(0.6,12,-1.6,1,2.5,1,'!#8ad0ff');P(-1.8,11,0.8,1,2,1,'!#5ab8ff');
     for(const [x,z,r] of [[-12,-9,0.6],[12,9,-2.5],[11,-11,2.2]]){P(x-1.2,0,z-1.2,2.4,15,2.4,WD);P(x-1.4,10,z-1.4,2.8,4,2.8,WD2);for(const [fx,fz] of [[0,1.45],[0,-1.45],[1.45,0],[-1.45,0]]){P(x+fx-0.7,11.6,z+fz-0.3,1.4,0.6,0.6,'#1a1410')}P(x-1.6,14,z-1.6,3.2,1,3.2,WD2);P(x-0.8,15,z-0.8,1.6,1.4,1.6,WD);P(x-0.5,4,z+1.25,1,4,0.3,'#7a2a1a')}
     for(const [x,y,z] of [[-6,6,4],[5,9,-5],[3,4,7],[-4,11,-6]])P(x,y,z,0.8,0.8,0.8,'!#9adcff');
     for(const [x,z] of [[-10,4],[9,-3],[2,10]]){P(x-1,0,z-1,2,2,2,'#d8d0bc');P(x-0.6,0.8,z+0.95,0.5,0.5,0.1,'#1a1612');P(x+0.1,0.8,z+0.95,0.5,0.5,0.1,'#1a1612')}OBJGEO.soulfire=mk([[[S1,S2,S3],'stone'],[[WD,WD2],'wood']])}
    // 126 iglica lawowa: czarny kolec z żarzącymi się żyłami, u podstawy jeziorko lawy w skorupie
    {const O1='#1a1414',O2='#2a2020',O3='#120e0e';for(let k=0;k<9;k++){const w=9-k*0.95,o=(k%3-1)*0.4;P(-w/2+o,k*5,-w/2,w,5,w,k%2?O1:O2)}P(-0.5,45,-0.5,1,4,1,O1);P(-0.3,49,-0.3,0.6,2,0.6,O3);
     for(const [x,y,z,w,h,d] of [[-4.6,2,-1,0.3,12,1],[4.3,7,0,0.3,14,1],[-1,13,3.9,1,12,0.3],[0,20,-3.0,1,10,0.3],[1.8,28,1.7,0.3,8,0.6],[-1.5,33,-1.4,0.6,6,0.3]])P(x,y,z,w,h,d,'!#ff5a1a');
     P(-10,0,-10,20,0.6,20,'#221c1a');P(-8,0.2,-8,16,0.5,16,'!#ff6a1a');for(const [x,z,w] of [[-7,-6,5],[3,-7,5],[-7,3,5],[4,4,4],[-2,-8,4]])P(x,0.4,z,w,0.6,w,'#2a2220');for(const [x,z] of [[-12,5],[10,-6],[8,9]])P(x,0,z,3,3,3,O2);OBJGEO.lavaspire=mk([[[O1,O2,O3],'stone']])}
    // 127 spalony olbrzym: posąg w rogatym hełmie, z brodą i lawą w pęknięciach, miecz wbity w ziemię przed nim
    {const S1='#2a2220',S2='#3a302c',S3='#1a1412',S4='#4a3e38',LV='!#ff6a1a',LV2='!#ffb02a';
     P(-16,0,-12,32,4,22,S3);P(-14,4,-10,28,2,18,S4);
     P(-9,6,-4,7,22,7,S1);P(2,6,-4,7,22,7,S1);P(-10,6,-5,9,4,9,S2);P(1,6,-5,9,4,9,S2);P(-10,26,-5,20,6,10,S3);P(-11,32,-6,22,24,12,S2);P(-11.2,40,-6.2,22.4,1.2,12.4,S4);
     P(-17,48,-5,7,8,10,S4);P(10,48,-5,7,8,10,S4);P(-17,30,-3,6,18,6,S1);P(11,30,-3,6,18,6,S1);P(-17,26,1,6,5,6,S2);P(11,26,1,6,5,6,S2);
     P(-5,56,-5,10,11,10,S2);P(-6,64,-6,12,3,12,S1);for(const s of [-1,1]){P(s>0?6:-9,64,-1,3,3,3,S4);P(s>0?8:-11,67,-1,3,5,2.6,S4);P(s>0?9:-12,72,-1,2.6,5,2.4,'#5a4e48')}
     P(-3,60,4.9,2,1.4,0.4,LV2);P(1,60,4.9,2,1.4,0.4,LV2);for(let k=0;k<5;k++)P(-4+k*1.6,52-k%2,4.9,1.4,6+((k*3)%4),0.6,k%2?S1:S3);
     P(-1,-3,9,2,30,2,'#4a4040');P(-0.6,-3,9.4,1.2,30,1.2,LV);P(-5,24,8,10,2,4,S3);P(-1.5,26,8.5,3,6,3,S2);for(const [x,h] of [[-1.5,5],[0.5,7],[-0.5,9]])P(x,27+h*0.4,8.6,1,h,1,LV2);
     for(const [x,y,z,w,h,d] of [[-6,12,2.95,0.4,12,0.3],[5,36,6,0.4,16,0.3],[-9,38,6,0.4,12,0.3],[-12,32,-0.5,0.3,12,0.4],[3,14,2.95,0.3,8,0.3],[-2,44,6,0.3,8,0.3]])P(x,y,z,w,h,d,LV);
     for(const [x,z] of [[-14,8],[13,-9],[12,7]])P(x,4,z,3,1.2,3,LV);OBJGEO.firestatue=mk([[[S1,S2,S3,S4],'stone']])}
    // 128 skała z żarem: kępa bazaltowych słupów z pęknięciami i żarem
    {const O1='#2a2422',O2='#1e1a18',O3='#36302c';for(const [x,z,h,w] of [[-3,-2,9,3],[0,-3,12,3],[2,0,8,3],[-1,1,6,3],[-4,1,5,2.6],[3,-3,4,2.4]]){P(x,0,z,w,h,w,h%2?O1:O3);P(x+0.2,h,z+0.2,w-0.4,0.6,w-0.4,O2)}
     for(const [x,y,z,w,h,d] of [[-3.1,1,-1,0.3,6,1.2],[2.9,1,-2,0.3,8,1],[1,1,-3.1,1.4,9,0.3],[-0.5,1,4.05,1.2,4,0.3]])P(x,y,z,w,h,d,'!#ff6a1a');P(-5,0,-5,10,0.4,10,'#1a1614');for(const [x,z] of [[-5,4],[5,3]])P(x,0.3,z,1.2,0.4,1.2,'!#ffb02a');OBJGEO.emberrock=mk([[[O1,O2,O3],'stone']])}
    // 129 brama torii: czerwone słupy na kamiennych cokołach, podwójna belka, tablica, lina shimenawa z papierowymi zygzakami
    {const RD='#c82a1e',RD2='#a8221a',BK='#1a1210',ST='#8a8680';for(const x of [-12.2,9.8]){P(x-1,0,-2,4.4,2,4.4,ST);P(x,2,-1,2.4,28,2.4,RD);P(x-0.4,2,-1.4,3.2,2.4,3.2,BK)}
     P(-17,30,-2,34,2.6,4,BK);P(-16,27.4,-1.6,32,2.6,3.2,RD);for(const s of [-1,1])P(s>0?14:-18,31.4,-2,4,2,4,BK);P(-14,22,-1,28,1.8,2,RD2);P(-1.6,22,-0.8,3.2,7,1.6,RD2);P(-1.2,23,0.85,2.4,5,0.2,'#e8d8a8');P(-0.6,24,0.95,1.2,3,0.15,'#1a1210');
     for(let k=0;k<12;k++){const x=-10+k*1.8,y=19.2-Math.sin(k/11*Math.PI)*1.6;P(x,y,-0.6,1.9,1,1.2,'#d8c890')}for(const x of [-6,-1,4,8])for(let j=0;j<3;j++)P(x+(j%2)*0.5,15-j*1.4,0.2,0.6,1.4,0.1,'#f4f0e8');
     for(const [x,z] of [[-14,-6],[13,6]]){P(x-1,0,z-1,2,1.6,2,ST);P(x-0.6,1.6,z-0.6,1.2,3,1.2,ST)}OBJGEO.torii=mk([[[RD,RD2],'wood'],[[ST],'stone']])}
    // 130 kamienna latarnia tōrō z mchem i schodkiem
    {const S1='#8a8680',S2='#7a7670',MO='#5a7a3a';P(-4,0,-4,8,1,8,S2);P(-3,1,-3,6,1.4,6,S1);P(-1.2,2.4,-1.2,2.4,6,2.4,S1);P(-1.6,4,-1.6,3.2,1,3.2,S2);P(-3,8.4,-3,6,1,6,S2);P(-2.4,9.4,-2.4,4.8,3.6,4.8,S1);
     P(-1.4,10,2.35,2.8,2.4,0.2,'!#ffc86a');P(-1.4,10,-2.55,2.8,2.4,0.2,'!#ffc86a');P(2.35,10,-1.4,0.2,2.4,2.8,'!#ffc86a');P(-2.55,10,-1.4,0.2,2.4,2.8,'!#ffc86a');P(-0.6,10,-0.6,1.2,2,1.2,'!#ffb04a');
     P(-4.2,13,-4.2,8.4,1,8.4,S2);for(const [x,z] of [[-4.6,-4.6],[3.6,-4.6],[-4.6,3.6],[3.6,3.6]])P(x,13.6,z,1,1,1,S2);P(-3,14,-3,6,1,6,S1);P(-1.6,15,-1.6,3.2,1.2,3.2,S2);P(-0.7,16.2,-0.7,1.4,1.2,1.4,S1);P(-0.4,17.4,-0.4,0.8,0.8,0.8,S2);
     P(-4.1,0.9,-4.1,3,0.3,4,MO);P(1.5,13.9,-4.3,3,0.3,2,MO);P(-4.2,8.5,1,2,0.4,3,MO);OBJGEO.toro=mk([[[S1,S2],'stone']])}
    // 131 trzypiętrowa pagoda: zadarte okapy, dzwonki, schody i ogrodzenie
    {const W1='#8a2a1e',W2='#6a1e16',RF='#2a2a30',RF2='#3a3a42',S1='#7a7670',GD='#d8a830';P(-11,0,-11,22,2,22,S1);P(-9,2,-9,18,1,18,'#8a8680');
     const T=[[0,7,9],[1,6,7.2],[2,5,5.6]];let y=3;
     for(const [i,h,r] of T){P(-r+1.5,y,-r+1.5,(r-1.5)*2,h,(r-1.5)*2,i%2?W2:W1);if(i===0){P(-1.6,y,r-1.55,3.2,4.6,0.3,'#1a1210');P(-1.2,y+5,r-1.5,2.4,0.8,0.2,GD)}for(const [x,z] of [[-r+2,r-1.6],[r-3.6,r-1.6]])P(x,y+1.6,z,1.6,2.4,0.2,'!#ffc86a');
       y+=h;P(-r-1,y,-r-1,(r+1)*2,1.2,(r+1)*2,RF);P(-r,y+1.2,-r,r*2,1,r*2,RF2);for(const [x,z] of [[-r-1.8,-r-1.8],[r+0.6,-r-1.8],[-r-1.8,r+0.6],[r+0.6,r+0.6]]){P(x,y+0.4,z,1.2,1.6,1.2,RF);P(x+0.3,y-1.4,z+0.3,0.6,1.2,0.6,GD)}y+=2.2}
     P(-0.4,y,-0.4,0.8,7,0.8,GD);for(let k=0;k<4;k++)P(-1.2+k*0.1,y+1+k*1.4,-1.2+k*0.1,2.4-k*0.2,0.5,2.4-k*0.2,GD);
     for(let k=0;k<3;k++)P(-2.5,0,11+k*1.6,5,2-k*0.6,1.6,S1);for(let k=-12;k<=12;k+=3){P(k,0,-13,0.6,3,0.6,W2);P(-13,0,k,0.6,3,0.6,W2)}P(-13,2.2,-13,26,0.5,0.5,W2);P(-13,2.2,-13,0.5,0.5,26,W2);OBJGEO.pagoda=mk([[[W1,W2],'wood'],[[RF,RF2,S1],'stone']])}
    // 132 posąg króla zasypany do pasa: nemes, ręce skrzyżowane z berłem i cepem, zaspy piasku, pęknięcia
    {const S1='#c8a870',S2='#b89860',S3='#a88850',SD='#d8c090',SD2='#e0c898',BL='#3a5aa8',GD='#d8a830';P(-18,0,-14,36,6,28,SD);P(-14,6,-10,10,3,8,SD2);P(6,6,4,12,2,10,SD2);
     P(-12,4,-8,24,22,14,S1);P(-12.2,10,-8.2,24.4,1,14.4,S3);P(-20,18,-6,9,12,10,S2);P(11,18,-6,9,12,10,S2);P(-20,4,-4,8,14,8,S3);P(12,4,-4,8,14,8,S3);
     P(-10,18,5.8,20,4,3,S2);P(-8,14,6,16,4,3,S2);P(-3,12,8.6,1.4,20,1.4,GD);P(-4.4,30,8.6,4.2,1.4,1.4,GD);P(-4.4,28,8.6,1.4,3,1.4,GD);P(2,12,8.6,1.4,18,1.4,GD);for(let k=0;k<3;k++)P(1+k*1.2,29-k*1.4,8.8,1,2,1,BL);
     P(-7,26,-7,14,16,13,S1);P(-9.5,26,-8,4.5,22,12,BL);P(5,26,-8,4.5,22,12,BL);for(let y=28;y<48;y+=4){P(-9.7,y,-8.2,4.9,2,12.4,GD);P(4.8,y,-8.2,4.9,2,12.4,GD)}P(-8,42,-8,16,6,14,GD);P(-6,48,-6,12,3,11,BL);P(-1.2,48,5,2.4,4,1.4,GD);P(-0.6,52,5,1.2,1.4,1.4,'#c8302a');
     P(-4.6,34,5.8,3.6,2,0.6,'#f0e8d8');P(1,34,5.8,3.6,2,0.6,'#f0e8d8');P(-3.6,34.4,6,1.4,1.4,0.5,'#1a1410');P(2,34.4,6,1.4,1.4,0.5,'#1a1410');P(-5,36.4,5.9,4.4,0.6,0.5,'#1a1410');P(0.6,36.4,5.9,4.4,0.6,0.5,'#1a1410');P(-1,29,5.9,2,4,1.2,S3);P(-3,27,5.8,6,1,0.5,'#6a4a2a');P(-1.5,20,6.2,3,7,2,BL);for(let y=20;y<27;y+=2)P(-1.6,y,6.3,3.2,0.8,2,GD);
     for(const [x,y,z,w,h] of [[-8,30,6.2,0.3,8],[6,20,6.2,0.3,10],[-12.4,14,-2,0.3,8]])P(x,y,z,w,h,0.3,'#7a6040');for(const [x,z] of [[-24,8],[20,10],[18,-16],[-22,-12]])P(x,0,z,6,2.4,4,S3);OBJGEO.kingcolossus=mk([[[S1,S2,S3],'stone']])}
    // 133 obelisk ze złotym szczytem, hieroglifami i schodkowym cokołem
    {const S1='#c8b088',S2='#b8a078',S3='#a89068',GD='#d8a830',BL='#3a5aa8',DK='#5a4028';P(-7,0,-7,14,2,14,S3);P(-5.5,2,-5.5,11,2,11,S2);P(-4,4,-4,8,2,8,S1);P(-3,6,-3,6,38,6,S1);P(-3.2,6,-3.2,6.4,1.2,6.4,S2);
     P(-2.6,44,-2.6,5.2,2,5.2,GD);P(-1.8,46,-1.8,3.6,2,3.6,'#e8c040');P(-1,48,-1,2,2,2,'#f0d060');P(-0.4,50,-0.4,0.8,1.4,0.8,'#f8e080');
     for(let y=9;y<42;y+=3.2)for(const s of [-1,1]){const g=Math.floor(y)%3;P(s*3.05-0.15,y,-1.6+g*0.6,0.3,1.8,1.2,g?DK:BL);P(-1.6+g*0.6,y+0.6,s*3.05-0.15,1.2,1.8,0.3,g===1?BL:DK)}
     for(const [x,z] of [[-6,6],[5,-7]]){P(x,0,z,2,4,2,S2);P(x-0.4,4,z-0.4,2.8,1,2.8,GD)}OBJGEO.goldobelisk=mk([[[S1,S2,S3],'stone']])}
    // 134 złoty sarkofag: maska na wieku, skrzyżowane ręce, kanopy, posągi kotów, znicze
    {const S1='#b8a078',S2='#a89068',GD='#d8a830',GD2='#a87a1a',GD3='#e8c040',BL='#3a5aa8',BK='#141218';P(-10,0,-8,20,1.4,16,S2);P(-8,1.4,-6,16,1.2,12,S1);
     P(-4,2.6,-8,8,4,16,GD2);P(-3.6,6.6,-7.6,7.2,2,15.2,GD);P(-3,8.6,2.6,6,4,4.6,GD3);P(-3.3,9,3,6.6,3.6,1.6,BL);P(-2,9.6,7.25,1.2,1,0.3,BK);P(0.8,9.6,7.25,1.2,1,0.3,BK);P(-0.5,8.6,7.2,1,2,0.4,GD2);
     for(const z of [-5,-2.4])P(-3.7,7,z,7.4,1,1.2,BL);P(-3.2,8.6,-1,6.4,1,2,GD3);P(-2.4,8.6,-1.6,0.8,0.8,4,BL);P(1.6,8.6,-1.6,0.8,0.8,4,'#c8302a');
     for(const [x,z,c] of [[-8,-5,BL],[-8,-2,GD],[6.6,-5,GD],[6.6,-2,BL]]){P(x,2.6,z,1.4,2.4,1.4,'#d8c8a8');P(x+0.2,5,z+0.2,1,0.8,1,c)}
     for(const s of [-1,1]){const x=s>0?6:-8;P(x,2.6,4,2,2,3,BK);P(x+0.3,4.6,5.6,1.4,2.4,1.4,BK);P(x+0.2,7,5.5,0.5,0.8,0.4,BK);P(x+0.9,7,5.5,0.5,0.8,0.4,BK);P(x+0.4,5.6,7,0.4,0.3,0.1,'!#ffd040');P(x+1.1,5.6,7,0.4,0.3,0.1,'!#ffd040')}
     for(const [x,z] of [[-9,-7],[8,-7],[-9,6.6],[8,6.6]]){P(x,1.4,z,1,3,1,S1);P(x-0.2,4.4,z-0.2,1.4,0.6,1.4,GD2);P(x+0.2,5,z+0.2,0.6,0.8,0.6,'!#ffb04a')}OBJGEO.sarcophagus=mk([[[S1,S2],'stone'],[[GD,GD2,GD3],'wood']])}
    // 135 ruiny kolumnady: kolumny z kapitelami, nadproże z płaskorzeźbą, przewrócone bębny, głowa posągu w piasku
    {const S1='#d0b88a',S2='#c0a87a',S3='#b09868',SD='#d8c090',BL='#3a5aa8',DK='#6a5038';P(-20,0,-10,40,1,18,SD);
     for(const [x,h] of [[-15,26],[-8,18],[-1,28],[6,10],[13,24]]){P(x-1.8,1,-1.8,3.6,1.4,3.6,S3);P(x-1.6,2.4,-1.6,3.2,h-2.4,3.2,S1);for(let y=5;y<h;y+=5)P(x-1.7,y,-1.7,3.4,0.5,3.4,S2);if(h>20){P(x-2.4,h,-2.4,4.8,1.2,4.8,S2);P(x-2.8,h+1.2,-2.8,5.6,1,5.6,S3)}}
     P(-18,28.2,-2.8,20,2.4,5.6,S2);for(let k=0;k<6;k++)P(-17+k*3,28.6,2.75,2,1.6,0.2,k%2?BL:DK);P(10,25.2,-2.8,7,2.2,5.6,S2);
     for(const [x,z] of [[3,5],[7,6.6]])P(x,1,z,3.6,3.2,3.4,S1);P(-5,1,5,9,3,3,S2);
     P(14,1,-9,6,5,6,S1);P(14.4,4,-8.4,5.2,3,5.2,BL);P(15,3,-3.05,1.2,0.8,0.3,'#1a1410');P(17.6,3,-3.05,1.2,0.8,0.3,'#1a1410');P(16.2,1.6,-3.1,1,1.4,0.4,S3);OBJGEO.sandruin=mk([[[S1,S2,S3],'stone']])}
    // 136 odłamki czarnego szkła: ostre, pochylone kolce z fioletowym wnętrzem
    {const G1='#0e0a14',G2='#1a1424',G3='#241a30';
     const SP=(x,z,h,w,dx,dz,c)=>{for(let k=0;k<h;k+=2){const t=k/h,ww=w*(1-t*0.75);P(x+dx*k-ww/2,k,z+dz*k-ww/2,ww,2,ww,c)}};
     SP(0,0,26,4.2,0.05,0.02,G1);SP(3,1,14,3,0.22,0.08,G2);SP(-3,-1,12,2.8,-0.24,-0.05,G3);SP(1,-3,10,2.4,0.06,-0.26,G2);SP(-1,3,8,2,-0.1,0.3,G1);
     for(const [x,y,z,h] of [[-2.15,4,0,9],[1.5,10,-0.6,6],[4,4,2.1,4],[-4.2,3,-1,3]])P(x,y,z,0.3,h,0.7,'!#8a5ad8');P(-6,0,-6,12,0.3,12,'#1a1420');for(const [x,z] of [[-5,4],[5,-4],[4,5]])P(x,0.3,z,1.4,0.6,0.8,G3);OBJGEO.blackglass=mk([[[G1,G2,G3],'stone']])}
    // 137 pulsujący kryształ: kępa graniastosłupów, świecące wnętrze, lewitujące odłamki nad szczytem
    {const C1='#6a3ab8',C2='#8a5ad8',C3='#5a2a98';
     const CR=(x,z,h,w,c)=>{P(x-w/2,0,z-w/2,w,h,w,c);P(x-w*0.35,h,z-w*0.35,w*0.7,w*0.8,w*0.7,c);P(x-w*0.18,h+w*0.8,z-w*0.18,w*0.36,w*0.6,w*0.36,C2)};
     CR(0,0,18,5,C1);CR(3.6,1.4,10,3,C2);CR(-3.4,-1.6,8,3,C3);CR(1.6,-3.8,6,2.4,C2);CR(-2,3.4,5,2.2,C1);
     P(-1.4,3,-2.55,2.8,13,0.2,'!#c890ff');P(-2.55,4,-1,0.2,10,2,'!#e0b8ff');P(2.05,2,0.6,0.2,6,1.6,'!#c890ff');
     for(const [x,y,z,s] of [[0,26,0,1.6],[2.6,24,-1,1],[-2.4,28,1,1.1],[0.8,30,1.8,0.8]]){P(x-s/2,y,z-s/2,s,s*1.6,s,C2);P(x-s*0.2,y+s*0.4,z-s*0.2,s*0.4,s*0.8,s*0.4,'!#e8c8ff')}
     P(-7,0,-7,14,0.3,14,'#2a1a3a');for(const [x,z] of [[-6,5],[6,-5]])P(x,0.3,z,1,1.4,1,C2);OBJGEO.pulsecrystal=mk([[[C1,C2,C3],'stone']])}
    // 138 rdzeń martwej gwiazdy: krater z wałem z gruzu, pęknięte serce gwiazdy, lewitujące odłamki i kryształy
    {const R1='#1a1420',R2='#2a2230',R3='#3a3040',R4='#120e18';
     for(let k=0;k<20;k++){const a=k/20*Math.PI*2,r=17+(k%3);P(Math.cos(a)*r-3,0,Math.sin(a)*r-3,6,3+(k%4)*1.6,6,k%2?R1:R2);if(k%3===0)P(Math.cos(a)*(r+4)-1.5,0,Math.sin(a)*(r+4)-1.5,3,2,3,R3)}P(-16,0,-16,32,0.5,32,R4);
     for(let k=0;k<8;k++){const a=k/8*Math.PI*2;P(Math.cos(a)*9-1,0.5,Math.sin(a)*9-1,2,0.3,8,'!#5a2a8a')}
     P(-6,0.5,-6,12,4,12,R3);P(-5,4.5,-5,10,7,10,R2);P(-3.5,11.5,-3.5,7,3,7,R3);P(-4,5,-5.2,8,5,0.4,'!#c86aff');P(-5.2,5,-4,0.4,5,8,'!#a84aff');P(4.8,6,-3,0.4,4,6,'!#c86aff');P(-2,6,4.8,4,4,0.4,'!#a84aff');
     P(-2.4,14.5,-2.4,4.8,4.8,4.8,'!#d8a8ff');P(-1.4,19.3,-1.4,2.8,2.4,2.8,'!#ffffff');
     for(const [x,y,z,s] of [[-8,22,4,2.4],[7,26,-6,2],[3,30,8,1.6],[-6,32,-7,1.4],[9,20,6,1.2]]){P(x,y,z,s,s,s,R3);P(x+s*0.25,y+s,z+s*0.25,s*0.5,s*0.5,s*0.5,'!#c890ff')}
     for(const [x,z,h] of [[-11,7,10],[10,-9,12],[8,10,8],[-9,-10,9],[0,-13,7]]){P(x,0,z,2,h,2,'#4a2a7a');P(x+0.4,h,z+0.4,1.2,3,1.2,'!#c890ff')}OBJGEO.starcore=mk([[[R1,R2,R3],'stone']])}
    // 139 kumir Światowida: czterotwarzowy słup z czapą, krąg pali z czaszkami bydła, ofiarny kamień
    {const WD='#5a4632',WD2='#4a3828',WD3='#6a5440',ST='#6a6a72',D='#1a1410';P(-12,0,-12,24,0.4,24,'#4a4a50');P(-3,0,-3,6,2,6,ST);P(-1.8,2,-1.8,3.6,30,3.6,WD);
     for(const y of [8,18,26]){for(const [ox,oz] of [[0,1],[0,-1],[1,0],[-1,0]]){const F=(u,yy,w,h,c,dp)=>{const d=dp||0.3;if(oz)P(u,yy,oz>0?1.8:-1.8-d,w,h,d,c);else P(ox>0?1.8:-1.8-d,yy,u,d,h,w,c)};F(-1.1,y+1.4,0.7,0.6,D);F(0.4,y+1.4,0.7,0.6,D);F(-0.35,y+0.2,0.7,1.2,WD3,0.6);F(-1.1,y-1,2.2,0.5,D);F(-1.6,y+2.4,3.2,0.4,WD2)}P(-2,y-3,-2,4,0.6,4,WD2)}
     P(-2.6,32,-2.6,5.2,2,5.2,WD2);P(-2,34,-2,4,3,4,'#7a2a1a');P(-0.6,37,-0.6,1.2,1.6,1.2,'#d8a830');P(1.8,14,-0.4,4,1,0.8,WD2);P(5,10,-0.4,1,5,0.8,WD3);P(5.2,9,-0.6,0.6,1.2,1.2,'#c8a040');
     for(let k=0;k<8;k++){const a=k/8*Math.PI*2,x=Math.cos(a)*10,z=Math.sin(a)*10;P(x-0.6,0,z-0.6,1.2,10,1.2,WD2);P(x-1,10,z-0.8,2,1.6,1.6,'#d8d0bc');P(x-1.8,11,z-0.3,0.8,1.6,0.5,'#c8c0a8');P(x+1,11,z-0.3,0.8,1.6,0.5,'#c8c0a8')}
     P(4,0,4,5,2,3,ST);P(4.5,2,4.5,4,0.3,2,'#6a1010');P(5.5,2.3,5,1,0.6,1,'!#ffb04a');OBJGEO.kumir=mk([[[WD,WD2,WD3],'wood'],[[ST],'stone']])}
    // 140 spalony korzeń Yggdrasila: ogromne zwęglone korzenie z żarem i runami
    {const C1='#1e1a18',C2='#2a2420',C3='#14100e',C4='#3a302a';
     for(const [a,l] of [[0,26],[1.1,22],[2.2,28],[3.3,20],[4.4,25],[5.4,19]]){for(let k=0;k<l;k+=2){const t=k/l,x=Math.cos(a)*(6+k),z=Math.sin(a)*(6+k),y=Math.max(0,(1-t)*(1-t)*12-1),w=8-t*5;P(x-w/2,y,z-w/2,w,w*0.8,w,k%4?C1:C2);if(k%8===4)P(x-0.4,y+w*0.8,z-0.4,0.8,0.3,0.8,'!#ff6a1a')}}
     for(let k=0;k<12;k++){const w=16-k*0.5,o=(k%3-1)*0.6;P(-w/2+o,k*4,-w/2,w,4,w,k%2?C1:C3)}P(-6,48,-5,5,8,5,C2);P(1,48,-2,6,5,6,C1);P(-3,56,-3,3,6,3,C3);P(3,53,0,3,4,3,C4);
     for(const [x,y,z,dx,dz,l] of [[6,36,0,1,0,16],[-7,40,0,-1,0.3,13],[0,42,6,0.2,1,12],[0,30,-7,-0.3,-1,10]]){for(let k=0;k<l;k+=2){P(x+dx*k-1.2,y+k*0.5,z+dz*k-1.2,2.4,2.4,2.4,k%4?C2:C1)}P(x+dx*l-0.4,y+l*0.5+2.4,z+dz*l-0.4,0.8,0.4,0.8,'!#ff6a1a')}
     P(-8.2,8,-2,0.3,18,1.2,'!#ff5a1a');P(2,14,7.95,1.2,14,0.3,'!#ff5a1a');P(7.95,20,-3,0.3,10,1,'!#ff7a2a');for(const y of [6,13,20,27])P(-1,y,8.05,2,3,0.2,'!#7ad8ff');
     P(-22,0,-22,44,0.5,44,'#1a1614');for(const [x,z] of [[-14,12],[13,-14],[15,12],[-16,-10]])P(x,0.5,z,2.4,0.4,2.4,'!#ffb02a');OBJGEO.ashtree=mk([[[C1,C2,C3,C4],'wood']])}
    // 141 kamienne posążki Jizō w czerwonych śliniaczkach
    {const S1='#8a8680',S2='#7a7670',RD='#c82a1e';for(const [x,z,s] of [[-4,0,1],[0,-1,1.15],[4,0,0.9],[-2,3,0.8],[2,3,0.85]]){P(x-1.2*s,0,z-1.2*s,2.4*s,1,2.4*s,S2);P(x-1*s,1,z-0.9*s,2*s,4*s,1.8*s,S1);P(x-1.05*s,3.2*s,z-0.95*s,2.1*s,1.4*s,1.9*s,RD);P(x-0.9*s,5*s,z-0.85*s,1.8*s,1.9*s,1.7*s,S1);P(x-0.4*s,5.9*s,z+0.86*s,0.3*s,0.2*s,0.1,'#3a3630');P(x+0.15*s,5.9*s,z+0.86*s,0.3*s,0.2*s,0.1,'#3a3630')}
     P(-6,0,-3,12,0.4,9,'#5a7a3a');P(-1,0,6,2,1,1.2,S2);P(-0.6,1,6.2,1.2,1.4,0.8,'!#ffc86a');OBJGEO.jizo=mk([[[S1,S2],'stone']])}
    // 142 piramida: schodkowe boki, złoty szczyt, wejście z kolumnami, rampa
    {const S1='#d0b888',S2='#c0a878',S3='#b09868',GD='#d8a830';for(let k=0;k<14;k++){const r=40-k*2.9;P(-r,k*3.6,-r,r*2,3.6,r*2,k%2?S1:S2);P(-r-0.1,k*3.6+3.2,-r-0.1,r*2+0.2,0.4,r*2+0.2,S3)}P(-2.4,50.4,-2.4,4.8,3,4.8,GD);P(-1.2,53.4,-1.2,2.4,2,2.4,'#e8c040');
     P(-6,0,38,12,1.6,14,S3);for(let k=0;k<6;k++)P(-5,1.6+k*1.6,38-k*2.2,10,1.6,2.2,S2);P(-4,0,39.6,8,10,0.6,'#1a1410');for(const x of [-6.5,4.5]){P(x,0,39,2,12,2,S1);P(x-0.4,12,38.6,2.8,1,2.8,S3)}P(-7,13,38.6,14,1.6,2.8,S2);for(let k=0;k<5;k++)P(-6+k*2.6,13.3,41.45,1.8,1,0.2,k%2?'#3a5aa8':GD);
     for(const [x,z] of [[-46,30],[44,-32],[40,42]])P(x,0,z,6,3,4,S3);OBJGEO.pyramid=mk([[[S1,S2,S3],'stone']])}
    // 143 lewitujące odłamki meteorytu nad kraterkiem
    {const R1='#2a2230',R2='#3a3040',R3='#1a1420';P(-8,0,-8,16,0.5,16,'#140e1a');for(let k=0;k<10;k++){const a=k/10*Math.PI*2;P(Math.cos(a)*8-1.5,0,Math.sin(a)*8-1.5,3,2+(k%3),3,k%2?R1:R2)}P(-2,0.5,-2,4,1,4,'!#8a4ad8');
     for(const [x,y,z,s] of [[0,10,0,5],[-5,16,3,3],[4,20,-3,3.4],[1,26,4,2.2],[-3,24,-5,2],[6,14,4,1.6]]){P(x-s/2,y,z-s/2,s,s,s,R2);P(x-s*0.4,y+s*0.2,z-s*0.4,s*0.8,s*0.6,s*0.8,R1);P(x-s*0.2,y+s,z-s*0.2,s*0.4,s*0.3,s*0.4,'!#c890ff');P(x-0.2,y-1.4,z-0.2,0.4,1.2,0.4,'!#a86aff')}OBJGEO.floatshard=mk([[[R1,R2,R3],'stone']])}
    }
