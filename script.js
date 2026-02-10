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
}

createGrid(40)