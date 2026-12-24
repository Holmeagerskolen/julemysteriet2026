const questions=[
  [
    "USA",
    "Hvad hælder mange amerikanske børn i glasset til julemandens småkager?",
    "0dc8b80d4907f150c5987827651d18284d170bd0f6fd9b28c9926c8af0fd3a8f",
    "ae5795e8df72bb2c40d4b9928fd6644ea805ffb3d7b184d7aef1f4f07507401f"
  ],
  [
    "Brasilien",
    "I Brasilien hedder julemanden Papai … Hvilket ord mangler?",
    "1f52f85774b71b2e058195d7da19946327faafd980c0b686dee20c10ca358d8e",
    "5e75674763386d6fe8964328ee25195bfbcc5e382b93dc00fd2389d32574d481"
  ],
  [
    "Mexico",
    "Hvilken form har den traditionelle julepiñata ved Las Posadas i Mexico?",
    "8cf6928d8aedc548216270f3c8b94700b615a9ddfd7c3b163c1ed9ccdf6d4345",
    "651b8c301379b21524d106c6a59d0a1d19949d2ee191f018313493d89d75636c",
    "c2e3f7ec66ec62c9870de77e65bed7c2c4e2e946aa5f49b721d6c35adeba9902"
  ],
  [
    "Filippinerne",
    "I hvilken måned begynder den lange filippinske juletid traditionelt?",
    "249d1f9cb846410c407c6569aa28ba7ac9f8cd6d95685ba6321a627fa0997db5"
  ],
  [
    "Sydafrika",
    "Nogle sydafrikanere holder grillfest juledag. Hvad hedder grillfest på afrikaans?",
    "e2843910fcef8acc59c6785d25186969b2b8e668ef1cb796551faf2f42306cbe"
  ],
  [
    "Japan",
    "Hvilken fastfoodkæde med tre bogstaver er berømt for sin julekylling i Japan?",
    "eefa3980fdf345e9f673e115a77224b8ed56a8c286dc38def70699f6bbec22a4"
  ],
  [
    "Storbritannien",
    "Hvilket materiale er kronen i en britisk Christmas cracker lavet af?",
    "5b6eeb5a8e504fb423f87796db9896bcd80aba3a11f9e38f99424fd906f96d44",
    "8190577989dbfaeab0d7c10842803092ec238d25df5a1c0cb4ed7eaa6486e31a"
  ],
  [
    "Tyskland",
    "Hvilken slags krans med lys opfandt Johann Hinrich Wichern i Hamborg i 1839?",
    "3dad72118d2e604e989f50e9cad3e2a81266dc550b43e6aa7444fa95586a1761",
    "7e773aae9572f4b258eca347828fa349610e5feb477380e246b67422a906f611"
  ],
  [
    "Frankrig",
    "Hvad skal den franske julekage bûche de Noël ligne med sin bark af chokolade?",
    "49dffba8165b0a16aa7b8d17028edf38fca9c71e9fea8cf68748d8cc3b7756fd",
    "b456144eba5bf68f09486e40b452cee90b8f9f9cf943f822ad16e1a466848a45",
    "6489502a1bed293a7b738189b623434204a52300970bd16e614ccd538eeb25b9",
    "c8b70840887bc1142a6f12a1d37790c594e3d717d6035f5f67a6e1b74ec0c8f4",
    "a6cb342cd20e2b9d225dcedf8ea26014bd446b8e1c0d07455fe37a8acb884fd4"
  ],
  [
    "Argentina",
    "Hvornår på natten åbner mange argentinere gaver, når den 24. bliver til den 25.?",
    "0bb3de3ee3c762f62ce44cc18c31b500c3ce6989497025cf6765dc1b36f4b39b",
    "07b9fcbb6ab70f1c6819e4f2276cc4b307905e077675aadb2e4076fefcd68ecd",
    "b01721e6c020e27d63e3d54a762eba578148ccca521cc4e5d2e5a1dea3dfdc84",
    "034f42f692db3441eddee6cc806bcb02e44ef008029c66c172da7928e19b8723",
    "85d40e1b5e3254d77712dad5f7c851b26f870857fa3f88d9de49897d544b34ab"
  ],
  [
    "Peru",
    "Hvilken varm drik på fem bogstaver serveres med panetón til en peruansk chocolatada?",
    "30cd4a85fc09f6959b4c7807b4120c3e55e08204cc82c913e3cc7687b500eec2"
  ],
  [
    "Italien",
    "Hvad flyver heksen La Befana på, når hun bringer gaver til italienske børn?",
    "74ecf6608576fbd1edcbf78e331a33a407409c0ac73ea877eaffd44ff6199eba",
    "b184048d4893820adbb965753c7d11e3724e2badc56e0a7fab6a383d5d1782df",
    "64114515a69349005d38c67b4127ece854583f4ae6378669e3ca3c6ab61237ca",
    "5e02d3b299b4865e1119fcdd36e64035b324e69f8f029b02c5b69ea617a564aa",
    "4d6f75567c9a531172d71cb5a407c99f3a80c732280bc1e4aeb699ca5effebcc"
  ],
  [
    "Canada",
    "I hvilken canadisk by kørte julemandens parade fra Union Station til Eaton’s i 1905?",
    "141256c5c1405ee342242e7937a27643cc87da3a54a0fb5cf6a703015ba9b0a5"
  ],
  [
    "Spanien",
    "Hvilken kerne males til den bløde spanske julekonfekt turrón fra Jijona?",
    "338d50d2ebf73d9adf330fc07f3d634cf2d50cfd1b42be736536b34ab9d844b4",
    "16427945e3b12075e95ee27ad8f7ef458bf38cab72170ea923068f3aa6f32d37",
    "a03e2309a6d70bf51a344a5ba03130acec5f803656aa0e98eea5be13b69ea5a9"
  ],
  [
    "Sydkorea",
    "Hvilken mærkedag i februar sammenligner man ofte julen i Sydkorea med?",
    "612ff0f5dee062bbbf79e91b062d758baa223c7471b9c40d2bd2d99276633a3f",
    "ebdf1ac4d9ebd887b4bbb1c5198e8cb7e149d9bba98ab518d06c1c2200c7d8bc"
  ],
  [
    "Polen",
    "Hvor mange retter hører der traditionelt til den polske julemiddag Wigilia?",
    "52d1b2d591c20dcae9fa90cc4a4b73e0d01cd012bd542bd9e5e0b6d0f91ea990",
    "6b51d431df5d7f141cbececcf79edf3dd861c3b4069f0b11661a3eefacbba918"
  ],
  [
    "Australien",
    "I hvilken australsk by begyndte juletraditionen Carols by Candlelight i 1938?",
    "62f3cef2de450f41a029d142af609faabe187f79431cac037b9057866793406d"
  ],
  [
    "Chile",
    "Hvilket dyr er “mono” i navnet på den chilenske juledrik Cola de Mono?",
    "d81a65c1de02e17d9cfd88d68a8768fd1e3262f5e2fb859382fe33734b3f3ca8",
    "7b0386450e904a52734c7f087c5d4f887170477dbeff91813b529064c021ea85"
  ],
  [
    "Rumænien",
    "Hvad kaldes den rumænske juleskik, hvor grupper går fra dør til dør og synger?",
    "a36d50246958f2c90f494d5d92021934629c66d9c3a4123ed454a0ca1480ab24",
    "184cd7225ef351cefab1ca12c92fcb047bc4c694ec2f30ab16d58d5691c7aa78"
  ],
  [
    "Sverige",
    "Hvilket materiale dækker trærammen på den store julebuk i Gävle?",
    "da2efaa25ebcf23f04d4f3c5661683c2cd4064763959dd898f41545b5bcf0853"
  ],
  [
    "Portugal",
    "Hvilken fisk saltes og tørres til den portugisiske juleret bacalhau?",
    "8eb323378ae031e2dffaaa382be92822afe01ee6a7f17b4cf68651586575df4c",
    "192cc90b3b14da5f4ccec8d1d69c2bdd649f49c60c1c809318448ff4c6ec0ca0"
  ],
  [
    "Irland",
    "Hvad tænder mange irere i vinduet juleaften for at byde rejsende velkommen?",
    "5307ed7e3e0d0757a4a96c0cead1394b4b8c6aa05082a9e9593aa83d4c13d8cd",
    "d097d8cb8e704e1cabc8d7366624ecc1632fee8f71b3209fbad89b21efe6707d",
    "a8a5b28cbad9c1f2f61895f9a587ce81484f1cc938bed68ae5e9a538d16157d9",
    "b2ee210237116c44e3d63a52f522b9542c0243f1f41fd36b3aa8886247eb3a7d"
  ],
  [
    "New Zealand",
    "Hvilken farve har blomsterne på New Zealands juletræ, pōhutukawa, typisk?",
    "3ed4f1235c948980e34081ecc0c8589be13d01b0aa0adfd519531c0a9f6c69e7",
    "9c628b23bbad829b2553375a5b20de06cad43403281e573ec32e02c28916d2cd",
    "ebf505a1f3a20e8da4433087b4e46e0605769dbed81063abff1ac7f51256c059",
    "796ede26a62eb41b0fd31d9ef1caff61710158ca56238a01fc143a6a067f4fd2"
  ],
  [
    "Danmark",
    "Hvad hedder præmien til den, der finder den hele mandel i risalamanden?",
    "36df28e1bffcf963064aeda3a236712fe7c84930e0b74fbd3c0f6f83d0abe4fb",
    "0bf4122d2f6fd482f010060cbdcf9cc05605da7f0c8c708dc4cdd94c55e47e60"
  ]
];
function asset(name){ return name.replace('.png','.webp'); }
/* Panorama crops and seams shared by the test browser and its background worker. */
const PanoramaEngine=(()=>{
const travelAssets={
  huse:'panorama-danmark.png',hav:'panorama-hav.png',meadow:'travel-meadow.png',
  forest:'transition-forest.png',
  winter:'travel-winter-mountains.png',seasonMountains:'travel-season-mountains.png',
  pacific:'travel-pacific-coast.png'
};
const H=941, VIEW=1672, overlap=240;
// A route is one continuous world, rendered at a fixed aspect ratio.
// Country views and the travelling view use the very same canvas.
function makePanel(width,height=H){
  if(typeof document==='undefined')return new OffscreenCanvas(width,height);
  const canvas=document.createElement('canvas');
  canvas.width=width;
  canvas.height=height;
  return canvas;
}
const scaledWidth=img=>Math.round((img.naturalWidth||img.width)*H/(img.naturalHeight||img.height));
function panelFrom(img){
  const c=makePanel(scaledWidth(img)),g=c.getContext('2d');
  g.drawImage(img,0,0,c.width,H);return c;
}
function alignHorizon(img,sourceLine,targetLine){
  // Uniform zoom and crop the sky only. The ocean stays perfectly level,
  // and all landmarks retain their original proportions.
  const height=Math.round(H*((img.naturalHeight||img.height)-targetLine)/((img.naturalHeight||img.height)-sourceLine));
  const width=Math.round((img.naturalWidth||img.width)*height/(img.naturalHeight||img.height)),c=makePanel(width),g=c.getContext('2d');
  g.drawImage(img,0,H-height,width,height);return c;
}
function mirroredEdge(img,from,width,repeat=false){
  const c=makePanel(repeat?width*2:width),g=c.getContext('2d');
  if(repeat)g.drawImage(img,from,0,width,H,0,0,width,H);
  g.save();g.translate(c.width,0);g.scale(-1,1);
  g.drawImage(img,from,0,width,H,0,0,width,H);g.restore();
  return c;
}
async function joinPanel(ctx,panel,start,shared){
  // Each pixel is taken from exactly one panel. The cut follows the texture
  // through the overlap; it is never a fade or a transparent double image.
  const old=ctx.getImageData(start,0,shared,H);
  ctx.drawImage(panel,start,0);
  const incoming=ctx.getImageData(start,0,shared,H),a=old.data,b=incoming.data;
  const history=new Int8Array(shared*H);
  let prev=new Float32Array(shared),next=new Float32Array(shared);
  const center=(shared-1)/2;
  const diff=(y,x)=>{const n=(y*shared+x)*4;return Math.abs(a[n]-b[n])+Math.abs(a[n+1]-b[n+1])+Math.abs(a[n+2]-b[n+2])+.14*Math.abs(x-center)};
  for(let x=0;x<shared;x++)prev[x]=diff(0,x)+(x<8||x>shared-9?2500:0);
  for(let y=1;y<H;y++){
    if(typeof document!=='undefined'&&y%80===0)await new Promise(resolve=>setTimeout(resolve,0));
    for(let x=0;x<shared;x++){
      let best=Infinity,offset=0;
      for(let d=-3;d<=3;d++){const q=x+d;if(q<0||q>=shared)continue;const c=prev[q]+Math.abs(d)*15;if(c<best){best=c;offset=d}}
      next[x]=best+diff(y,x)+(x<8||x>shared-9?2500:0);history[y*shared+x]=offset;
    }const swap=prev;prev=next;next=swap;
  }
  let seam=0;for(let x=1;x<shared;x++)if(prev[x]<prev[seam])seam=x;
  for(let y=H-1;y>=0;y--){
    const begin=y*shared*4,end=(y*shared+seam)*4;b.set(a.subarray(begin,end),begin);
    if(y)seam+=history[y*shared+seam];
  }
  ctx.putImageData(incoming,start,0);
}
function cropPanel(source,x,width){
  const c=makePanel(width),g=c.getContext('2d');
  g.drawImage(source,x,0,width,H,0,0,width,H);return c;
}
function oceanPanel(img,midSea=false){
  const source=panelFrom(img),x=midSea?Math.round(source.width*.23):0,width=Math.round(source.width*(midSea?.53:.62));
  // Preserve the original horizon and proportions across the entire ocean.
  return cropPanel(source,x,width);
}
function pacificTravel(preloaded){
  // Use the painted mountain-to-ocean route, cutting before the eucalyptus
  // at its far right so the sand and horizontal horizon meet Sydney's edge.
  const sea=panelFrom(preloaded.pacific);
  const start=Math.round(sea.width*.20),end=Math.round(sea.width*.69);
  return cropPanel(sea,start,end-start);
}

const travelKeysByRoute={
  1:['huse','hav'],2:['hav'],3:['meadow'],4:['meadow','forest'],
  5:['winter'],6:['seasonMountains'],7:['pacific'],8:['seasonMountains'],
  9:['winter'],10:['seasonMountains'],11:['seasonMountains'],12:['seasonMountains'],
  13:['meadow'],14:['seasonMountains'],15:['meadow'],16:['seasonMountains'],
  17:['winter'],18:['forest'],19:['seasonMountains'],20:['meadow'],
  21:['forest'],22:['meadow'],23:['forest']
};
const stationX=(panel,position)=>Math.round((panel.width-VIEW)*position);
function stationPanel(id,image){
  if(id===3)return alignHorizon(image,466,455);
  if(id===4){
    const height=Math.round(H*1.02);
    const width=Math.round((image.naturalWidth||image.width)*height/(image.naturalHeight||image.height));
    const panel=makePanel(width);
    panel.getContext('2d').drawImage(image,0,0,width,height);
    return panel;
  }
  return panelFrom(image);
}
function travelFiles(left){
  return Object.fromEntries(travelKeysByRoute[left].map(key=>[key,travelAssets[key]]));
}
async function compose(left,right,leftPanel,rightPanel,leftPosition,rightPosition,preloaded){
    const origin=leftPanel,originalDestination=rightPanel;
    const first=cropPanel(origin,stationX(origin,leftPosition),origin.width-stationX(origin,leftPosition));
    const destination=cropPanel(originalDestination,0,stationX(originalDestination,rightPosition)+VIEW);
    // Land routes reuse their appropriate landscape panels. The country
    // endpoints are exact mirrored edge strips; the central landscape
    // varies naturally instead of imposing the same foreground on countries.
    if(left>=3&&right===left+1){
      const edgeWidth=left===7?180:300,shared=left===7?120:180;
      const outgoing=mirroredEdge(first,first.width-edgeWidth,edgeWidth);
      const incoming=mirroredEdge(destination,0,edgeWidth);
      const meadow=preloaded.meadow?panelFrom(preloaded.meadow):null;
      const season=preloaded.seasonMountains?panelFrom(preloaded.seasonMountains):null;
      const meadowSlice=(start,length)=>cropPanel(meadow,Math.round(meadow.width*start),Math.round(meadow.width*length));
      const seasonSlice=(start,length)=>cropPanel(season,Math.round(season.width*start),Math.round(season.width*length));
      let modules;
      switch(left){
        case 3: modules=[meadow]; break;
        case 4: modules=[mirroredEdge(meadow,meadow.width-1200,1200),panelFrom(preloaded.forest)]; break;
        case 5:
        case 9:
        case 17: modules=[panelFrom(preloaded.winter)]; break;
        case 6: modules=[season]; break;
        case 7: modules=[pacificTravel(preloaded)]; break;
        case 8: modules=[mirroredEdge(season,0,season.width)]; break;
        case 10: modules=[seasonSlice(0,.76)]; break;
        case 11: modules=[mirroredEdge(season,0,Math.round(season.width*.85))]; break;
        case 12: modules=[seasonSlice(0,.80)]; break;
        case 13: modules=[mirroredEdge(meadow,Math.round(meadow.width*.12),Math.round(meadow.width*.76))]; break;
        case 14: modules=[seasonSlice(.43,.39)]; break;
        case 15: modules=[meadowSlice(.14,.71)]; break;
        case 16: modules=[mirroredEdge(season,0,season.width)]; break;
        case 18: modules=[panelFrom(preloaded.forest)]; break;
        case 19: modules=[seasonSlice(.36,.52)]; break;
        case 20: modules=[meadowSlice(.12,.77)]; break;
        case 21: modules=[panelFrom(preloaded.forest)]; break;
        case 22: modules=[mirroredEdge(meadow,Math.round(meadow.width*.09),Math.round(meadow.width*.82))]; break;
        case 23: modules=[panelFrom(preloaded.forest)]; break;
      }
      const fieldX=first.width,positions=[];
      let cursor=fieldX+outgoing.width;
      for(const panel of modules){const x=cursor-shared;positions.push(x);cursor=x+panel.width}
      const incomingX=cursor-shared,arrivalX=incomingX+incoming.width;
      const c=makePanel(arrivalX+destination.width),wc=c.getContext('2d',{willReadFrequently:true});
      wc.drawImage(first,0,0);wc.drawImage(outgoing,fieldX,0);
      for(const [index,panel] of modules.entries()){
        await joinPanel(wc,panel,positions[index],shared);
      }
      await joinPanel(wc,incoming,incomingX,shared);wc.drawImage(destination,arrivalX,0);
      c.routeMarkers={fieldX,positions,incomingX,arrivalX};return c;
    }
    // Denmark leaves through its own city travel art. New Zealand departs
    // through a re-used, mirrored portion of its own flag-free coastline.
    const exit=left===1?panelFrom(preloaded.huse):mirroredEdge(origin,0,Math.round(origin.width*.60));
    const sea=oceanPanel(preloaded.hav,left!==1);
    // Each country has its own kind of entrance, never a generic coastline
    // imposed on the artwork. Irish cliffs begin quite early: use only its
    // open-sea edge as the shared connector.
    const take=right===2?480:180,arrivalOverlap=right===2?240:120;
    const approach=mirroredEdge(destination,0,take);
    const departure=mirroredEdge(first,first.width-overlap,overlap);
    const townX=first.width,seaX=townX+exit.width-overlap;
    const approachX=seaX+sea.width-arrivalOverlap,arrivalX=approachX+approach.width;
    const c=makePanel(arrivalX+destination.width),wc=c.getContext('2d',{willReadFrequently:true});
    wc.drawImage(first,0,0);wc.drawImage(departure,first.width,0);
    await joinPanel(wc,exit,townX,overlap);
    await joinPanel(wc,sea,seaX,overlap);
    await joinPanel(wc,approach,approachX,arrivalOverlap);
    wc.drawImage(destination,arrivalX,0);
    c.routeMarkers={townX,seaX,approachX,arrivalX};return c;

}
return {H,VIEW,stationX,stationPanel,travelFiles,compose};
})();

