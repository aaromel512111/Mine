/* ================= TYPING MESSAGE ================= */
const text = "You didn’t enter my life gently… you stayed.";
let i = 0;

function typing(){
    if(i < text.length){
        document.getElementById("message").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 45);
    }
}
typing();

function showLetter(){
    document.getElementById("letter").classList.add("show");
}


/* ================= LOCK SYSTEM ================= */
function unlock(){
    const input = document.getElementById("nameInput").value.trim().toLowerCase();

    if(input === "abiya"){
        const lock = document.getElementById("lockScreen");
        lock.style.opacity = "0";

        setTimeout(()=>{
            lock.style.display = "none";
        },800);
    }
    else{
        document.getElementById("error").innerText = "This heart doesn't recognize you.";
    }
}


/* ================= FLOATING HEARTS ================= */
setInterval(()=>{
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.animationDuration = (4 + Math.random()*4) + "s";

    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),8000);
},700);


/* ================= ROSE PETALS ================= */
setInterval(()=>{
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random()*100 + "vw";
    petal.style.animationDuration = (6 + Math.random()*5) + "s";

    document.body.appendChild(petal);
    setTimeout(()=>petal.remove(),11000);
},900);


/* ================= STAR SKY ================= */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let stars = [];
for(let i=0;i<140;i++){
    stars.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*1.2,
        d:Math.random()*0.5
    });
}

function drawStars(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="white";

    stars.forEach(s=>{
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fill();

        s.y += s.d;
        if(s.y > canvas.height) s.y = 0;
    });

    requestAnimationFrame(drawStars);
}
drawStars();
