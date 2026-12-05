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

        const left = containerRect.left + container.clientLeft;
        const top = containerRect.top + container.clientTop;

        const right = left + container.clientWidth;
        const bottom = top + container.clientHeight;

        minX = left - cubeRect.left;
        maxX = right - cubeRect.right;

        minY = top - cubeRect.top;
        maxY = bottom - cubeRect.bottom;

        e.preventDefault();

    });

});

document.addEventListener("mousemove", function(e) {

    if (!selectedCube) return;

    let moveX = e.clientX - startX;
    let moveY = e.clientY - startY;

    moveX = Math.max(minX, Math.min(moveX, maxX));
    moveY = Math.max(minY, Math.min(moveY, maxY));

    selectedCube.style.left = (startLeft + moveX) + "px";
    selectedCube.style.top = (startTop + moveY) + "px";

});

document.addEventListener("mouseup", function() {

    selectedCube = null;

    container.classList.remove("active");

});