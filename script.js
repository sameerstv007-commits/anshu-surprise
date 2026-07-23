const text = "Sameer`s Heart has something to say to the prettiest girl on the universe.. ❤️";

let i = 0;

const typing = document.getElementById("typing");

function typeWriter(){

    if(i < text.length){

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,80);

    }else{

        setTimeout(()=>{

            document
            .getElementById("intro")
            .classList
            .add("hideIntro");

        },1200);

    }

}

typeWriter();
const btn = document.getElementById("loveBtn");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];

function createFirework(x, y) {
    for (let i = 0; i < 120; i++) {
        particles.push({
            x: x,
            y: y,
            angle: Math.random() * Math.PI * 2,
            speed: Math.random() * 6 + 2,
            life: 100,
            color: `hsl(${Math.random() * 360},100%,60%)`
        });
    }
}

function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{
        p.x += Math.cos(p.angle)*p.speed;
        p.y += Math.sin(p.angle)*p.speed;
        p.life--;

        ctx.beginPath();
        ctx.arc(p.x,p.y,2.5,0,Math.PI*2);
        ctx.fillStyle=p.color;
        ctx.fill();

        if(p.life<=0){
            particles.splice(index,1);
        }
    });

    requestAnimationFrame(animate);
}

animate();

btn.onclick = ()=>{

    document.getElementById("title").innerHTML=
    "❤️ FOREVER ❤️<br><span>ANSHU</span>";

    for(let i=0;i<8;i++){

        setTimeout(()=>{

            createFirework(
                Math.random()*canvas.width,
                Math.random()*canvas.height/2
            );

        },i*350);

    }

    for(let i=0;i<100;i++){

        let h=document.createElement("div");

        h.className="heart";

        h.innerHTML="❤️";

        h.style.left=Math.random()*100+"vw";

        h.style.fontSize=(20+Math.random()*25)+"px";

        h.style.animationDuration=(4+Math.random()*3)+"s";

        document.body.appendChild(h);

        setTimeout(()=>h.remove(),7000);

    }

}

// ================================
// Forever Button Animation
// ================================

const foreverBtn = document.getElementById("foreverBtn");

foreverBtn.addEventListener("click", () => {

    document.getElementById("title").innerHTML =
    "❤️ I LOVE YOU ❤️<br><span>ANSHU</span>";

    document.getElementById("message").innerHTML =
    "Forever isn't long enough...<br><br>" +
    "when it's with you.<br><br>" +
    "❤️ Please Be Mine Forever ❤️";

setTimeout(() => {

    document.querySelector(".container").style.display = "none";

    document.getElementById("storyScreen").classList.add("show");

}, 3500);
    // Extra Fireworks
    for(let i=0;i<25;i++){

        setTimeout(()=>{

            createFirework(
                Math.random()*canvas.width,
                Math.random()*canvas.height*0.6
            );

        },i*180);

    }

    // Heart Rain
    for(let i=0;i<200;i++){

        let heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=(20+Math.random()*35)+"px";

        heart.style.animationDuration=(3+Math.random()*3)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },7000);

    }

});

const storyScreen = document.getElementById("storyScreen");

const storyLines = [

    "Before you... ❤️",

    "Life was just another journey.",

    "Then one day...",

    "You walked into my life.",

    "And suddenly...",

    "Everything became beautiful. ✨",

    "Every smile had a reason.",

    "That reason was YOU ❤️"

];

let line = 0;

storyScreen.addEventListener("click", () => {

    storyScreen.innerHTML = `
        <div class="storyBox">
            <div class="storyHeart">❤️</div>
            <h2 id="storyText"></h2>
        </div>
<br><br>

<button onclick="location.reload()">
💖 Replay
</button>
    `;

    showStory();

}, { once:true });

function showStory(){

    const text = document.getElementById("storyText");

    text.style.opacity = 0;

    setTimeout(()=>{

        text.innerHTML = storyLines[line];

        text.style.opacity = 1;

    },300);

    line++;

    if(line < storyLines.length){

        setTimeout(showStory,2500);

    }else{

        setTimeout(showProposal,3000);

    }

}

function showProposal(){

storyScreen.innerHTML=`

<div class="storyBox">

<div class="storyHeart">💍</div>

<h1>One Question...</h1>

<p style="margin-top:25px;font-size:28px;">

Will You

<br><br>

Be Mine

<br><br>

Forever?

</p>

<button id="yesBtn">

YES ❤️

</button>

<button id="noBtn">

NO 😜

</button>

</div>

`;

}

// ==========================
// YES / NO BUTTON EFFECT
// ==========================

document.addEventListener("click", function(e){

    if(e.target.id==="yesBtn"){

	document.body.classList.add("loveMode");

	createRosePetals();

        createFirework(window.innerWidth/2,window.innerHeight/2);

        for(let i=0;i<25;i++){

            setTimeout(()=>{

                createFirework(

                    Math.random()*window.innerWidth,

                    Math.random()*window.innerHeight*0.7

                );

            },i*180);

        }

        for(let i=0;i<250;i++){

            let heart=document.createElement("div");

            heart.className="heart";

            heart.innerHTML="❤️";

            heart.style.left=Math.random()*100+"vw";

            heart.style.fontSize=(20+Math.random()*35)+"px";

            heart.style.animationDuration=(3+Math.random()*3)+"s";

            document.body.appendChild(heart);

            setTimeout(()=>heart.remove(),7000);

        }

        storyScreen.innerHTML=`

        <div class="storyBox">

        <div class="storyHeart">❤️</div>

        <h1>SHE SAID YES ❤️</h1>

        <p>

        You made me

        <br><br>

        The Happiest Person Alive.

        <br><br>

        I Love You Forever ❤️

        </p>

        </div>

        `;

    }

    if(e.target.id==="noBtn"){

        const btn=e.target;

        btn.style.position="fixed";

        btn.style.left=Math.random()*(window.innerWidth-120)+"px";

        btn.style.top=Math.random()*(window.innerHeight-60)+"px";

    }

});

// ==========================
// MUSIC + VIBRATION
// ==========================

const music = document.getElementById("bgMusic");

document.addEventListener("click", function () {

    if (music.paused) {
        music.play().catch(() => {});
    }

}, { once: true });

function vibratePhone(time = 200) {

    if (navigator.vibrate) {

        navigator.vibrate(time);

    }

}

function createRosePetals(){

for(let i=0;i<40;i++){

setTimeout(()=>{

let rose=document.createElement("div");

rose.className="rose";

rose.innerHTML="🌹";

rose.style.left=Math.random()*100+"vw";

rose.style.animationDuration=(4+Math.random()*3)+"s";

rose.style.fontSize=(22+Math.random()*18)+"px";

document.body.appendChild(rose);

setTimeout(()=>{

rose.remove();

},7000);

},i*120);

}

}
function shootingStar(){

const star=document.createElement("div");

star.className="shooting-star";

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top=Math.random()*250+"px";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},1500);

}

setInterval(shootingStar,3500);

function floatingLove(){

const msg=document.createElement("div");

msg.innerHTML="❤️ I Love You ❤️";

msg.style.position="fixed";

msg.style.left=Math.random()*80+10+"vw";

msg.style.bottom="-50px";

msg.style.fontSize="24px";

msg.style.fontWeight="bold";

msg.style.color="white";

msg.style.textShadow="0 0 15px hotpink";

msg.style.zIndex="9999";

msg.style.transition="6s linear";

document.body.appendChild(msg);

setTimeout(()=>{

msg.style.bottom="110vh";

msg.style.opacity="0";

},100);

setTimeout(()=>{

msg.remove();

},6000);

}