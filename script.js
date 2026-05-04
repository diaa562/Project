let h1 = document.getElementById("h1")
let btn1 = document.getElementById("btn")
let btn2 = document.getElementById("reset")

btn1.addEventListener("click" , function(){
let r = h1.innerHTML++;
if(r==33){
    h1.style.color = "green"
    
    localStorage.setItem("color","green")
    
}

if(r==66){
    h1.style.color = "orange"
    
    localStorage.setItem("color","orange")
    
}
if(r==100){
    h1.style.color = "blue"
    
    localStorage.setItem("color","blue")
    
}
if(r<=32){
    h1.style.color = "black"
    
    localStorage.setItem("color","black")
    
}
localStorage.setItem("s",h1.innerHTML)

})

btn2.addEventListener("click" , function(){
    let r = h1.innerHTML = 0;
    
    h1.style.color = "black";
    localStorage.clear()
    
    
    
})
h1.innerHTML = ''
h1.append(localStorage.getItem("s")||'')
h1.style.color = localStorage.getItem("color"||'')

