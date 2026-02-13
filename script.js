// Create the grid for the Etch-a-Sketch game
function createGrid(res) {
    let cellsize = 600 / res;
    const grid = document.querySelector(".container");
    for(let i = 0; i < res; i++) {
        const grid_row = document.createElement("div");
        for(let i = 0; i < res; i++) {
            const grid_row_el = document.createElement("div");
            grid_row_el.setAttribute("class", "grid-row-el");
            grid_row_el.style.width = parseFloat(cellsize).toFixed(1) + "px";
            grid_row_el.style.height =  parseFloat(cellsize).toFixed(1) + "px";
            grid_row.appendChild(grid_row_el);
        }
        grid.appendChild(grid_row);
    }

    draw();
}

// mouse-over effect function
function draw() {
    const cells = document.querySelectorAll(".grid-row-el");
    cells.forEach((cell) => {
        cell.addEventListener('mouseover', () => {
            cell.style.backgroundColor = 'black';
        })
    })
}

let size = 16;
createGrid(size)

// resize button
const btn = document.querySelector("#resize-btn");
btn.addEventListener('click', () => {
    console.log("clicked")
    size = Number(prompt("Select new size"));
    if(size <= 1 || size > 100) {
        alert('Invalid size.');
    }else {
        const cells = document.querySelectorAll(".grid-row-el");
        cells.forEach((cell) => {
            cell.parentNode.removeChild(cell);
        });
        createGrid(size);
    }
})
