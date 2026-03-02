const API_URL = window.location.origin;

const nameInput = document.getElementById('nameInput');
const spinBtn = document.getElementById('spinBtn');
const nameSection = document.getElementById('nameSection');
const wheelSection = document.getElementById('wheelSection');
const resultSection = document.getElementById('resultSection');
const wheel = document.getElementById('wheel');
const colorDisplay = document.getElementById('colorDisplay');
const colorCode = document.getElementById('colorCode');
const userName = document.getElementById('userName');
const resetBtn = document.getElementById('resetBtn');
const usersList = document.getElementById('usersList');
const colorCount = document.getElementById('colorCount');

async function loadColorCount() {
    try {
        const response = await fetch(`${API_URL}/api/available-colors`);
        const data = await response.json();
        colorCount.textContent = `${data.available} of ${data.total} colors available`;
    } catch (error) {
        colorCount.textContent = 'Unable to load color count';
    }
}

async function loadUsers() {
    try {
        const response = await fetch(`${API_URL}/api/users`);
        const users = await response.json();
        
        usersList.innerHTML = users.map(user => `
            <div class="user-item" style="background-color: ${user.color}">
                <div class="user-item-name">${escapeHtml(user.name)}</div>
                <div class="user-item-color">${user.color}</div>
            </div>
        `).join('');
    } catch (error) {
        usersList.innerHTML = '<p>Unable to load users</p>';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function createWheelSegments() {
    const colors = [
        '#FF0000', // Red
        '#FFA500', // Orange
        '#FFFF00', // Yellow
        '#00FF00', // Green
        '#0000FF', // Blue
        '#8B4513', // Brown
        '#FFC0CB', // Pink
        '#800080', // Purple
        '#FFD700', // Gold
        '#FFFFFF', // White
        '#000000', // Black
        '#800020', // Burgundy
        '#F5F5DC', // Beige
        '#FFDAB9'  // Peach
    ];
    
    const numSegments = colors.length;
    const segmentAngle = 360 / numSegments;
    
    wheel.innerHTML = '';
    
    // Create SVG for perfect segments
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('viewBox', '0 0 200 200');
    svg.style.transform = 'rotate(-90deg)';
    
    for (let i = 0; i < numSegments; i++) {
        const startAngle = (i * segmentAngle) * Math.PI / 180;
        const endAngle = ((i + 1) * segmentAngle) * Math.PI / 180;
        
        const x1 = 100 + 100 * Math.cos(startAngle);
        const y1 = 100 + 100 * Math.sin(startAngle);
        const x2 = 100 + 100 * Math.cos(endAngle);
        const y2 = 100 + 100 * Math.sin(endAngle);
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const d = `M 100 100 L ${x1} ${y1} A 100 100 0 0 1 ${x2} ${y2} Z`;
        
        path.setAttribute('d', d);
        path.setAttribute('fill', colors[i]);
        path.setAttribute('stroke', '#333');
        path.setAttribute('stroke-width', '1.5');
        
        svg.appendChild(path);
    }
    
    wheel.appendChild(svg);
}

async function spinWheel() {
    const name = nameInput.value.trim();
    
    if (!name) {
        alert('Please enter your name!');
        return;
    }

    spinBtn.disabled = true;
    spinBtn.textContent = 'Spinning...';

    try {
        const response = await fetch(`${API_URL}/api/spin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.error || 'Something went wrong!');
            spinBtn.disabled = false;
            spinBtn.textContent = 'Spin the Wheel!';
            return;
        }

        nameSection.classList.add('hidden');
        wheelSection.classList.remove('hidden');

        createWheelSegments();

        // Reset wheel rotation
        wheel.style.transition = 'none';
        wheel.style.transform = 'rotate(0deg)';
        
        // Force reflow
        wheel.offsetHeight;
        
        // Apply smooth spinning animation
        wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.35, 0.96)';
        
        // Spin 5-8 full rotations plus random angle
        const fullSpins = 5 + Math.floor(Math.random() * 3);
        const extraDegrees = Math.floor(Math.random() * 360);
        const totalRotation = (fullSpins * 360) + extraDegrees;
        
        wheel.style.transform = `rotate(${totalRotation}deg)`;

        setTimeout(() => {
            wheelSection.classList.add('hidden');
            resultSection.classList.remove('hidden');
            
            colorDisplay.style.backgroundColor = data.color;
            colorCode.textContent = data.color;
            userName.textContent = `Welcome, ${name}!`;
            
            loadUsers();
            loadColorCount();
        }, 4200);

    } catch (error) {
        alert('Network error. Please try again!');
        spinBtn.disabled = false;
        spinBtn.textContent = 'Spin the Wheel!';
    }
}

function reset() {
    nameInput.value = '';
    nameSection.classList.remove('hidden');
    wheelSection.classList.add('hidden');
    resultSection.classList.add('hidden');
    wheel.style.transform = 'rotate(0deg)';
    spinBtn.disabled = false;
    spinBtn.textContent = 'Spin the Wheel!';
}

spinBtn.addEventListener('click', spinWheel);
resetBtn.addEventListener('click', reset);
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') spinWheel();
});

loadColorCount();
loadUsers();