const game=document.getElementById('game'),canvas=document.getElementById('fx'),ctx=canvas.getContext('2d'),sleigh=document.getElementById('sleigh');
let level=24,solved=false,countVersion=0,travel=null,travelLoading=false,lastSleighX=.15,lastSleighY=.095; let w=0,h=0,elapsed=0,last=performance.now(),running=true,altitude=0,targetAltitude=0,flakes=[],sparkles=[],sparkClock=0;
const rand=(a,b)=>a+Math.random()*(b-a);
function resize(){w=game.clientWidth;h=w*9/16;const ratio=Math.min(devicePixelRatio||1,2);canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);flakes=Array.from({length:100},()=>({x:rand(0,w),y:rand(0,h),size:rand(1,3),speed:rand(12,47),drift:rand(-9,12),alpha:rand(.25,.82)}))}
new ResizeObserver(resize).observe(game);resize();
// Render animated reindeer legs from the existing transparent game sprite.
// Each lower leg bends in horizontal strips, so it stays attached at the hip.
const sleighSprite=new Image(),sleighCtx=sleigh.getContext('2d');
const legAreas=[
  [770,444,195,116,0,0],[988,443,110,108,0,1],
  [1098,443,196,116,1,0],[1322,440,111,108,1,1],
  [1435,438,181,118,2,0],[1645,436,111,104,2,1],
  [1755,423,185,115,3,0],[1973,417,116,100,3,1]
];
const gaitFrames=[];let gaitTime=0,lastGait=-1;
sleighSprite.onload=()=>{
  for(let i=0;i<16;i++){
    const c=document.createElement('canvas');c.width=1086;c.height=362;
    const g=c.getContext('2d');g.scale(.5,.5);g.imageSmoothingEnabled=false;
    g.drawImage(sleighSprite,0,0,2172,724);
    for(const [x,y,ww,hh] of legAreas)g.clearRect(x,y,ww,hh);
    const phase=i/16*Math.PI*2;
    for(const [x,y,ww,hh,deer,front] of legAreas){
      // Alternating forelegs/hindlegs and staggered antiphase between deer.
      const wave=phase+deer*.72+front*Math.PI;
      const swing=Math.sin(wave)*43,stretch=1+Math.cos(wave)*.13;
      for(let yy=0;yy<hh;yy+=4){
        const bh=Math.min(4,hh-yy),depth=yy/hh;
        const dx=Math.round(swing*depth*depth);
        g.drawImage(sleighSprite,x,y+yy,ww,bh,x+dx,y+yy*stretch,ww,bh*stretch);
      }
    }
    gaitFrames.push(c);
  }
  sleighCtx.drawImage(gaitFrames[0],0,0);
};
sleighSprite.src=asset('kane.png');
function animateReindeer(dt){
  if(!gaitFrames.length)return;
  if(running)gaitTime+=dt*(travel?15:7.5);
  const index=Math.floor(gaitTime)%gaitFrames.length;
  if(index===lastGait)return;
  sleighCtx.clearRect(0,0,sleigh.width,sleigh.height);
  sleighCtx.drawImage(gaitFrames[index],0,0);lastGait=index;
}
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(running){elapsed+=dt;altitude+=(targetAltitude-altitude)*Math.min(1,dt*4);for(const f of flakes){f.x+=f.drift*dt;f.y+=f.speed*dt;if(f.y>h+3){f.y=-4;f.x=rand(0,w)}if(f.x<0)f.x=w;if(f.x>w)f.x=0}}
animateReindeer(dt);let x=.28*w,y=h*(.095+altitude+Math.sin(elapsed*2.2)*.012);
if(travel){const t=Math.min(1,(now-travel.start)/travel.duration),ease=t<.08?t*t/.16:t>.92?1-(1-t)*(1-t)/.16:t-.04;const p=t<.08?ease/0.92:t>.92?1-(1-t)*(1-t)/.16/.92:(t-.04)/.92;
  const clamped=Math.max(0,Math.min(1,p));travel.progress=clamped;
  drawTravel(travel.reverse?1-clamped:clamped);
  const intro=Math.min(1,t*7),mix=intro*intro*(3-2*intro);
  x=w*(travel.fromX*(1-mix)+.28*mix);y=h*(travel.fromY*(1-mix)+(.095+Math.sin(elapsed*2.2)*.012)*mix);
  if(t===1){const target=travel.target;const savedElapsed=elapsed;finishFlight(target,savedElapsed)}
}
const flightDirection=travel&&!travel.reverse?1:-1;
lastSleighX=x/w;lastSleighY=y/h;
sleigh.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) rotate('+Math.sin(elapsed*2.2)*1.4+'deg) scaleX('+flightDirection+')';
if(running){sparkClock+=dt;while(sparkClock>.055){sparkClock-=.055;sparkles.push({x:x+w*(flightDirection<0?.405:.025),y:y+h*.095+rand(-7,7),life:rand(.45,1.2),size:rand(1.5,4)})}for(const s of sparkles){s.x-=dt*w*.025*flightDirection;s.y+=dt*12;s.life-=dt;}sparkles=sparkles.filter(s=>s.life>0)}
ctx.clearRect(0,0,w,h);const snow=travel&&Math.min(travel.from,travel.target)===9&&Math.max(travel.from,travel.target)===10?1:travel?(([1,5,6,9,10,12,17,18,24].includes(travel.from)?Math.max(0,1-travel.progress*4):0)+([1,5,6,9,10,12,17,18,24].includes(travel.target)?Math.max(0,(travel.progress-.72)/.28):0)):([1,5,6,9,10,12,17,18,24].includes(level)?1:0);if(snow>0)for(const f of flakes){ctx.fillStyle='rgba(240,250,255,'+(f.alpha*snow)+')';ctx.fillRect(Math.round(f.x),Math.round(f.y),Math.round(f.size),Math.round(f.size))}
for(const s of sparkles){ctx.fillStyle='rgba(255,204,89,'+Math.min(1,s.life*1.5)+')';const z=s.size;ctx.fillRect(Math.round(s.x-z/2),Math.round(s.y-z/2),z,z);ctx.fillRect(Math.round(s.x-1),Math.round(s.y-z),2,z*2);ctx.fillRect(Math.round(s.x-z),Math.round(s.y-1),z*2,2)}
requestAnimationFrame(frame)}
function move(d){targetAltitude=Math.max(-.055,Math.min(.22,targetAltitude+d*.045))}
document.addEventListener('keydown',e=>{
  if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();move(e.key==='ArrowUp'?-1:1)}
});
const form=document.getElementById('riddleForm'),answer=document.getElementById('answer'),feedback=document.getElementById('feedback'),submit=document.getElementById('submitAnswer'),progressText=document.getElementById('progress');
const travelStrip=document.getElementById('travelStrip'),trackContext=travelStrip.getContext('2d');
const continueJourney=document.getElementById('continueJourney');
const answerRow=form.querySelector('.answer-row');

