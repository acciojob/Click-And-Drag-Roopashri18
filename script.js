const container = document.querySelector(".items");
const cubes = document.querySelectorAll(".item");

let selectedCube = null;

let startX = 0;
let startY = 0;

let initialLeft = 0;
let initialTop = 0;

// Select a cube
cubes.forEach(function(cube) {

    cube.addEventListener("mousedown", function(e) {

        selectedCube = cube;

        startX = e.clientX;
        startY = e.clientY;

        initialLeft = parseFloat(getComputedStyle(cube).left) || 0;
        initialTop = parseFloat(getComputedStyle(cube).top) || 0;

        container.classList.add("active");

        e.preventDefault();

    });

});

// Move the selected cube
document.addEventListener("mousemove", function(e) {

    if (!selectedCube) return;

    const containerRect = container.getBoundingClientRect();
    const cubeRect = selectedCube.getBoundingClientRect();

    let moveX = e.clientX - startX;
    let moveY = e.clientY - startY;

    // Boundary conditions
    const minX = containerRect.left - cubeRect.left;
    const maxX = containerRect.right - cubeRect.right;

    const minY = containerRect.top - cubeRect.top;
    const maxY = containerRect.bottom - cubeRect.bottom;

    moveX = Math.max(minX, Math.min(moveX, maxX));
    moveY = Math.max(minY, Math.min(moveY, maxY));

    selectedCube.style.position = "relative";

    selectedCube.style.left = (initialLeft + moveX) + "px";
    selectedCube.style.top = (initialTop + moveY) + "px";

});

// Release the cube
document.addEventListener("mouseup", function() {

    selectedCube = null;

    container.classList.remove("active");

});