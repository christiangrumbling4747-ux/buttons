function createMulti(){
    let input = Number(window.prompt("select a number:"))
    let container = document.getElementById("results")
        container.innerHTML = ""
    for(let i=1; i<11; i++){
        let item = document.createElement("li")
        item.innerText = `${input} * ${i} = ${input*i}`
        container.appendChild(item)
    }



}