const countries={
  1:{name:'Danmark',asset:'danmark-front.png',position:0,children:935146,flag:''},
  2:{name:'New Zealand',asset:'new-zealand-wide.png',position:1,children:951926,flag:'nz'},
  3:{name:'Irland',asset:'country-ireland.png',position:.60,children:992447,flag:'ie'},
  4:{name:'Portugal',asset:'country-portugal.png',position:.56,children:1373730,flag:'pt',emoji:'🇵🇹'},
  5:{name:'Sverige',asset:'country-sweden.png',position:.56,children:1770323,flag:'se'},
  6:{name:'Rumænien',asset:'country-romania.png',position:.52,children:2958657,flag:'ro'},
  7:{name:'Chile',asset:'country-chile.png',position:.26,children:3286221,flag:'cl',emoji:'🇨🇱'},
  8:{name:'Australien',asset:'country-australia.png',position:.50,children:4882119,flag:'au',emoji:'🇦🇺'},
  9:{name:'Polen',asset:'country-poland.png',position:.49,children:5275000,flag:'pl'},
  10:{name:'Sydkorea',asset:'country-south-korea.png',position:.50,children:5275000,flag:'kr',emoji:'🇰🇷'},
  11:{name:'Spanien',asset:'country-spain.png',position:.50,children:6210000,flag:'es',emoji:'🇪🇸'},
  12:{name:'Canada',asset:'country-canada.png',position:.50,children:6240000,flag:'ca',emoji:'🇨🇦'},
  13:{name:'Italien',asset:'country-italy.png',position:.44,children:6880000,flag:'it',emoji:'🇮🇹'},
  14:{name:'Peru',asset:'country-peru.png',position:.50,children:8155000,flag:'pe',emoji:'🇵🇪'},
  15:{name:'Argentina',asset:'country-argentina.png',position:.59,children:9640000,flag:'ar',emoji:'🇦🇷'},
  16:{name:'Frankrig',asset:'country-france.png',position:.50,children:11160000,flag:'fr',emoji:'🇫🇷'},
  17:{name:'Tyskland',asset:'country-germany.png',position:.50,children:11600000,emoji:'🇩🇪'},
  18:{name:'Storbritannien',asset:'country-united-kingdom.png',position:.50,children:11800000,emoji:'🇬🇧'},
  19:{name:'Japan',asset:'country-japan.png',position:.50,children:13900000,emoji:'🇯🇵'},
  20:{name:'Sydafrika',asset:'country-south-africa.png',position:.50,children:16700000,emoji:'🇿🇦'},
  21:{name:'Filippinerne',asset:'country-philippines.png',position:.50,children:31700000,emoji:'🇵🇭'},
  22:{name:'Mexico',asset:'country-mexico.png',position:.50,children:31800000,emoji:'🇲🇽'},
  23:{name:'Brasilien',asset:'country-brazil.png',position:.50,children:41300000,emoji:'🇧🇷'},
  24:{name:'USA',asset:'country-usa.png',position:.50,children:58400000,emoji:'🇺🇸'}
};
const routeOrder=Object.keys(countries).map(Number).reverse();

