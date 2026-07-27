//basketball scoreboard

let score1=document.getElementById("score-a")
let score2=document.getElementById("score-b")
let s1=0
let s2=0
score1.innerText = s1
score2.innerText = s2
function add1() {
    s1+=1
    score1.innerText=s1
}
function add2() {
    s1+=2
    score1.innerText=s1
}
function add3() {
    s1+=3
    score1.innerText=s1
}
function add11() {
    s2+=1
    score2.innerText=s2
}
function add22() {
    s2+=2
    score2.innerText=s2
}
function add33() {
    s2+=3
    score2.innerText=s2
}

function reset() {
    s1=0
    s2=0
    score1.textContent=s1
    score2.textContent=s2

}

