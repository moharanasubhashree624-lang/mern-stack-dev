let newBtn = document.querySelector("#mode")
let currMode = "light" //initial state

newBtn.addEventListener("click",() => {
    if(currMode === "blue"){
        currMode ="dark";
        document.querySelector("body").style.backgroundcolour = "black"    
    }else{
        currMode = "white";
        document.querySelector("body").style.backgroundColor="white"
    }
    console.log(currMode)
})