const container = document.querySelector(".items");
const cubes = document.querySelectorAll(".item");

let selectedCube = null;

let startX = 0;
let startY = 0;

let startLeft = 0;
let startTop = 0;

let startRect;
let containerRect;

// Select a cube
cubes.forEach(function(cube) {

    cube.addEventListener("mousedown", function(e) {

        selectedCube = cube;

        container.classList.add("active");

        cube.style.position = "relative";

        startX = e.clientX;
        startY = e.clientY;

        startLeft = parseFloat(cube.style.left) || 0;
        startTop = parseFloat(cube.style.top) || 0;

        startRect = cube.getBoundingClientRect();
        containerRect = container.getBoundingClientRect();

        e.preventDefault();

    });

});

// Move the selected cube
document.addEventListener("mousemove", function(e) {

    if (!selectedCube) return;

    e.preventDefault();

    const containerLeft = containerRect.left + container.clientLeft;
    const containerTop = containerRect.top + container.clientTop;

    const containerRight = containerLeft + container.clientWidth;
    const containerBottom = containerTop + container.clientHeight;

    let moveX = e.clientX - startX;
    let moveY = e.clientY - startY;

    // Calculate boundaries
    const minX = containerLeft - startRect.left;
    const maxX = containerRight - startRect.right;

    const minY = containerTop - startRect.top;
    const maxY = containerBottom - startRect.bottom;

    // Restrict movement within boundaries
    moveX = Math.max(minX, Math.min(moveX, maxX));
    moveY = Math.max(minY, Math.min(moveY, maxY));

    // Update cube position
    selectedCube.style.left = (startLeft + moveX) + "px";
    selectedCube.style.top = (startTop + moveY) + "px";

});

// Release the cube
document.addEventListener("mouseup", function() {

    if (!selectedCube) return;

    selectedCube = null;

    container.classList.remove("active");

});