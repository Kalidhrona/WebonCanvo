import { createComponent, handleDragAndDrop } from './components.js';
import { generateCode } from './code-generator.js';

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvas');
    const componentsList = document.getElementById('components-list');
    const generateCodeBtn = document.getElementById('generateCodeBtn');
    const codeOutputElement = document.getElementById('code-content');
    const tabs = document.querySelector('.tabs');
    const aiPromptInput = document.getElementById('ai-prompt-input');
    const aiPromptSubmit = document.getElementById('ai-prompt-submit');

    // State to hold all elements on the canvas
    const elements = [];
    let currentTab = 'html';

    // Event Listeners for dragging components from the sidebar
    componentsList.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('draggable')) {
            e.dataTransfer.setData('text/plain', e.target.dataset.type);
            e.dataTransfer.effectAllowed = 'copy';
        }
    });

    // Event listeners for dropping components onto the canvas
    canvas.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    canvas.addEventListener('drop', (e) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('text/plain');
        if (type) {
            const newElement = createComponent(type, e.clientX, e.clientY);
            canvas.appendChild(newElement);
            elements.push(newElement);
            handleDragAndDrop(newElement); // Make the new element draggable
        }
    });

    // Generate Code Button
    generateCodeBtn.addEventListener('click', () => {
        const code = generateCode(elements, currentTab);
        codeOutputElement.textContent = code;
    });

    // Tab switching
    tabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            document.querySelector('.tab-btn.active').classList.remove('active');
            e.target.classList.add('active');
            currentTab = e.target.dataset.tab;
            const code = generateCode(elements, currentTab);
            codeOutputElement.textContent = code;
        }
    });

    // AI system (placeholder)
    aiPromptSubmit.addEventListener('click', () => {
        const prompt = aiPromptInput.value;
        if (prompt.trim() !== '') {
            console.log(`AI is processing your request: "${prompt}"`);
            // In a real application, you would send this to an AI model API
            // For now, let's simulate a response
            const simulatedResponse = `
                // AI-generated code based on "${prompt}"
                const element = document.createElement('div');
                element.style.color = '#fff';
                element.textContent = 'This was made by AI!';
            `;
            codeOutputElement.textContent = simulatedResponse;
            // You could also add a new element to the canvas here based on the AI's "intent"
        }
    });
});