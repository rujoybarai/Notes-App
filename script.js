const createBtn=document.querySelector(".btn");
const notesContainer=document.querySelector(".notes-container");
function show(){
  notesContainer.innerHTML=localStorage.getItem("notes");
}
show();


function updateStorage(){
    localStorage.setItem("notes",notesContainer.innerHTML);
}

createBtn.addEventListener("click",()=>{
  let noteBox = document.createElement("p");
  let delImg =document.createElement("img");
  noteBox.setAttribute("contenteditable","true");
  noteBox.id="note-box";
  delImg.src="./img/delete.png";
  notesContainer.appendChild(noteBox).appendChild(delImg);
})


notesContainer.addEventListener("click",e=>{
  if(e.target.tagName === "IMG"){
    e.target.parentElement.remove();
    updateStorage();
  }else if(e.target.tagName === "P"){
    notes = document.querySelector("#note-box");
    notes.forEach(nt => {
       nt.onkeyup = function(){
        updateStorage();
       }
    });
  }
})


document.addEventListener("keydown",event=>{
  if(event.key === "Enetr"){
    document.execCommand("insertLineBreak");
    event.defaultPrevented();
  }
})