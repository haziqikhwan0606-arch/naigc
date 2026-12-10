

const fs = require('fs');
const cp = require('child_process');

// Restore clean engine-BRf7lQZ-.js and model-DrggQNlr.js from 9e15d28
cp.execSync('git checkout 9e15d28 -- build/assets/engine-BRf7lQZ-.js build/assets/model-DrggQNlr.js');

// 1. Update model-DrggQNlr.js to fetch NAIGC_MASCOT_FINAL.glb
const modelPath = 'build/assets/model-DrggQNlr.js';
let modelCode = fs.readFileSync(modelPath, 'utf8');
modelCode = modelCode.replace(
  '../../memory-quest/landing-v4/android.glb',
  '../../NAIGC_MASCOT_FINAL.glb'
);
fs.writeFileSync(modelPath, modelCode);
console.log('Updated model-DrggQNlr.js');

// 2. Update engine-BRf7lQZ-.js
const enginePath = 'build/assets/engine-BRf7lQZ-.js';
let engineCode = fs.readFileSync(enginePath, 'utf8');

// Save top-level CanvasTexture (O), BufferGeometry (k), BufferAttribute (j) before createEngine shadows them
engineCode = engineCode.replace('var Me=new x(0,1,0)', 'var _CanvasTex=O,_BufGeo=k,_BufAttr=j,_ShaderMat=b,Me=new x(0,1,0)');

