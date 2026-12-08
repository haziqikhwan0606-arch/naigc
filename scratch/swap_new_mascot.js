const fs = require('fs');
const cp = require('child_process');

// Restore clean engine-BRf7lQZ-.js from HEAD first so script is idempotent
cp.execSync('git checkout HEAD -- build/assets/engine-BRf7lQZ-.js build/assets/model-DrggQNlr.js');

// 1. Update model-DrggQNlr.js to fetch NAIGC_MASCOT_RIG_TEXTURED_COMPLETE-CONVERT.glb
const modelPath = 'build/assets/model-DrggQNlr.js';
let modelCode = fs.readFileSync(modelPath, 'utf8');
modelCode = modelCode.replace(
  '../../memory-quest/landing-v4/android.glb',
  '../../NAIGC_MASCOT_RIG_TEXTURED_COMPLETE-CONVERT.glb'
);
fs.writeFileSync(modelPath, modelCode);
console.log('Updated model-DrggQNlr.js');

// 2. Update engine-BRf7lQZ-.js
const enginePath = 'build/assets/engine-BRf7lQZ-.js';
let engineCode = fs.readFileSync(enginePath, 'utf8');

// Adjust podium camera distance so full mascot stands cleanly on the Quantum Emitter pad between the 8 pillars
engineCode = engineCode.replace(/podium:\{yaw:2,dist:1\.60,/g, 'podium:{yaw:2,dist:1.88,');
engineCode = engineCode.replace(/lift:\.01,look:0,shift:0/g, 'lift:0.01,look:0.01,shift:0');

const startMarker = 'let root=new Te;root.name="Full_Cyborg_Armature";';
const endMarker = 'h?.(.9);let P=be(C,root);';
const sIdx = engineCode.indexOf(startMarker);
const eIdx = engineCode.indexOf(endMarker);

if (sIdx === -1 || eIdx === -1) {
  throw new Error(`Could not find armature block markers: sIdx=${sIdx}, eIdx=${eIdx}`);
}

const newArmatureBlock = `let root=new Te;root.name="NAIGC_Mascot_Root";let body=we.scene;body.rotation.y=0;body.position.set(0,0,0);let rigJoints={},leftShoulder=null,rightShoulder=null,leftElbow=null,rightElbow=null;body.traverse(e=>{if(e.isMesh){e.castShadow=!0,e.receiveShadow=!0}if(e.name&&/Joint/i.test(e.name)){let hasChildElbow=e.children?.some(c=>/Elbow_Joint/i.test(c.name));if(e.name==="Left_Elbow_Joint"){if(hasChildElbow){leftShoulder={node:e,q:e.quaternion.clone()}}else{leftElbow={node:e,q:e.quaternion.clone()}}}else if(e.name==="Right_Elbow_Joint"){if(hasChildElbow){rightShoulder={node:e,q:e.quaternion.clone()}}else{rightElbow={node:e,q:e.quaternion.clone()}}}else if(!rigJoints[e.name]){rigJoints[e.name]={node:e,rx:e.rotation.x,ry:e.rotation.y,rz:e.rotation.z}}}});root.add(body);let worldZAxis=new x(0,0,1),worldXAxis=new x(1,0,0),helmet=rigJoints.Head_Joint?rigJoints.Head_Joint.node:null,targetHeadYaw=0,targetHeadPitch=0,targetHeadRoll=0,curHeadYaw=0,curHeadPitch=0,curHeadRoll=0;if(typeof window<"u"){window.addEventListener("pointermove",e=>{let nx=(e.clientX/(window.innerWidth||1))*2-1,ny=(e.clientY/(window.innerHeight||1))*2-1;targetHeadYaw=Math.max(-0.4,Math.min(0.4,nx*0.35)),targetHeadPitch=Math.max(-0.25,Math.min(0.25,ny*0.22)),targetHeadRoll=-nx*0.04},{passive:!0})}`;

engineCode = engineCode.substring(0, sIdx) + newArmatureBlock + engineCode.substring(eIdx);
console.log('Replaced armature block in engine-BRf7lQZ-.js');

// Guard Screen_glass
const oldScreenGlass = 'let I=fe(C,`Screen_glass`);if(!I)throw Error(`Arcade model is missing Screen_glass.`);';
const newScreenGlass = 'let I=fe(C,`Screen_glass`);if(!I){I=new y(new re(.36,.2025),new ae({transparent:!0,opacity:0,depthWrite:!1}));I.name=`Screen_glass`;I.visible=!1;I.position.set(P.center.x,P.center.y,P.center.z+P.size.z*.25);C.add(I);}';
engineCode = engineCode.replace(oldScreenGlass, newScreenGlass);

// Replace idle animation loop: lower arms from T-pose via world-axis rotation + breathing + head tracking
const oldHeadUpdate = 'helmet&&(()=>{let e=Boolean(q>.25),t=e?targetHeadYaw:0,a=e?targetHeadPitch:0,o=e?targetHeadRoll:0,s=Math.min(1,Math.max(.01,(i||.016)*7.5));curHeadYaw+=(t-curHeadYaw)*s,curHeadPitch+=(a-curHeadPitch)*s,curHeadRoll+=(o-curHeadRoll)*s,helmet.rotation.y=curHeadYaw,helmet.rotation.x=curHeadPitch,helmet.rotation.z=curHeadRoll})()';
const newIdleUpdate = `(()=>{let t=(r||performance.now())*.001,s=Math.min(1,Math.max(.01,(i||.016)*6.5));root.position.y=-.0015+Math.sin(t*1.8)*.0004;root.rotation.y=Math.sin(t*.7)*.04;if(rigJoints.Chest_Joint){let j=rigJoints.Chest_Joint;j.node.rotation.x=j.rx+Math.sin(t*1.8)*.025}if(rigJoints.Stomach_Joint){let j=rigJoints.Stomach_Joint;j.node.rotation.x=j.rx+Math.sin(t*1.8-.5)*.015}if(leftShoulder){leftShoulder.node.quaternion.copy(leftShoulder.q);leftShoulder.node.rotateOnWorldAxis(worldZAxis,1.08+Math.sin(t*1.3)*.035)}if(rightShoulder){rightShoulder.node.quaternion.copy(rightShoulder.q);rightShoulder.node.rotateOnWorldAxis(worldZAxis,-1.08-Math.sin(t*1.3)*.035)}if(leftElbow){leftElbow.node.quaternion.copy(leftElbow.q);leftElbow.node.rotateOnWorldAxis(worldXAxis,-.22+Math.cos(t*1.2)*.03)}if(rightElbow){rightElbow.node.quaternion.copy(rightElbow.q);rightElbow.node.rotateOnWorldAxis(worldXAxis,-.22+Math.cos(t*1.2)*.03)}if(rigJoints.Head_Joint){let j=rigJoints.Head_Joint,e=Boolean(q>.25),ty=e?targetHeadYaw:0,tp=e?targetHeadPitch:0,tr=e?targetHeadRoll:0;curHeadYaw+=(ty-curHeadYaw)*s,curHeadPitch+=(tp-curHeadPitch)*s,curHeadRoll+=(tr-curHeadRoll)*s,j.node.rotation.y=j.ry+curHeadYaw+Math.sin(t*.85)*.028,j.node.rotation.x=j.rx+curHeadPitch+Math.sin(t*1.35)*.018,j.node.rotation.z=j.rz+curHeadRoll}})()`;

if (engineCode.includes(oldHeadUpdate)) {
  engineCode = engineCode.replace(oldHeadUpdate, newIdleUpdate);
  console.log('Replaced idle + head tracking loop');
}

fs.writeFileSync(enginePath, engineCode);
console.log('Written updated engine-BRf7lQZ-.js');
