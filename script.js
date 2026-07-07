// Color vision deficiency simulation matrices
const cvdMatrices = {
    protanopia: [
        [0.567, 0.433, 0],
        [0.558, 0.442, 0],
        [0, 0.242, 0.758]
    ],
    deuteranopia: [
        [0.625, 0.375, 0],
        [0.7, 0.3, 0],
        [0, 0.3, 0.7]
    ],
    tritanopia: [
        [0.95, 0.05, 0],
        [0, 0.433, 0.567],
        [0, 0.475, 0.525]
    ],
    achromatopsia: [
        [0.299, 0.587, 0.114],
        [0.299, 0.587, 0.114],
        [0.299, 0.587, 0.114]
    ]
};

// DOM elements
const imageInput = document.getElementById('imageInput');
const mainCanvas = document.getElementById('mainCanvas');
const originalCanvas = document.getElementById('originalCanvas');
const simulatedCanvas = document.getElementById('simulatedCanvas');
const canvasContainer = document.getElementById('canvasContainer');
const compareContainer = document.getElementById('compareContainer');
const placeholder = document.getElementById('placeholder');
const compareToggle = document.getElementById('compareToggle');
const simulatedLabel = document.getElementById('simulatedLabel');
const modeButtons = document.querySelectorAll('.mode-btn');
const uploadSection = document.querySelector('.upload-section');
const controlsSection = document.getElementById('controlsSection');
const cancelSection = document.getElementById('cancelSection');
const cancelBtn = document.getElementById('cancelBtn');
const infoToggleBtn = document.getElementById('infoToggleBtn');
const infoModal = document.getElementById('infoModal');
const modalClose = document.getElementById('modalClose');

// State
let originalImage = null;
let currentMode = 'normal';

// Initialize
function init() {
    imageInput.addEventListener('change', handleImageUpload);
    compareToggle.addEventListener('change', toggleCompareMode);
    cancelBtn.addEventListener('click', handleCancel);
    infoToggleBtn.addEventListener('click', showInfoModal);
    modalClose.addEventListener('click', hideInfoModal);
    infoModal.addEventListener('click', (e) => {
        if (e.target === infoModal) {
            hideInfoModal();
        }
    });
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });
}

// Handle image upload
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
            originalImage = img;
            placeholder.classList.add('hidden');
            canvasContainer.classList.remove('hidden');
            uploadSection.classList.add('hidden');
            controlsSection.classList.remove('hidden');
            cancelSection.classList.remove('hidden');
            renderImage();
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

// Render image based on current mode
function renderImage() {
    if (!originalImage) return;

    const isCompare = compareToggle.checked;
    
    if (isCompare) {
        renderComparison();
    } else {
        renderSingle();
    }
}

// Render single view
function renderSingle() {
    const ctx = mainCanvas.getContext('2d');
    mainCanvas.width = originalImage.width;
    mainCanvas.height = originalImage.height;
    
    ctx.drawImage(originalImage, 0, 0);
    
    if (currentMode !== 'normal') {
        applyCVD(ctx, mainCanvas.width, mainCanvas.height, currentMode);
    }
}

// Render comparison view
function renderComparison() {
    const originalCtx = originalCanvas.getContext('2d');
    const simulatedCtx = simulatedCanvas.getContext('2d');
    
    originalCanvas.width = originalImage.width;
    originalCanvas.height = originalImage.height;
    simulatedCanvas.width = originalImage.width;
    simulatedCanvas.height = originalImage.height;
    
    // Draw original
    originalCtx.drawImage(originalImage, 0, 0);
    
    // Draw simulated
    simulatedCtx.drawImage(originalImage, 0, 0);
    if (currentMode !== 'normal') {
        applyCVD(simulatedCtx, simulatedCanvas.width, simulatedCanvas.height, currentMode);
    }
    
    // Update label
    simulatedLabel.textContent = currentMode.charAt(0).toUpperCase() + currentMode.slice(1);
}

// Apply color vision deficiency simulation
function applyCVD(ctx, width, height, mode) {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    const matrix = cvdMatrices[mode];
    
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Apply matrix transformation
        const newR = matrix[0][0] * r + matrix[0][1] * g + matrix[0][2] * b;
        const newG = matrix[1][0] * r + matrix[1][1] * g + matrix[1][2] * b;
        const newB = matrix[2][0] * r + matrix[2][1] * g + matrix[2][2] * b;
        
        data[i] = Math.min(255, Math.max(0, newR));
        data[i + 1] = Math.min(255, Math.max(0, newG));
        data[i + 2] = Math.min(255, Math.max(0, newB));
    }
    
    ctx.putImageData(imageData, 0, 0);
}

// Set vision mode
function setMode(mode) {
    currentMode = mode;
    
    // Update button states
    modeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    
    // Re-render
    renderImage();
}

// Toggle compare mode
function toggleCompareMode() {
    const isCompare = compareToggle.checked;
    
    if (isCompare) {
        canvasContainer.classList.add('hidden');
        compareContainer.classList.remove('hidden');
    } else {
        canvasContainer.classList.remove('hidden');
        compareContainer.classList.add('hidden');
    }
    
    renderImage();
}

// Handle cancel - reset to initial state
function handleCancel() {
    originalImage = null;
    currentMode = 'normal';
    
    // Reset file input
    imageInput.value = '';
    
    // Reset mode buttons
    modeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === 'normal');
    });
    
    // Reset compare toggle
    compareToggle.checked = false;
    canvasContainer.classList.remove('hidden');
    compareContainer.classList.add('hidden');
    
    // Clear canvases
    const mainCtx = mainCanvas.getContext('2d');
    const originalCtx = originalCanvas.getContext('2d');
    const simulatedCtx = simulatedCanvas.getContext('2d');
    mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);
    originalCtx.clearRect(0, 0, originalCanvas.width, originalCanvas.height);
    simulatedCtx.clearRect(0, 0, simulatedCanvas.width, simulatedCanvas.height);
    
    // Reset UI
    placeholder.classList.remove('hidden');
    canvasContainer.classList.add('hidden');
    uploadSection.classList.remove('hidden');
    controlsSection.classList.add('hidden');
    cancelSection.classList.add('hidden');
}

// Show info modal
function showInfoModal() {
    infoModal.classList.remove('hidden');
}

// Hide info modal
function hideInfoModal() {
    infoModal.classList.add('hidden');
}

// Start the app
init();
