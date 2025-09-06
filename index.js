var a1= Math.floor(Math.random()*6 + 1);
var imgSel= "dice" + a1 + ".png";
var imgSo= "images/" +imgSel;

var img1= document.querySelectorAll("img")[0];
img1.setAttribute("src", imgSo);


var a2= Math.floor(Math.random()*6 + 1);
var imgSel= "dice" + a2 + ".png";
var imgSo= "images/" +imgSel;

var img2= document.querySelectorAll("img")[1];
img2.setAttribute("src", imgSo);

if(a1 > a2){
    document.querySelector("h1").innerHTML= "Player 1 WIN 🏆";
}else if(a2 > a1){
    document.querySelector("h1").innerHTML= "Player 2 WIN 🏆";
}
else
    {
    document.querySelector("h1").innerHTML= "Draw 🎀";
}