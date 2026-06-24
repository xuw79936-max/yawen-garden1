const text =
"你好呀，我是雅雯 🌸";

let i = 0;

function typeWriter(){

    if(i < text.length){

        document
        .getElementById("typing")
        .innerHTML += text.charAt(i);

        i++;

        setTimeout(
            typeWriter,
            120
        );

    }

}

typeWriter();
// ====================
// Loading动画
// ====================

window.onload = () => {

    setTimeout(() => {

        const loader =
        document.getElementById("loader");

        if(loader){

            loader.style.display = "none";

        }

    },1500);

};

// ====================
// 樱花飘落
// ====================

function createPetal(){

    const petal =
    document.createElement("div");

    petal.innerHTML = "🌸";

    petal.style.position = "fixed";

    petal.style.left =
    Math.random()*100 + "vw";

    petal.style.top = "-50px";

    petal.style.fontSize =
    Math.random()*15 + 15 + "px";

    petal.style.pointerEvents = "none";

    petal.style.zIndex = "999";

    petal.style.animation =
    `fall ${Math.random()*5+5}s linear`;

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },10000);

}

setInterval(createPetal,500);


// ====================
// 鼠标星光拖尾
// ====================

document.addEventListener(
"mousemove",
(e)=>{

    const star =
    document.createElement("div");

    star.innerHTML = "✨";

    star.style.position = "fixed";

    star.style.left =
    e.clientX + "px";

    star.style.top =
    e.clientY + "px";

    star.style.pointerEvents =
    "none";

    star.style.zIndex = "9999";

    star.style.fontSize = "12px";

    document.body.appendChild(star);

    star.animate(

        [

            {
                opacity:1,
                transform:"translateY(0)"
            },

            {
                opacity:0,
                transform:"translateY(-20px)"
            }

        ],

        {
            duration:800
        }

    );

    setTimeout(()=>{

        star.remove();

    },800);

});

// ====================
// 网易云播放器
// ====================

const audio =
document.getElementById("audio");

const playBtn =
document.getElementById("playBtn");

const disc =
document.getElementById("disc");

const progress =
document.getElementById("progress");

const currentTime =
document.getElementById("currentTime");

const duration =
document.getElementById("duration");

function formatTime(time){

    const min =
    Math.floor(time / 60);

    const sec =
    Math.floor(time % 60);

    return `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

}

audio.addEventListener(
"loadedmetadata",
()=>{

    duration.textContent =
    formatTime(audio.duration);

    progress.max =
    Math.floor(audio.duration);

});

playBtn.addEventListener(
"click",
()=>{

    if(audio.paused){

        audio.play();

        playBtn.innerHTML="⏸";

        disc.style.animationPlayState =
        "running";

    }else{

        audio.pause();

        playBtn.innerHTML="▶";

        disc.style.animationPlayState =
        "paused";

    }

});

audio.addEventListener(
"timeupdate",
()=>{

    progress.value =
    audio.currentTime;

    currentTime.textContent =
    formatTime(audio.currentTime);

});

progress.addEventListener(
"input",
()=>{

    audio.currentTime =
    progress.value;

});
const reveals =
document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

reveals.forEach(item=>{

const top =
item.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

item.classList.add("active");

}

});

});
const greeting =
document.getElementById("greeting");

if(greeting){

const hour =
new Date().getHours();

if(hour < 12){

greeting.innerHTML =
"☀️ 早上好";

}else if(hour < 18){

greeting.innerHTML =
"🌷 下午好";

}else{

greeting.innerHTML =
"🌙 晚上好";

}

}