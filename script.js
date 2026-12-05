const container = document.querySelector(".items");
const cubes = document.querySelectorAll(".item");

let selectedCube = null;

let startX = 0;
let startY = 0;

let startLeft = 0;
let startTop = 0;

let minX = 0;
let maxX = 0;
let minY = 0;
let maxY = 0;


// Select a cube
cubes.forEach(function(cube) {

    cube.addEventListener("mousedown", function(e) {

        selectedCube = cube;

        container.classList.add("active");

        startX = e.clientX;
        startY = e.clientY;

        startLeft = parseFloat(cube.style.left) || 0;
        startTop = parseFloat(cube.style.top) || 0;

        const containerRect = container.getBoundingClientRect();
        const cubeRect = cube.getBoundingClientRect();

        const containerStyle = getComputedStyle(container);

        // Container boundaries
        const left = containerRect.left +
            container.clientLeft +
            parseFloat(containerStyle.paddingLeft);

        const top = containerRect.top +
            container.clientTop +
            parseFloat(containerStyle.paddingTop);

        const right = containerRect.left +
            container.clientLeft +
            container.clientWidth -
            parseFloat(containerStyle.paddingRight);

        const bottom = containerRect.top +
            container.clientTop +
            container.clientHeight -
            parseFloat(containerStyle.paddingBottom);

        // Calculate movement boundaries
        minX = left - cubeRect.left;
        maxX = right - cubeRect.right;

        minY = top - cubeRect.top;
        maxY = bottom - cubeRect.bottom;

        e.preventDefault();

    });

});


// Move selected cube
document.addEventListener("mousemove", function(e) {

    if (!selectedCube) {
        return;
    }

    let moveX = e.clientX - startX;
    let moveY = e.clientY - startY;

    // Restrict horizontal movement
    moveX = Math.max(minX, Math.min(moveX, maxX));

    // Restrict vertical movement
    moveY = Math.max(minY, Math.min(moveY, maxY));

    // Update cube position
    selectedCube.style.left = (startLeft + moveX) + "px";

    selectedCube.style.top = (startTop + moveY) + "px";

});


// Release selected cube
document.addEventListener("mouseup", function() {

    selectedCube = null;

    container.classList.remove("active");

});