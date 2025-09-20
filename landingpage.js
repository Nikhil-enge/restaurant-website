let OrderBtn = document.getElementById("orderBtn");
let BackBtn = document.getElementById("backBtn");
let Section1 = document.getElementById("section1");
let Section2 = document.getElementById("section2");
let Section3 = document.getElementById("section3");
let Section4 = document.getElementById("section4")
let Sec4BackBtn = document.getElementById("sec4-back-btn")
let Sec3BackBtn = document.getElementById("sec3-back-btn")
let ChineseFood = document.getElementById("chinese-food")
let IndianFood = document.getElementById("indian-food");
let quote = document.getElementById("quote");
OrderBtn.onclick= function(){
    Section2.style.display = "block";
    Section1.style.display = "none";
}
BackBtn.onclick=function(){
    Section2.style.display = 'none';
    Section1.style.display = 'block';
}
function onIndianFoodClick(){
    Section3.style.display = 'block';
    Section2.style.display = 'none'
    Section4.style.display = 'none'
    
}
function onChineseFoodClick(){
    Section3.style.display = 'none';
    Section2.style.display = 'none'
    Section4.style.display = 'block'
}
Sec3BackBtn.onclick = function(){
    Section3.style.display = 'none'
    Section2.style.display = 'block'
    Section4.style.display = 'none'
}
Sec4BackBtn.onclick = function(){
    Section4.style.display = 'none'
    Section2.style.display = 'block'
    Section3.style.display = 'none'
}