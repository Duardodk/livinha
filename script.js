// ==========================
// ELEMENTOS
// ==========================

const heart = document.getElementById("heart");
const count = document.getElementById("count");
const phrase = document.getElementById("phrase");
const particles = document.getElementById("particles");

const loading = document.getElementById("loading");
const loadingText = document.getElementById("loadingText");

const intro = document.getElementById("intro");

let clicks = 0;

// ==========================
// FRASES
// ==========================

const frases = [

"Você é meu lugar favorito. ❤️",

"Ainda bem que encontrei você.",

"Cada clique é um 'eu te amo'.",

"Você mudou completamente minha vida.",

"Você vale infinitos cliques.",

"Eu escolheria você em todas as vidas.",

"Meu coração sorri quando pensa em você.",

"Você é o melhor capítulo da minha história.",

"Nosso amor merece um contador infinito.",

"Você faz meus dias mais bonitos.",

"Se eu pudesse escolher novamente... escolheria você.",

"Você é meu sonho favorito.",

"Cada segundo com você vale uma vida inteira.",

"Você faz tudo ter sentido.",

"Meu mundo ficou mais bonito desde você."

];

// ==========================
// TYPEWRITER
// ==========================

function escrever(texto){

loadingText.innerHTML="";

let i=0;

const intervalo=setInterval(()=>{

loadingText.innerHTML+=texto.charAt(i);

i++;

if(i>=texto.length){

clearInterval(intervalo);

}

},65);

}

// ==========================
// INTRO
// ==========================

window.onload=()=>{

escrever("Tudo isso existe por causa de você.");

setTimeout(()=>{

loading.classList.add("hide");

},3000);

setTimeout(()=>{

intro.classList.add("show");

},3600);

setTimeout(()=>{

intro.classList.remove("show");

},7000);

}

// ==========================
// CONTADOR
// ==========================

function atualizar(){

count.textContent=clicks.toLocaleString("pt-BR");

}

// ==========================
// FRASE
// ==========================

function mostrarFrase(){

const texto=

frases[Math.floor(Math.random()*frases.length)];

phrase.innerHTML=texto;

phrase.classList.remove("show");

void phrase.offsetWidth;

phrase.classList.add("show");

}

// ==========================
// EXPLOSÃO
// ==========================

function explosao(){

for(let i=0;i<18;i++){

const p=document.createElement("div");

p.className="particle";

p.innerHTML=Math.random()>.5?"❤️":"✨";

const ang=Math.random()*360;

const dist=120+Math.random()*120;

const x=Math.cos(ang*Math.PI/180)*dist+"px";

const y=Math.sin(ang*Math.PI/180)*dist+"px";

p.style.setProperty("--x",x);

p.style.setProperty("--y",y);

p.style.left="50%";

p.style.top="50%";

particles.appendChild(p);

setTimeout(()=>{

p.remove();

},1000);

}

}

// ======================================
// CLIQUE NO CORAÇÃO
// ======================================

heart.addEventListener("click", () => {

    clicks++;

    atualizar();

    mostrarFrase();

    explosao();

    // animação do coração
    heart.animate([
        {
            transform: "scale(1)"
        },
        {
            transform: "scale(1.25)"
        },
        {
            transform: "scale(.92)"
        },
        {
            transform: "scale(1)"
        }
    ],{

        duration:450,

        easing:"ease"

    });

    desbloqueios();

});

// ======================================
// DESBLOQUEIOS
// ======================================

function desbloqueios(){

    switch(clicks){

        case 100:

            mensagemEspecial(
            "❤️ Você desbloqueou um abraço infinito."
            );

        break;

        case 500:

            mensagemEspecial(
            "🌹 Nosso amor continua crescendo."
            );

        break;

        case 1000:

            mensagemEspecial(
            "💍 Esse contador nunca vai alcançar o quanto eu te amo."
            );

        break;

        case 5000:

            mensagemEspecial(
            "✨ Nosso amor é infinito."
            );

        break;

    }

}

// ======================================
// POPUP
// ======================================

function mensagemEspecial(texto){

    const caixa=document.createElement("div");

    caixa.className="popupLove";

    caixa.innerHTML=texto;

    document.body.appendChild(caixa);

    setTimeout(()=>{

        caixa.classList.add("show");

    },50);

    setTimeout(()=>{

        caixa.classList.remove("show");

        setTimeout(()=>{

            caixa.remove();

        },600);

    },4500);

}

// ======================================
// CORAÇÕES FLUTUANDO
// ======================================

setInterval(()=>{

    const heartFloat=document.createElement("div");

    heartFloat.className="floatingHeart";

    heartFloat.innerHTML="❤";

    heartFloat.style.left=Math.random()*100+"vw";

    heartFloat.style.fontSize=

    (18+Math.random()*25)+"px";

    heartFloat.style.animationDuration=

    (6+Math.random()*6)+"s";

    document.body.appendChild(heartFloat);

    setTimeout(()=>{

        heartFloat.remove();

    },12000);

},700);

// ======================================
// CONTADOR ANIMADO
// ======================================

function atualizar(){

    count.animate([

        {

            transform:"scale(.9)",

            opacity:.7

        },

        {

            transform:"scale(1.15)",

            opacity:1

        },

        {

            transform:"scale(1)"

        }

    ],{

        duration:250

    });

    count.innerHTML=clicks.toLocaleString("pt-BR");

}

// ======================================
// PRIMEIRA FRASE
// ======================================

mostrarFrase();

// ======================================
// FINAL
// ======================================

console.log("❤️ Feito especialmente para Lívia ❤️");

// =============================
// SALVAR CONTADOR
// =============================

const salvo = localStorage.getItem("amor");

if(salvo){

clicks = parseInt(salvo);

atualizar();

}

heart.addEventListener("click",()=>{

localStorage.setItem("amor",clicks);

});

// =============================
// SURPRESA 2026
// =============================

function chuva(){

for(let i=0;i<150;i++){

const c=document.createElement("div");

c.className="floatingHeart";

c.innerHTML="❤️";

c.style.left=Math.random()*100+"vw";

c.style.fontSize=(20+Math.random()*35)+"px";

c.style.animationDuration=(3+Math.random()*4)+"s";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},7000);

}

}

heart.addEventListener("click",()=>{

if(clicks===2026){

mensagemEspecial(

"❤️ Desde o primeiro clique até agora... eu escolheria você infinitas vezes. ❤️"

);

chuva();

}

});

// =============================
// TÍTULO DA ABA
// =============================

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

document.title="Volta aqui ❤️";

}else{

document.title="Para Lívia ❤️";

}

});