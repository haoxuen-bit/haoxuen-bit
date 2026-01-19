const pages = document.querySelectorAll(".page");
let current = 0;

// TYPEWRITER
function typeText(el, text, speed=80){
  el.textContent = "";
  let i=0;
  return new Promise(resolve=>{
    const interval = setInterval(()=>{
      el.textContent += text[i];
      i++;
      if(i>=text.length){ clearInterval(interval); resolve(); }
    }, speed);
  });
}

async function typePage(page){
  const elements = page.querySelectorAll(".typewriter");
  for(const el of elements){
    await typeText(el, el.getAttribute("data-text"), 100);
  }
}

function showPage(nextIndex){
  if(nextIndex >= pages.length) return;
  pages[current].classList.remove("active");
  current = nextIndex;
  pages[current].classList.add("active");
  typePage(pages[current]);
}

// NEXT BUTTONS
document.querySelectorAll(".next").forEach(btn=>{
  btn.addEventListener("click", ()=>showPage(current+1));
});

// PAGE 5 YES BUTTON
document.querySelector("#page5 .yes").addEventListener("click", ()=>showPage(current+1));

// PAGE 6 NEXT BUTTON → PAGE 7
document.getElementById("letterNext").addEventListener("click", ()=>showPage(current+1));

// NO BUTTON MOVES
const noBtn = document.querySelector(".no");
noBtn.addEventListener("mouseenter", ()=>{
  const rect = noBtn.parentElement.getBoundingClientRect();
  const x = Math.random() * (rect.width - noBtn.offsetWidth);
  const y = Math.random() * (rect.height - noBtn.offsetHeight);
  noBtn.style.position="absolute";
  noBtn.style.left = x+"px";
  noBtn.style.top = y+"px";
});

// PAGE 7 HEARTS
document.getElementById("finalBtn").addEventListener("click", ()=>{
  const container = document.getElementById("finalHearts");
  for(let i=0;i<50;i++){
    const heart = document.createElement("div");
    heart.style.left = Math.random()*100+"vw";
    heart.style.animationDuration = 2 + Math.random()*3 +"s";
    container.appendChild(heart);
  }
  document.getElementById("finalBtn").style.display="none";
});

// FLOATING HEARTS
const heartsContainer = document.getElementById("hearts");
for (let i=0;i<20;i++){
  const heart = document.createElement("div");
  heart.style.left = Math.random()*100+"vw";
  heart.style.animationDuration = 4 + Math.random()*4 +"s";
  heartsContainer.appendChild(heart);
}

// FLOATING SPARKLES
const sparklesContainer = document.getElementById("sparkles");
for(let i=0;i<40;i++){
  const s = document.createElement("div");
  s.style.left = Math.random()*100+"vw";
  s.style.animationDuration = 2 + Math.random()*3 +"s";
  sparklesContainer.appendChild(s);
}

// FLOATING BALLOONS
const balloonsContainer = document.getElementById("balloons");
const colors = ["#ff5f5f","#ff9a5f","#ffdf5f","#5fff5f","#5fffff","#5f5fff","#ff5fff"];
for(let i=0;i<15;i++){
  const balloon = document.createElement("div");
  const color = colors[Math.floor(Math.random()*colors.length)];
  balloon.style.background = `radial-gradient(circle at 50% 30%, ${color}, #fff)`;
  balloon.style.left = Math.random()*100+"vw";
  balloon.style.animationDuration = (3 + Math.random()*4) + "s";
  balloonsContainer.appendChild(balloon);
}

// START PAGE 1 TYPING
typePage(pages[0]);

// BACKGROUND MUSIC
const bgMusic = document.getElementById("bg-music");
bgMusic.volume = 0.2;
bgMusic.play();
