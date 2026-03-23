

let typeMainTextEl = document.getElementById("typeMainText");
let overlayMainEl = document.getElementById("overlayMain");

typeMainTextEl.addEventListener("input", function(){
    let mainText = typeMainTextEl.value.toUpperCase();
    let mainTextLen = typeMainTextEl.value.length;
    if(mainTextLen !== 13){
        overlayMainEl.textContent = mainText;
    }
    
})

let typeSubTextEl = document.getElementById("typeSubText");
let overlaySubEl = document.getElementById("overlaySub");

typeSubTextEl.addEventListener("input", function(){
    let subText = typeSubTextEl.value.toUpperCase();
    if(subText.length !== 13){
       overlaySubEl.textContent = subText; 
    }
    
    
})


let sanserifBtnEl = document.getElementById("sanserifBtn");
let monospaceBtnEl = document.getElementById("monospaceBtn");
let cursiveBtnEl = document.getElementById("cursiveBtn");

let onButton1 = false;

sanserifBtnEl.onclick = function(){
    sanserifBtnEl.style.backgroundColor = "black";
    sanserifBtnEl.style.color = "white";
    cursiveBtnEl.style.backgroundColor = "transparent";
    cursiveBtnEl.style.color = "black";
    monospaceBtnEl.style.backgroundColor = "transparent";
    monospaceBtnEl.style.color = "black";

    overlayMainEl.style.fontFamily = "sans-serif";
    overlaySubEl.style.fontFamily = "sans-serif";
        
}

monospaceBtnEl.onclick = function(){
    monospaceBtnEl.style.backgroundColor = "black";
    monospaceBtnEl.style.color = "white";
    sanserifBtnEl.style.backgroundColor = "transparent";
    sanserifBtnEl.style.color = "black";
    cursiveBtnEl.style.backgroundColor = "transparent";
    cursiveBtnEl.style.color = "black";

    overlayMainEl.style.fontFamily = "monospace";
    overlaySubEl.style.fontFamily = "monospace";

}

cursiveBtnEl.onclick = function(){
    cursiveBtnEl.style.backgroundColor = "black";
    cursiveBtnEl.style.color = "white";
    sanserifBtnEl.style.backgroundColor = "transparent";
    sanserifBtnEl.style.color = "black";
    monospaceBtnEl.style.backgroundColor = "transparent";
    monospaceBtnEl.style.color = "black";

    overlayMainEl.style.fontFamily = "cursive";
    overlaySubEl.style.fontFamily = "cursive";

}


