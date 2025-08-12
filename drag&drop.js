const items = document.querySelectorAll(".item");
const listcontainers = document.querySelectorAll(".list-container")

let draggedElement = null;

// dragstart
items.forEach(item => {
    item.addEventListener("dragstart", (e) => {
        draggedElement = e.target;
    })
})


// dragover and drop
listcontainers.forEach(dragged => {
    dragged.addEventListener("dragover", (e)=>{
        e.preventDefault()
    })

    dragged.addEventListener("drop", (e)=>{
        e.currentTarget.appendChild(draggedElement); 
    })
})
