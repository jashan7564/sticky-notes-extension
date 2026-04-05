const notesContainer = document.getElementById("notes");
const addBtn = document.getElementById("addNote");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes(){
localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes(){
notesContainer.innerHTML = "";

notes.forEach((note,index)=>{

const noteDiv = document.createElement("div");
noteDiv.className = "note";

const textarea = document.createElement("textarea");
textarea.value = note;

textarea.oninput = () =>{
notes[index] = textarea.value;
saveNotes();
};

const del = document.createElement("span");
del.innerText = "x";
del.className = "delete";

del.onclick = ()=>{
notes.splice(index,1);
saveNotes();
renderNotes();
};

noteDiv.appendChild(textarea);
noteDiv.appendChild(del);

notesContainer.appendChild(noteDiv);

});

}

addBtn.onclick = ()=>{
notes.push("");
saveNotes();
renderNotes();
};

renderNotes();