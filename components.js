export function createComponent(type, x, y) {
    const element = document.createElement('div');
    element.className = 'draggable-element';
    element.dataset.type = type;

    // Set initial position relative to the canvas
    const canvas = document.getElementById('canvas');
    const canvasRect = canvas.getBoundingClientRect();
    element.style.left = `${x - canvasRect.left}px`;
    element.style.top = `${y - canvasRect.top}px`;

    // Add content based on type
    switch (type) {
        case 'button':
            element.innerHTML = '<button class="canvas-btn">Click Me</button>';
            break;
        case 'image':
            element.innerHTML = '<img class="canvas-img" src="https://via.placeholder.com/150" alt="Placeholder Image">';
            break;
        case 'text':
            element.innerHTML = '<p class="canvas-text">Your Text Here</p>';
            break;
    }

    return element;
}

export function handleDragAndDrop(element) {
    let active = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    element.addEventListener('mousedown', dragStart, false);
    document.addEventListener('mouseup', dragEnd, false);
    document.addEventListener('mousemove', drag, false);

    function dragStart(e) {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;

        if (e.target === element || element.contains(e.target)) {
            active = true;
            element.style.zIndex = '1000'; // Bring to front on drag
        }
    }

    function dragEnd(e) {
        initialX = currentX;
        initialY = currentY;
        active = false;
        element.style.zIndex = 'auto'; // Reset z-index
    }

    function drag(e) {
        if (active) {
            e.preventDefault();
            const canvas = document.getElementById('canvas');
            const canvasRect = canvas.getBoundingClientRect();

            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;

            xOffset = currentX;
            yOffset = currentY;

            // Constrain movement to the canvas boundaries
            const newLeft = currentX;
            const newTop = currentY;

            element.style.left = `${Math.max(0, Math.min(newLeft, canvasRect.width - element.offsetWidth))}px`;
            element.style.top = `${Math.max(0, Math.min(newTop, canvasRect.height - element.offsetHeight))}px`;
        }
    }
}