// ==========================
// Slideshow
// ==========================

const slide=document.getElementById("slide");

let index=0;

const images=[];

for(let i=1;i<=25;i++){

images.push(`photos/${i}.jpg`);

}

setInterval(()=>{

slide.style.opacity=0;

setTimeout(()=>{

index=(index+1)%images.length;

slide.src=images[index];

slide.style.opacity=1;

},800);

},3500);

// ==========================
// Music
// ==========================

const music=document.getElementById("music");
const btn=document.getElementById("musicBtn");

btn.onclick=()=>{

if(music.paused){

music.play();
btn.innerHTML="⏸ Pause Music";

}else{

music.pause();
btn.innerHTML="▶ Play Music";

}

};

// ==========================
// Confetti
// ==========================

const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

const confetti=[];

for(let i=0;i<250;i++){

confetti.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height-canvas.height,
r:Math.random()*6+3,
d:Math.random()*250,
color:`hsl(${Math.random()*360},100%,50%)`,
tilt:Math.random()*10-10

});

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

confetti.forEach(c=>{

ctx.beginPath();
ctx.fillStyle=c.color;
ctx.fillRect(c.x,c.y,c.r,c.r);
ctx.fill();

});

update();

requestAnimationFrame(draw);

}

function update(){

confetti.forEach(c=>{

c.y+=2+Math.random()*3;
c.x+=Math.sin(c.d);

if(c.y>canvas.height){

c.y=-20;
c.x=Math.random()*canvas.width;

}

});

}

draw();

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

});