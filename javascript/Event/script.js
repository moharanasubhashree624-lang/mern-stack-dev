let demo=  document.querySelector("#btn")
demo.onclick=(e)=>{
    //console.log("click me 1 time")
    console.log(e)
}
let demo2=document.querySelector("#btn1")
demo2.ondblclick=()=>{
    console.log("btn was clicked 2 tines")
}
let test=document.querySelector("#para")
test.onmouseover=(NIT)=>{
    //console.log("i am inside the box")
    console.log(NIT.type)
    console.log(NIT.taraget)

}