const totalChildren=routeOrder.reduce((total,id)=>total+countries[id].children,0);
const stageNumber=id=>routeOrder.indexOf(id)+1;
const progressBefore=id=>100*routeOrder.slice(0,stageNumber(id)-1)
  .reduce((total,previous)=>total+countries[previous].children,0)/totalChildren;

const {H,VIEW}=PanoramaEngine;
const stationPanels=new Map();
const stationJobs=new Map();
let world=null;
let activeRouteKey=null;
const panoramaCache=new Map();
let wantedRoutes=new Set();
let preparationVersion=0;
const lookAhead=1;
const background=document.getElementById('background');
const flightPanorama=document.getElementById('flightPanorama');
const flightContext=flightPanorama.getContext('2d');

function loadImage(name){
  const img=new Image();
  img.src=asset(name);
  return img.decode().then(()=>img);
}
async function loadStation(id){
  if(stationPanels.has(id))return stationPanels.get(id);
  if(stationJobs.has(id))return stationJobs.get(id);
  const job=loadImage(countries[id].asset).then(image=>{
    const panel=PanoramaEngine.stationPanel(id,image);
    if(Math.abs(id-level)<=1)stationPanels.set(id,panel);
    return panel;
  }).finally(()=>stationJobs.delete(id));
  stationJobs.set(id,job);
  return job;
}