// Adjust podium camera distance so mascot matches Image 1 hover proportions between the 8 pillars
engineCode = engineCode.replace(/podium:\{yaw:2,dist:1\.60,/g, 'podium:{yaw:0,dist:1.42,');
engineCode = engineCode.replace(/lift:\.01,look:0,shift:0/g, 'lift:-0.01,look:-0.01,shift:0');
engineCode = engineCode.replace(/toneMappingExposure=0\.92/g, 'toneMappingExposure=1.28');

const startMarker = 'let root=new Te;root.name="Full_Cyborg_Armature";';
const endMarker = 'h?.(.9);let P=be(C,root);';
const sIdx = engineCode.indexOf(startMarker);
const eIdx = engineCode.indexOf(endMarker);

if (sIdx === -1 || eIdx === -1) {
  throw new Error(`Could not find armature block markers: sIdx=${sIdx}, eIdx=${eIdx}`);
}

const newArmatureBlock = `let root=new Te;root.name="NAIGC_Mascot_Root";let body=we.scene;body.rotation.y=0;body.position.set(0,0,0);let rigJoints={},leftShoulder=null,rightShoulder=null,leftElbow=null,rightElbow=null,lowerNeck=null,upperNeck=null,headJoint=null,helmetGroup=null,headGroupItem=null,visorMesh=null,visorCanvas=null,visorTex=null;
function attachOrigVisor(vm){
  visorCanvas=document.createElement("canvas");visorCanvas.width=512;visorCanvas.height=512;
  visorTex=new _CanvasTex(visorCanvas);visorTex.colorSpace="srgb";visorTex.flipY=!1;visorTex.needsUpdate=!0;
  vm.material=new ae({name:"NAIGC_OLED_Visor",map:visorTex,emissiveMap:visorTex,emissive:16777215,emissiveIntensity:0.55,roughness:.14,metalness:.08,envMapIntensity:.45});
  return vm;
}
function smoothMeshNormals(geo){
  let pos=geo.attributes.position,norm=geo.attributes.normal;
  if(!pos)return;
  if(!norm){geo.computeVertexNormals();norm=geo.attributes.normal}
  let map=new Map(),n=pos.count;
  for(let i=0;i<n;i++){
    let k=Math.round(pos.getX(i)*1e5)+"_"+Math.round(pos.getY(i)*1e5)+"_"+Math.round(pos.getZ(i)*1e5);
    let arr=map.get(k);if(!arr){arr=[];map.set(k,arr)}
    arr.push(i);
  }
  let out=new Float32Array(n*3);
  for(let arr of map.values()){
    if(arr.length===1){
      let i=arr[0];out[i*3]=norm.getX(i);out[i*3+1]=norm.getY(i);out[i*3+2]=norm.getZ(i);
      continue;
    }
    for(let a of arr){
      let ax=norm.getX(a),ay=norm.getY(a),az=norm.getZ(a),sx=0,sy=0,sz=0;
      for(let b of arr){
        let bx=norm.getX(b),by=norm.getY(b),bz=norm.getZ(b);
        if(ax*bx+ay*by+az*bz>0.35){sx+=bx;sy+=by;sz+=bz}
      }
      let l=Math.hypot(sx,sy,sz)||1;
      out[a*3]=sx/l;out[a*3+1]=sy/l;out[a*3+2]=sz/l;
    }
  }
  geo.setAttribute("normal",new _BufAttr(out,3));
}
function buildChestBadge(cm){
  let c=document.createElement("canvas");c.width=512;c.height=512;let ctx=c.getContext("2d");
  let grd=ctx.createLinearGradient(0,40,0,300);grd.addColorStop(0,"#0a64c8");grd.addColorStop(0.55,"#043c8c");grd.addColorStop(1,"#01183b");
  ctx.fillStyle=grd;ctx.fillRect(0,0,512,512);
  ctx.save();ctx.translate(256,164);ctx.scale(1.25,1);
  ctx.fillStyle="#ffffff";ctx.font="900 68px 'Plus Jakarta Sans',sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
  if("letterSpacing"in ctx)ctx.letterSpacing="4px";
  ctx.shadowColor="rgba(0,225,255,0.45)";ctx.shadowBlur=8;ctx.fillText("NAIGC",0,0);
  ctx.restore();
  let ec=document.createElement("canvas");ec.width=512;ec.height=512;let ectx=ec.getContext("2d");
  ectx.fillStyle="#000000";ectx.fillRect(0,0,512,512);
  ectx.save();ectx.translate(256,164);ectx.scale(1.25,1);
  ectx.fillStyle="#ffffff";ectx.font="900 68px 'Plus Jakarta Sans',sans-serif";ectx.textAlign="center";ectx.textBaseline="middle";
  if("letterSpacing"in ectx)ectx.letterSpacing="4px";
  ectx.fillText("NAIGC",0,0);
  ectx.restore();
  let tex=new _CanvasTex(c);tex.colorSpace="srgb";tex.flipY=!1;tex.needsUpdate=!0;
  let etex=new _CanvasTex(ec);etex.colorSpace="srgb";etex.flipY=!1;etex.needsUpdate=!0;
  cm.material=new ae({name:"NAIGC_Chest_Badge",map:tex,emissiveMap:etex,emissive:16777215,emissiveIntensity:.35,roughness:.18,metalness:.10,envMapIntensity:.45,side:2});
}
function drawVisorFace(tMs,eyeShiftX,eyeShiftY){
  if(!visorCanvas||!visorTex)return;
  let ctx=visorCanvas.getContext("2d"),w=512,h=512;
  ctx.fillStyle="#0a1632";ctx.fillRect(0,0,w,h);
  let blinkCycle=tMs%2400,blinkScale=1;
  if(blinkCycle<360)blinkScale=Math.max(0.05,1-Math.sin((blinkCycle/360)*Math.PI)*0.95);
  else if(blinkCycle>=480&&blinkCycle<820)blinkScale=Math.max(0.05,1-Math.sin(((blinkCycle-480)/340)*Math.PI)*0.95);
  let ox=eyeShiftX*18,oy=eyeShiftY*14,sx=1+(1-blinkScale)*0.18;
  ctx.save();
  ctx.shadowColor="#00e5ff";ctx.shadowBlur=8+12*blinkScale;ctx.fillStyle="#66f2ff";
  [-66,66].forEach(dx=>{
    ctx.save();ctx.translate(256+dx+ox,130+oy);
    if(blinkScale<0.28){
      ctx.beginPath();ctx.strokeStyle="#66f2ff";ctx.lineWidth=11;ctx.lineCap="round";
      ctx.moveTo(-24,4);ctx.quadraticCurveTo(0,-10,24,4);ctx.stroke();
    }else{
      ctx.scale(sx,blinkScale);
      ctx.beginPath();ctx.ellipse(0,0,22,26,0,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  });
  ctx.beginPath();ctx.strokeStyle="#66f2ff";ctx.lineWidth=18;ctx.lineCap="round";
  ctx.arc(256+ox,176+oy,66,Math.PI*0.18,Math.PI*0.82);ctx.stroke();
  ctx.restore();
  visorTex.needsUpdate=!0;
}
let fireCanvas=null,fireTex=null,fireMat=null;
function drawBlueFireTex(t){
  if(!fireCanvas){
    fireCanvas=document.createElement("canvas");fireCanvas.width=160;fireCanvas.height=288;
    fireTex=new _CanvasTex(fireCanvas);fireTex.colorSpace="srgb";
  }
  let ctx=fireCanvas.getContext("2d"),w=160,h=288;
  ctx.clearRect(0,0,w,h);
  let flicker=.92+Math.sin(t*22)*.05+Math.cos(t*37)*.03;
  let sway=Math.sin(t*14)*6;
  // Soft outer electric-blue aura
  let aura=ctx.createRadialGradient(w/2,44,8,w/2+sway*.4,148,84*flicker);
  aura.addColorStop(0,"rgba(40,215,255,0.85)");
  aura.addColorStop(0.35,"rgba(0,115,255,0.68)");
  aura.addColorStop(0.7,"rgba(15,45,215,0.32)");
  aura.addColorStop(1,"rgba(0,15,120,0)");
  ctx.fillStyle=aura;
  ctx.beginPath();ctx.ellipse(w/2+sway*.3,120,62*flicker,118*flicker,0,0,Math.PI*2);ctx.fill();
  // Main plasma jet plume
  let og=ctx.createLinearGradient(w/2,8,w/2+sway,h*flicker);
  og.addColorStop(0,"rgba(180,250,255,0.98)");
  og.addColorStop(0.18,"rgba(0,210,255,0.96)");
  og.addColorStop(0.48,"rgba(0,110,255,0.88)");
  og.addColorStop(0.78,"rgba(25,50,225,0.52)");
  og.addColorStop(1,"rgba(0,20,140,0)");
  ctx.fillStyle=og;
  ctx.beginPath();
  ctx.moveTo(w*0.18,8);
  ctx.bezierCurveTo(w*0.08,76,w*0.24+sway,190,w*0.5+sway*1.2,276*flicker);
  ctx.bezierCurveTo(w*0.76+sway,190,w*0.92,76,w*0.82,8);
  ctx.closePath();ctx.fill();
  // Side plasma tongues
  for(let k=-1;k<=1;k+=2){
    let tw=Math.sin(t*19+k*2.1)*9;
    let tg=ctx.createLinearGradient(w/2+k*16,14,w/2+k*12+tw,210);
    tg.addColorStop(0,"rgba(80,230,255,0.9)");
    tg.addColorStop(0.45,"rgba(0,120,255,0.65)");
    tg.addColorStop(1,"rgba(10,30,180,0)");
    ctx.fillStyle=tg;
    ctx.beginPath();
    ctx.moveTo(w/2+k*8,10);
    ctx.quadraticCurveTo(w/2+k*38+tw,86,w/2+k*14+tw*.7,212);
    ctx.quadraticCurveTo(w/2+k*3,104,w/2+k*8,10);
    ctx.fill();
  }
  // Pulsing Mach shock diamonds inside the jet
  for(let d=0;d<3;d++){
    let dp=((t*2.6+d*0.33)%1);
    let dy=22+dp*135,ds=(1-dp*0.65),da=(1-dp)*0.85;
    let dg=ctx.createRadialGradient(w/2+sway*dp*.5,dy,1,w/2+sway*dp*.5,dy,22*ds);
    dg.addColorStop(0,"rgba(255,255,255,"+da.toFixed(2)+")");
    dg.addColorStop(0.45,"rgba(110,240,255,"+(da*.8).toFixed(2)+")");
    dg.addColorStop(1,"rgba(0,140,255,0)");
    ctx.fillStyle=dg;
    ctx.beginPath();ctx.ellipse(w/2+sway*dp*.5,dy,22*ds,11*ds,0,0,Math.PI*2);ctx.fill();
  }
  // White-hot thruster core at boot sole
  let ig=ctx.createRadialGradient(w/2,20,3,w/2+sway*.2,58,36*flicker);
  ig.addColorStop(0,"rgba(255,255,255,1)");
  ig.addColorStop(0.32,"rgba(190,250,255,0.98)");
  ig.addColorStop(0.68,"rgba(0,190,255,0.55)");
  ig.addColorStop(1,"rgba(0,110,255,0)");
  ctx.fillStyle=ig;
  ctx.beginPath();ctx.ellipse(w/2+sway*.15,48,24*flicker,44*flicker,0,0,Math.PI*2);ctx.fill();
  // Plasma sparks
  for(let p=0;p<7;p++){
    let pr=((t*2.2+p*.15)%1),px=w/2+Math.sin(p*4.1+t*9)*24,py=28+pr*230,pa=(1-pr)*.95;
    ctx.fillStyle="rgba(130,240,255,"+pa.toFixed(2)+")";
    ctx.beginPath();ctx.arc(px,py,2.8*(1-pr*.45),0,Math.PI*2);ctx.fill();
  }
  fireTex.needsUpdate=!0;
}
function makeBootFire(bootMesh){
  let g=new Te,fm=bootMesh;
  if(!fm.isMesh)bootMesh.traverse(c=>{if(c.isMesh&&!fm.isMesh)fm=c});
  fm.geometry.computeBoundingBox();
  let b=new (fm.geometry.boundingBox.constructor)().setFromObject(bootMesh);
  let bw=Math.max(.004,b.max.x-b.min.x),fh=bw*2.55,fw=bw*1.45;
  let geo=new re(fw,fh);
  if(!fireMat){
    drawBlueFireTex(0);
    fireMat=new ae({map:fireTex,emissiveMap:fireTex,emissive:16777215,emissiveIntensity:2.1,toneMapped:!1,transparent:!0,depthWrite:!1,side:2});
  }
  for(let k=0;k<3;k++){
    let p=new y(geo,fireMat);
    p.rotation.y=(k*Math.PI)/3;
    p.position.y=-fh*.42;
    g.add(p);
  }
  g.position.set((b.min.x+b.max.x)*.5,b.min.y+fh*.03,(b.min.z+b.max.z)*.5-(b.max.z-b.min.z)*.08);
  return g;
}
let pendingVisorHelmet=null,leftBoot=null,rightBoot=null,toRemove=[];
let origVisorMesh=null,silhouetteMeshes=[];
let silhouetteMat=new _ShaderMat({
  uniforms:{uTime:{value:0}},
  vertexShader:'precision mediump float;attribute vec3 position;attribute vec3 normal;uniform mat4 modelMatrix;uniform mat4 viewMatrix;uniform mat4 projectionMatrix;uniform float uTime;varying vec3 vWorldPos;void main(){float pulse=0.042+0.012*sin(uTime*3.5);vec3 pos=position+normal*pulse;vec4 wp=modelMatrix*vec4(pos,1.0);vWorldPos=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}',
  fragmentShader:'precision mediump float;uniform float uTime;varying vec3 vWorldPos;void main(){float ang=atan(vWorldPos.x,vWorldPos.z+0.001);float streak1=smoothstep(0.35,0.95,sin(vWorldPos.y*9.0-uTime*5.5+ang*2.0));float streak2=smoothstep(0.55,0.98,sin(vWorldPos.y*14.0+uTime*4.2-ang*3.0));float energy=max(streak1,streak2);vec3 deepBlue=vec3(0.02,0.45,0.95);vec3 cyan=vec3(0.0,0.96,1.0);vec3 violet=vec3(0.68,0.22,1.0);vec3 white=vec3(0.95,1.0,1.0);vec3 col=mix(deepBlue,violet,0.5+0.5*sin(uTime*2.0+vWorldPos.y*4.0));col=mix(col,cyan,streak1);col=mix(col,white,energy*0.75);float alpha=0.25+0.75*energy;gl_FragColor=vec4(col,alpha);}',
  side:1,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1
});
body.traverse(e=>{
  let sn=(e.name||"").replace(/^.*ONLY_RIG[:_]?/i,"");
  if(e.isMesh){
    if(/^pCube1[78]/i.test(sn)){toRemove.push(e);return}
    e.castShadow=!0,e.receiveShadow=!0;
    if(e.geometry){smoothMeshNormals(e.geometry);silhouetteMeshes.push(e)}
    if(sn==="Suit_Chest_Logo"){buildChestBadge(e)}
    else if(e.material&&((e.material.name||"")==="Material.004"||/HELMET_UVMAP/i.test(e.material.map?.name||""))&&!origVisorMesh){origVisorMesh=e}
    else{
      let mats=Array.isArray(e.material)?e.material:[e.material];
      mats.forEach(m=>{if(m){m.flatShading=!1;if(typeof m.metalness==="number")m.metalness=Math.min(m.metalness,.22);if(typeof m.roughness==="number")m.roughness=Math.min(m.roughness,.32);m.envMapIntensity=.72;m.needsUpdate=!0}});
    }
  }
  if(sn==="Left_Boot"&&!leftBoot){leftBoot=e}
  else if(sn==="Right_Boot"&&!rightBoot){rightBoot=e}
  if(/^Helmet(?:\.001|001)$/i.test(sn)&&(e.isMesh||e.children?.some(c=>c.isMesh))&&!pendingVisorHelmet){pendingVisorHelmet=e}
  if(!e.isMesh&&sn==="Helmet"&&!helmetGroup){helmetGroup=e}
  if(sn&&/Joint/i.test(sn)){
    let hasChildElbow=e.children?.some(c=>/Elbow_Joint/i.test(c.name));
    if(sn==="Upper_Neck_Joint"){upperNeck={node:e,q:e.quaternion.clone()}}
    else if(sn==="Lower_Neck_Joint"){lowerNeck={node:e,q:e.quaternion.clone()}}
    else if(sn==="Head_Joint"){headJoint=e}
    else if(/^Left_Elbow_Joint/i.test(sn)){if(hasChildElbow){leftShoulder={node:e,q:e.quaternion.clone()}}else{leftElbow={node:e,q:e.quaternion.clone()}}}
    else if(/^Right_Elbow_Joint/i.test(sn)){if(hasChildElbow){rightShoulder={node:e,q:e.quaternion.clone()}}else{rightElbow={node:e,q:e.quaternion.clone()}}}
    else if(!rigJoints[sn]){rigJoints[sn]={node:e,rx:e.rotation.x,ry:e.rotation.y,rz:e.rotation.z}}
  }
});
toRemove.forEach(n=>n.parent&&n.parent.remove(n));
silhouetteMeshes.forEach(m=>{let om=new y(m.geometry,silhouetteMat);om.name="NAIGC_Silhouette";om.renderOrder=2;m.add(om)});
if(origVisorMesh){visorMesh=attachOrigVisor(origVisorMesh)}
drawVisorFace(0,0,0);
if(upperNeck){
  body.updateMatrixWorld(!0);
  let hg=new Te;hg.name="NAIGC_Head_Helmet_Group";
  let p=upperNeck.node.parent||body;
  p.add(hg);
  hg.position.copy(upperNeck.node.position);
  hg.quaternion.copy(upperNeck.node.quaternion);
  hg.scale.copy(upperNeck.node.scale);
  hg.attach(upperNeck.node);
  if(helmetGroup)hg.attach(helmetGroup);
  else if(pendingVisorHelmet)hg.attach(pendingVisorHelmet);
  if(headJoint)hg.attach(headJoint);
  if(visorMesh)hg.attach(visorMesh);
  headGroupItem={node:hg,q:hg.quaternion.clone()};
}
if(pendingVisorHelmet){
  body.updateMatrixWorld(!0);
  let fm=pendingVisorHelmet.isMesh?pendingVisorHelmet:null;
  if(!fm)pendingVisorHelmet.traverse(c=>{if(c.isMesh&&!fm)fm=c});
  if(fm&&fm.geometry){
    fm.geometry.computeBoundingBox();
    let hb=new (fm.geometry.boundingBox.constructor)().setFromObject(pendingVisorHelmet);
    body.position.x-=((hb.min.x+hb.max.x)*.5);
  }
}
root.add(body);
body.updateMatrixWorld(!0);
let fireL=null,fireR=null;
try{
  fireL=leftBoot?makeBootFire(leftBoot):null;
  fireR=rightBoot?makeBootFire(rightBoot):null;
  if(fireL)root.add(fireL);
  if(fireR)root.add(fireR);
}catch(err){console.error("BOOT_FIRE_ERR",err)}
function rotateWorld(item,axis,angle){
  let n=item.node,Q=n.quaternion.constructor;
  n.quaternion.copy(item.q);
  if(n.parent){
    n.parent.updateMatrixWorld(!0);
    let pq=new Q;n.parent.getWorldQuaternion(pq);
    let la=axis.clone().applyQuaternion(pq.invert()).normalize();
    n.quaternion.premultiply(new Q().setFromAxisAngle(la,angle));
  }
}
function rotateWorld2(item,ax1,a1,ax2,a2){
  let n=item.node,Q=n.quaternion.constructor;
  n.quaternion.copy(item.q);
  if(n.parent){
    n.parent.updateMatrixWorld(!0);
    let pq=new Q;n.parent.getWorldQuaternion(pq);pq.invert();
    if(a1){let l1=ax1.clone().applyQuaternion(pq).normalize();n.quaternion.premultiply(new Q().setFromAxisAngle(l1,a1))}
    if(a2){let l2=ax2.clone().applyQuaternion(pq).normalize();n.quaternion.premultiply(new Q().setFromAxisAngle(l2,a2))}
  }
}
let worldZAxis=new x(0,0,1),worldXAxis=new x(1,0,0),worldYAxis=new x(0,1,0),helmet=upperNeck?upperNeck.node:null,targetHeadYaw=0,targetHeadPitch=0,targetHeadRoll=0,curHeadYaw=0,curHeadPitch=0,curHeadRoll=0,waveStart=-99,nextWaveAt=-1;
if(typeof window<"u"){window.__triggerHiWave=()=>{waveStart=performance.now()*.001};window.addEventListener("pointermove",e=>{let nx=(e.clientX/(window.innerWidth||1))*2-1,ny=(e.clientY/(window.innerHeight||1))*2-1;targetHeadYaw=Math.max(-0.42,Math.min(0.42,nx*0.40)),targetHeadPitch=Math.max(-0.11,Math.min(0.11,ny*0.105)),targetHeadRoll=-nx*0.045},{passive:!0})}`;

engineCode = engineCode.substring(0, sIdx) + newArmatureBlock + engineCode.substring(eIdx);
console.log('Replaced armature block cleanly');

// Guard Screen_glass
const oldScreenGlass = 'let I=fe(C,`Screen_glass`);if(!I)throw Error(`Arcade model is missing Screen_glass.`);';
const newScreenGlass = 'let I=fe(C,`Screen_glass`);if(!I){I=new y(new re(.36,.2025),new ae({transparent:!0,opacity:0,depthWrite:!1}));I.name=`Screen_glass`;I.visible=!1;I.position.set(P.center.x,P.center.y,P.center.z+P.size.z*.25);C.add(I);}';
engineCode = engineCode.replace(oldScreenGlass, newScreenGlass);

// Remove legacy circular haze-bank rings behind mascot so only the 3D silhouette outline animates
engineCode = engineCode.replace('H=Ze(b,S,P,l.hazeBanks)', 'H={update(){},setWisps(){},dispose(){}}');

// Replace per-frame update with hovering idle + Upper_Neck_Joint 3D head tracking + blinking OLED visor face
const oldHeadUpdate = 'helmet&&(()=>{let e=Boolean(q>.25),t=e?targetHeadYaw:0,a=e?targetHeadPitch:0,o=e?targetHeadRoll:0,s=Math.min(1,Math.max(.01,(i||.016)*7.5));curHeadYaw+=(t-curHeadYaw)*s,curHeadPitch+=(a-curHeadPitch)*s,curHeadRoll+=(o-curHeadRoll)*s,helmet.rotation.y=curHeadYaw,helmet.rotation.x=curHeadPitch,helmet.rotation.z=curHeadRoll})()';
const newIdleUpdate = `(()=>{let nowMs=performance.now(),t=nowMs*.001,dt=Math.min(.05,Math.max(.001,i||.016)),s=1-Math.exp(-dt*14.5);let pillarsEl=typeof document<"u"?document.getElementById("naigc-pillars"):null,stageUp=Boolean(pillarsEl&&parseFloat(getComputedStyle(pillarsEl).opacity||"0")>.5);if(stageUp){if(nextWaveAt<0)nextWaveAt=t+1.5;if(t>=nextWaveAt){waveStart=t;nextWaveAt=t+20}}let wt=t-waveStart,waveDur=3.4,waveEnv=0,waveOsc=0;if(wt>=0&&wt<=waveDur){let ease=u=>u*u*(3-2*u);if(wt<.55)waveEnv=ease(wt/.55);else if(wt>waveDur-.65)waveEnv=ease((waveDur-wt)/.65);else waveEnv=1;waveOsc=Math.sin(Math.max(0,wt-.35)*11.5)*.30*waveEnv}root.position.y=.0008+Math.sin(t*2.1)*.0006;root.rotation.y=Math.sin(t*.65)*.022+curHeadYaw*.12;silhouetteMat.uniforms.uTime.value=t;drawBlueFireTex(t);let fl=.92+Math.sin(t*19)*.12,fr=.92+Math.sin(t*19+1.7)*.12;if(fireL){fireL.scale.set(1+Math.cos(t*17)*.07,fl,1+Math.cos(t*17)*.07)}if(fireR){fireR.scale.set(1+Math.sin(t*17)*.07,fr,1+Math.sin(t*17)*.07)}if(rigJoints.Chest_Joint){let j=rigJoints.Chest_Joint;j.node.rotation.x=j.rx+Math.sin(t*2.1)*.022}if(rigJoints.Stomach_Joint){let j=rigJoints.Stomach_Joint;j.node.rotation.x=j.rx+Math.sin(t*2.1-.4)*.015}if(leftShoulder){let baseArm=-.78+Math.sin(t*1.5)*.025,hiArm=.05+waveOsc*.22;rotateWorld(leftShoulder,worldZAxis,baseArm+(hiArm-baseArm)*waveEnv)}if(rightShoulder){rotateWorld(rightShoulder,worldZAxis,.78-Math.sin(t*1.5)*.025)}if(leftElbow){let baseElb=.68+Math.cos(t*1.3)*.018,hiElb=1.05+waveOsc;rotateWorld2(leftElbow,worldXAxis,-1.45*waveEnv,worldZAxis,baseElb+(hiElb-baseElb)*waveEnv)}if(rightElbow){rotateWorld(rightElbow,worldZAxis,-.68-Math.cos(t*1.3)*.018)}let ty=targetHeadYaw,tp=targetHeadPitch,tr=targetHeadRoll+waveEnv*.07;curHeadYaw+=(ty-curHeadYaw)*s,curHeadPitch+=(tp-curHeadPitch)*s,curHeadRoll+=(tr-curHeadRoll)*s;if(headGroupItem){
  let n=headGroupItem.node,Q=n.quaternion.constructor;
  n.quaternion.copy(headGroupItem.q);
  if(n.parent){
    n.parent.updateMatrixWorld(!0);
    let pq=new Q;n.parent.getWorldQuaternion(pq);pq.invert();
    let ly=worldYAxis.clone().applyQuaternion(pq).normalize();
    let lx=worldXAxis.clone().applyQuaternion(pq).normalize();
    let lz=worldZAxis.clone().applyQuaternion(pq).normalize();
    n.quaternion.premultiply(new Q().setFromAxisAngle(ly,curHeadYaw+Math.sin(t*.85)*.012));
    n.quaternion.premultiply(new Q().setFromAxisAngle(lx,curHeadPitch+Math.sin(t*1.4)*.008));
    n.quaternion.premultiply(new Q().setFromAxisAngle(lz,curHeadRoll));
  }
}drawVisorFace(nowMs,curHeadYaw*1.65,curHeadPitch*2.8)})()`;

if (engineCode.includes(oldHeadUpdate)) {
  engineCode = engineCode.replace(oldHeadUpdate, newIdleUpdate);
  console.log('Replaced Upper_Neck_Joint 3D head tracking + OLED visor animation loop');
}

fs.writeFileSync(enginePath, engineCode);
console.log('Written updated engine-BRf7lQZ-.js');
