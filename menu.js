let cont=document.querySelector(".container")
let cross=document.querySelector("#image")
let box=document.querySelector(".menu_box")

let dot=document.querySelector("#image2")
box.style.display=`none`
let is_open=false;
cross.addEventListener(("click"),()=>{
    if(is_open){
        is_open=false
        // console.log("Now cross")
        box.style.display=`none`
        cross.style.top="30px"
        cross.style.left="20px"
    }
})
dot.addEventListener(("click"),()=>{
    if(is_open==false){//close
        // console.log("Now dot")
        box.style.display=`block`
        is_open=true//open
    }
    
})
cont.addEventListener(("dblclick"),()=>{
    console.log("outside")
    if(is_open){
        // console.log("inside")
        box.style.display=`none`
        is_open=false
    }
})
box.addEventListener("dblclick", function(event) {
    event.stopPropagation();
});