var container = document.querySelector('#container')
var btn = document.querySelector('#btn')
let c=1

btn.addEventListener('click',()=>{
    var butobj = document.createElement('button')
    butobj.textContent='button - '+c
    c+=1
    container.appendChild(butobj)
    butobj.addEventListener('click',()=>{
        butobj.remove()
    })
})