function routeKey(from,to){
  return Math.min(from,to)+'-'+Math.max(from,to);
}
async function composeRoute(from,to){
  const left=Math.min(from,to), right=Math.max(from,to);
  const files=PanoramaEngine.travelFiles(left);
  const [origin,destination,scenery]=await Promise.all([
    loadStation(left),loadStation(right),
    Promise.all(Object.entries(files).map(async ([key,name])=>[key,await loadImage(name)]))
  ]);
  const canvas=await PanoramaEngine.compose(left,right,origin,destination,countries[left].position,countries[right].position,Object.fromEntries(scenery));
  return {image:canvas,width:canvas.width,height:canvas.height,routeMarkers:canvas.routeMarkers};
}
function releaseRoute(route){
  if(route.image.close)route.image.close();
  else route.image.width=1;
}
function buildWorld(from,to){
  const key=routeKey(from,to);
  const cached=panoramaCache.get(key);
  if(cached)return cached.promise;
  const entry={route:null,promise:null};
  entry.promise=composeRoute(from,to).then(route=>{
    entry.route=route;
    if(panoramaCache.get(key)!==entry)releaseRoute(route);
    return route;
  }).catch(error=>{
    if(panoramaCache.get(key)===entry)panoramaCache.delete(key);
    throw error;
  });
  panoramaCache.set(key,entry);
  return entry.promise;
}
function prunePanoramas(){
  for(const [key,entry] of panoramaCache){
    if(wantedRoutes.has(key)||key===activeRouteKey)continue;
    panoramaCache.delete(key);
    if(entry.route)releaseRoute(entry.route);
  }
}
function nextIdleTime(){
  return new Promise(resolve=>{
    if('requestIdleCallback' in window)requestIdleCallback(resolve,{timeout:350});
    else setTimeout(resolve,60);
  });
}
async function prepareUpcomingRoutes(id){
  const version=++preparationVersion;
  const index=stageNumber(id)-1;
  const next=routeOrder.slice(index,index+lookAhead+1);
  const pairs=next.slice(1).map((destination,i)=>[next[i],destination]);
  wantedRoutes=new Set(pairs.map(([from,to])=>routeKey(from,to)));
  prunePanoramas();
  for(const [from,to] of pairs){
    await nextIdleTime();
    if(version!==preparationVersion)return;
    try{
      const panorama=buildWorld(from,to);
      if(from===id){
        // Keep the immediate arrival view ready alongside the flight itself.
        await Promise.all([panorama,loadStation(to)]);
      }else{
        await panorama;
      }
    }catch(error){
      console.warn('Kunne ikke forberede en kommende flyvetur',error);
    }
  }
}

