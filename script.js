const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

camera.position.z = 10;

const renderer = new THREE.WebGLRenderer({
canvas:document.querySelector("#bg"),
antialias:true,
alpha:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

renderer.setPixelRatio(
window.devicePixelRatio
);

/* LIGHTING */

const ambientLight =
new THREE.AmbientLight(
0xffffff,
1.2
);

scene.add(ambientLight);

const pointLight =
new THREE.PointLight(
0x00ffff,
4
);

pointLight.position.set(
10,
10,
10
);

scene.add(pointLight);

const purpleLight =
new THREE.PointLight(
0xff00ff,
3
);

purpleLight.position.set(
-10,
-10,
10
);

scene.add(purpleLight);

/* MATERIAL */

const material =
new THREE.MeshPhysicalMaterial({

color:0x66ffff,

metalness:1,

roughness:0,

clearcoat:1,

transmission:0.9,

emissive:0x5500ff,

emissiveIntensity:1.5

});

/* OBJECTS */

const quantumCore =
new THREE.Mesh(
new THREE.OctahedronGeometry(3.5),
material.clone()
);

const neuralMatrix =
new THREE.Mesh(
new THREE.IcosahedronGeometry(3.5),
material.clone()
);

const innovationEngine =
new THREE.Mesh(
new THREE.TorusKnotGeometry(
2.2,
0.8,
220,
32
),
material.clone()
);

scene.add(quantumCore);

let currentObject = quantumCore;

/* ORBIT RING */

const ring =
new THREE.Mesh(

new THREE.TorusGeometry(
6,
0.05,
16,
200
),

new THREE.MeshBasicMaterial({
color:0xff00ff
})

);

ring.rotation.x =
Math.PI/2;

scene.add(ring);

/* STARS */

for(let i=0;i<1200;i++){

const star =
new THREE.Mesh(

new THREE.SphereGeometry(
0.05,
8,
8
),

new THREE.MeshBasicMaterial({
color:0xffffff
})

);

star.position.set(

(Math.random()-0.5)*200,
(Math.random()-0.5)*200,
(Math.random()-0.5)*200

);

scene.add(star);

}

/* ASTEROIDS */

const asteroids=[];

for(let i=0;i<40;i++){

const asteroid =
new THREE.Mesh(

new THREE.DodecahedronGeometry(
Math.random()*0.5+0.2
),

new THREE.MeshStandardMaterial({
color:0x444444
})

);

asteroid.position.set(

(Math.random()-0.5)*60,
(Math.random()-0.5)*60,
(Math.random()-0.5)*60

);

asteroids.push(asteroid);

scene.add(asteroid);

}

/* TRANSITIONS */

function switchObject(newObject){

if(currentObject===newObject)return;

let fadeOut=setInterval(()=>{

currentObject.material.opacity-=0.05;

currentObject.scale.multiplyScalar(0.97);

if(currentObject.material.opacity<=0){

clearInterval(fadeOut);

scene.remove(currentObject);

newObject.material.opacity=0;

newObject.scale.set(
0.2,
0.2,
0.2
);

scene.add(newObject);

currentObject=newObject;

let fadeIn=setInterval(()=>{

newObject.material.opacity+=0.05;

newObject.scale.lerp(
new THREE.Vector3(1,1,1),
0.15
);

if(newObject.material.opacity>=1){

clearInterval(fadeIn);

}

},20);

}

},20);

}

/* SCROLL */

window.addEventListener(
"scroll",
()=>{

const stage =
Math.floor(
window.scrollY /
window.innerHeight
);

if(stage===1){

switchObject(
quantumCore
);

}

if(stage===2){

switchObject(
neuralMatrix
);

}

if(stage===3){

switchObject(
innovationEngine
);

}

camera.position.z =
10 + stage*0.5;

}
);

/* MOUSE PARALLAX */

document.addEventListener(
"mousemove",
(event)=>{

const mouseX =
(event.clientX /
window.innerWidth) * 2 - 1;

const mouseY =
-(event.clientY /
window.innerHeight) * 2 + 1;

currentObject.rotation.y =
mouseX;

currentObject.rotation.x =
mouseY;

}
);

/* ANIMATION */

function animate(){

requestAnimationFrame(
animate
);

currentObject.rotation.y += 0.01;

currentObject.rotation.x += 0.003;

ring.rotation.z += 0.004;

camera.position.x =
Math.sin(
Date.now()*0.0003
)*0.8;

asteroids.forEach(asteroid=>{

asteroid.rotation.x += 0.002;
asteroid.rotation.y += 0.002;

});

renderer.render(
scene,
camera
);

}

animate();

/* RESIZE */

window.addEventListener(
"resize",
()=>{

camera.aspect =
window.innerWidth /
window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(
window.innerWidth,
window.innerHeight
);

});