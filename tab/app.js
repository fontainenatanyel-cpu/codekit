"use strict";


const tabLinks = document.querySelectorAll(".tab__el a");
// parcourir les élèments de la modelist pour ajouter les lsitener
if(tabLinks.length > 0){
    for(let tabLink of tabLinks){
    tabLink.addEventListener("click",tabTrigger);
    }
}

function tabTrigger(event){
    event.preventDefault();

    const parentTab = event.currentTarget.closest(".tab");
    const activeLink = document.querySelector(".tab__el--active");
    activeLink.classList.remove("tab__el--active");

    event.currentTarget.parentElement.classList.add("tab__el--active");

    // Tab content
    const activeTab = parentTab.querySelector(".tab__content--active");
    activeTab.classList.remove("tab__content--active");

    const tabID = event.currentTarget.getAttribute("href");
    const tabSelect = parentTab.querySelector(tabID);
    tabSelect.classList.add("tab__content--active");
}