function drawView(panel,x){
  if(!panel||!w||!h)return;
  const ratio=Math.min(devicePixelRatio||1,2),pw=Math.max(1,Math.round(w*ratio)),ph=Math.max(1,Math.round(h*ratio));
  if(travelStrip.width!==pw||travelStrip.height!==ph){travelStrip.width=pw;travelStrip.height=ph}
  trackContext.imageSmoothingEnabled=true;
  trackContext.drawImage(panel,Math.round(x),0,VIEW,H,0,0,pw,ph);
}
function mountFlight(route){
  flightPanorama.width=route.width;
  flightPanorama.height=route.height;
  flightPanorama.style.width=100*route.width/VIEW+'%';
  flightContext.drawImage(route.image,0,0);
}
function drawTravel(progress){
  const x=(world.width-VIEW)*Math.max(0,Math.min(1,progress));
  flightPanorama.style.transform='translate3d('+(-100*x/world.width)+'%,0,0)';
}
function drawStation(id,panel=stationPanels.get(id)){
  if(!panel)return;
  drawView(panel,PanoramaEngine.stationX(panel,countries[id].position));
  travelStrip.classList.add('active');
}
function setFlightLoading(loading){
  continueJourney.disabled=loading;
}
async function startFlight(target){
  if(travel||travelLoading||!countries[target]||target===level)return;
  travelLoading=true;
  setFlightLoading(true);
  document.getElementById('badge').textContent='PÅ VEJ TIL '+countries[target].name.toUpperCase();
  activeRouteKey=routeKey(level,target);
  try{
    const [panorama]=await Promise.all([buildWorld(level,target),loadStation(target)]);
    world=panorama;
    mountFlight(world);
  }catch(error){
    console.error('Kunne ikke indlæse panorama',error);
    world=null;
    activeRouteKey=null;
    prunePanoramas();
    travelLoading=false;
    setFlightLoading(false);
    openStation(target);
    return;
  }
  const reverse=target<level;
  drawTravel(reverse?1:0);
  travelStrip.classList.add('active');
  game.classList.add('flying');
  document.getElementById('riddle').setAttribute('aria-hidden','true');
  const routeId=Math.min(level,target);
  const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?1:(routeId>=8?19000:routeId>=5?17000:routeId>=3?14000:11000);
  travel={target,from:level,reverse,start:performance.now(),duration,fromX:lastSleighX,fromY:lastSleighY,progress:0};
  travelLoading=false;
  skip.focus({preventScroll:true});
}
function finishFlight(target,savedElapsed){
  travel=null;
  showCountry(target);
  drawStation(target);
  game.classList.remove('flying');
  flightPanorama.width=1;
  world=null;
  activeRouteKey=null;
  document.getElementById('riddle').removeAttribute('aria-hidden');
  elapsed=savedElapsed;
  setFlightLoading(false);
  prepareUpcomingRoutes(target);
}
function showPercent(value){
  progressText.textContent=value.toLocaleString('da-DK',{minimumFractionDigits:2,maximumFractionDigits:2})+'%';
}
const question = document.getElementById('question');
const badge = document.getElementById('badge');
const skip = document.getElementById('skip');
const host = window.frameElement?.kanetur;
const quiz = Object.fromEntries(questions.map(([country,prompt,...accepted])=>
  [country, {prompt,accepted}]));
