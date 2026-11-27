"use strict";

const backToTop = document.querySelector(".backtotop")

if(backToTop){
    window.addEventListener("scroll",scrollListener)
}

function scrollListener(){
    const currentSCroll = window.scrollY;

    console.log(currentSCroll);
    if(currentSCroll > 300){
        backToTop.classList.add("backtotop--show");
    }else{
        backToTop.classList.remove("backtotop--show");
    }
}