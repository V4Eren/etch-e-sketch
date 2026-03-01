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

//reset the grid 
function resetGrid() {
    const btn_reset = document.querySelector("#reset-btn");
    btn_reset.addEventListener('click', () => {
        const cells = document.querySelectorAll(".grid-row-el");
        cells.forEach((cell) => {
            cell.style.backgroundColor = 'white';
        })
    })
}

// mouse-over effect function
function draw() {
    const cells = document.querySelectorAll(".grid-row-el");
    cells.forEach((cell) => {
        cell.addEventListener('mouseover', () => {
            cell.style.backgroundColor = "black";
        })
    })
}

//resizing
function resizeGrid() {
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
}

//random color mode
function getRandomColorMode() {
    const rainbow_btn = document.querySelector("#rainbow-btn")
    rainbow_btn.addEventListener('click', () => {
    
        const cells = document.querySelectorAll(".grid-row-el");
        cells.forEach((cell) => {
            cell.addEventListener('mouseover', () => {
                cell.style.backgroundColor = getRandomColor();
    
            })
        })
    })
}

function getRandomColor() {
    //rgb color 
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);

    return "rgb(" + r + "," + g + "," + b + ")"; 
}

let size = 16;
createGrid(size)

resizeGrid()
resetGrid()
getRandomColorMode()