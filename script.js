let input = document.querySelector("input")
let button = document.querySelector("button")
let ul = document.querySelector("ul")




let index = 0;
button.addEventListener("click",function (){
    index++
    if(!input.value){
        return alert("value required")
    }else{
        let li =   document.createElement("li")

        li.innerHTML = `${input.value} <button class=${index}>delete</button>`;
        ul.appendChild(li)
        input.value = ''

        let btn = document.querySelectorAll("li button")

        btn.forEach((item)=>{
            item.addEventListener("click", function(){
                item.parentElement.remove()



            })
        })
        

        
    }
    






})




