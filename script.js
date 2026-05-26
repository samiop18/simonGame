let gameSeq = [];
let userSeq = [];
let btns = ["b1","b2","b3","b4"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
document.addEventListener("keypress",function(event){
    if(event.code == "Space"){
        if(started == false){
            console.log("game started");
            started = true;
            h2.innerText = "Game Started !"; 
            levelUp();
        }
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },500);
};
function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.getElementById(randColor);
    gameSeq.push(randColor);
    console.log(`Game sequence : ${gameSeq}`);
    gameFlash(randBtn);
};
function btnPress(){
    let btn = this;
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll(".button");
for(let btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h2.innerHTML = `Game Over ! Your score was <b>${level}</b>.<br>Press "space-bar" to restart.</br>`;
        document.querySelector("body").style.background = "radial-gradient(#cb7979,#dc3030,#a51a07)";
        setTimeout(function(){
            document.querySelector("body").style.background = "";
        },1000);
        reset();
    }
}
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
 