async function answerDigest(input) {
  const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input));
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
let finalWord='';
function normalizeAnswer(input){
  return input.normalize('NFC').trim().toLocaleLowerCase('da-DK').replace(/[.!?]+$/,'').trim();
}
function showCountry(id){
  const info=countries[id];
  const stage=stageNumber(id);
  countVersion++;
  level=id;
  solved=false;
  for(const key of stationPanels.keys()){
    if(Math.abs(key-id)>1)stationPanels.delete(key);
  }
  background.src=asset(info.asset);
  background.style.objectPosition=(info.position*100)+'% center';
  background.alt=info.name+' i pixelgrafik';
  const flag=document.getElementById('flag');
  flag.className=info.emoji?'flag emoji':'flag '+(info.flag||'');
  flag.textContent=info.emoji||'';
  document.getElementById('countryName').textContent=info.name.toUpperCase();
  document.getElementById('levelNumber').textContent='BANE '+stage+' / '+routeOrder.length;
  question.textContent=quiz[info.name].prompt;
  badge.textContent='';
  answer.value='';
  answer.disabled=false;
  submit.disabled=false;
  answerRow.hidden=false;
  continueJourney.hidden=true;
  feedback.textContent='';
  delete feedback.dataset.state;
  answer.removeAttribute('aria-invalid');
  document.title='Julemandens gådespil – '+info.name;
  game.setAttribute('aria-label','Julemandens gådespil, '+info.name);
  elapsed=6;
  sparkles=[];
  showPercent(progressBefore(id));
  if(window.matchMedia('(pointer: fine)').matches)answer.focus({preventScroll:true});
}
function openStation(id){
  travelStrip.classList.remove('active');
  showCountry(id);
  preparationVersion++;
  wantedRoutes.clear();
  prunePanoramas();
  loadStation(id).then(panel=>{
    if(level!==id||travel||travelLoading)return;
    drawStation(id,panel);
    prepareUpcomingRoutes(id);
  }).catch(error=>console.error('Kunne ikke indlæse landets panorama',error));
}
function solve(value){
  if(solved)return;
  solved=true;
  const next=routeOrder[stageNumber(level)];
  host?.save(next ? stageNumber(next) : routeOrder.length);
  // Den bestemte form accepteres også. Kalenderen bruger den ubestemte.
  if (!next) finalWord=value.replace(/n$/, '');
  answer.disabled=true;
  submit.disabled=true;
  answerRow.hidden=true;
  feedback.dataset.state='correct';
  feedback.textContent=next?'Rigtigt!':host?.finishText || 'I har besøgt alle 24 lande. Glædelig jul!';
  question.textContent=next ? (value==='kfc'?'KFC':value[0].toLocaleUpperCase('da-DK')+value.slice(1)) : 'Jeres sidste ord er »'+finalWord+'«';
  continueJourney.textContent=next?'Flyv til '+countries[next].name+' →':(host?.finishButton || 'Spil igen');
  continueJourney.hidden=false;
  continueJourney.disabled=false;
  continueJourney.focus({preventScroll:true});
  const from=progressBefore(level);
  const to=next?progressBefore(next):100;
  const start=performance.now(), version=++countVersion;
  function count(now){
    if(version!==countVersion)return;
    const fraction=Math.min(1,Math.max(0,(now-start)/650));
    showPercent(from+(to-from)*fraction);
    if(fraction<1)requestAnimationFrame(count);
  }
  requestAnimationFrame(count);
}
continueJourney.addEventListener('click',()=>{
  if(!solved||travel||travelLoading)return;
  const next=routeOrder[stageNumber(level)];
  if(next)startFlight(next);
  else if(host)host.finish(finalWord);
  else openStation(routeOrder[0]);
});
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(solved||travel||travelLoading)return;
  const value=normalizeAnswer(answer.value);
  const current=quiz[countries[level].name];
  const hash=await answerDigest(value);
  if(solved||travel||travelLoading||current!==quiz[countries[level].name]||value!==normalizeAnswer(answer.value))return;
  if(current.accepted.includes(hash)){
    solve(value);
  }else{
    feedback.dataset.state='wrong';
    feedback.textContent=!value||/\s/.test(value)?'Skriv ét ord.':'Ikke helt. Prøv igen!';
    answer.setAttribute('aria-invalid','true');
    answer.focus({preventScroll:true});
    answer.select();
  }
});
answer.addEventListener('input',()=>{
  if(solved)return;
  answer.removeAttribute('aria-invalid');
  feedback.textContent='';
  delete feedback.dataset.state;
});
skip.addEventListener('click',()=>{
  if(travel)finishFlight(travel.target,elapsed);
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && host){e.preventDefault();host.close();} });
const requested=host?.stage || 1;
openStation(routeOrder[requested-1]??routeOrder[0]);
elapsed=6;requestAnimationFrame(frame);
new ResizeObserver(()=>{if(!travel&&!travelLoading)drawStation(level)}).observe(game);
