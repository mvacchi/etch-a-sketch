let currentMode = "black";

const gridContainer = document.querySelector('.grid-container');

function createGrid(size) {
    const totalSquares = size * size;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');

        square.style.flexBasis = `${100 / size}%`;

        square.addEventListener('mouseenter', () => {
            if (currentMode === "black") {
                square.style.backgroundColor = 'black';
            } else if (currentMode === "rainbow") {
                square.style.backgroundColor = getRandomColor();
            }
        });

        gridContainer.appendChild(square);
    }
}

createGrid(16);

function resetGrid() {
    let newSize = parseInt(prompt("Enter new grid size (1-100):"));

    if (Number.isNaN(newSize) || newSize < 1) {
        alert("Please enter a valid number");
        return;
    }

    if (newSize > 100) newSize = 100;

    gridContainer.innerHTML = "";
    createGrid(newSize);
}

document.getElementById('resize-btn').addEventListener('click', resetGrid);

function clearGrid() {
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => {
        square.style.backgroundColor = 'white';
    });
}

document.getElementById('clear-btn').addEventListener('click', clearGrid);

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

document.getElementById('rainbow-btn').addEventListener('click', () => {
    currentMode = "rainbow";
});

document.getElementById('black-btn').addEventListener('click', () => {
    currentMode = "black";
});