var btn=document.querySelector('#btn');
var text=document.querySelector('#text');
var newtext="Education is a powerful weapon";

btn.addEventListener('click',()=>{
    text.textContent=newtext;
    text.style.background="crimson";
});