const optimizations = [
    { icon: '🧹', text: 'Cleaning temporary files', duration: 800 },
    { icon: '💾', text: 'Optimizing memory allocation', duration: 1000 },
    { icon: '🗑️', text: 'Removing junk files', duration: 700 },
    { icon: '⚙️', text: 'Tuning system settings', duration: 900 },
    { icon: '🔧', text: 'Defragmenting disk', duration: 1200 },
    { icon: '🚀', text: 'Boosting CPU performance', duration: 800 },
    { icon: '📊', text: 'Optimizing startup programs', duration: 1000 },
    { icon: '🔒', text: 'Securing system processes', duration: 700 },
    { icon: '🌐', text: 'Optimizing network settings', duration: 900 },
    { icon: '📁', text: 'Organizing file system', duration: 800 },
    { icon: '🎮', text: 'Enhancing graphics performance', duration: 1100 },
    { icon: '🔋', text: 'Optimizing power settings', duration: 700 },
    { icon: '📡', text: 'Clearing DNS cache', duration: 600 },
    { icon: '🛡️', text: 'Updating security protocols', duration: 900 },
    { icon: '💿', text: 'Optimizing disk cache', duration: 800 },
    { icon: '🎯', text: 'Fine-tuning registry', duration: 1000 },
    { icon: '🔄', text: 'Refreshing system services', duration: 700 },
    { icon: '📈', text: 'Maximizing performance metrics', duration: 900 },
    { icon: '✨', text: 'Applying final optimizations', duration: 800 },
    { icon: '✅', text: 'Verification complete', duration: 600 }
];

let isOptimizing = false;
let currentOptimization = 0;

const optimizeBtn = document.getElementById('optimizeBtn');
const optimizationsList = document.getElementById('optimizationsList');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const performanceStat = document.getElementById('performance');
const memoryStat = document.getElementById('memory');
const speedStat = document.getElementById('speed');

function createOptimizationItem(optimization, index) {
    const item = document.createElement('div');
    item.className = 'optimization-item';
    item.id = `opt-${index}`;
    item.innerHTML = `
        <div class="optimization-icon">${optimization.icon}</div>
        <div class="optimization-text">${optimization.text}</div>
        <div class="optimization-status">Pending</div>
    `;
    return item;
}

function updateStats(progress) {
    const performance = Math.round(progress);
    const memory = Math.round((progress / 100) * 2048);
    const speed = (1 + (progress / 100) * 2.5).toFixed(1);
    
    performanceStat.textContent = `${performance}%`;
    memoryStat.textContent = `${memory} MB`;
    speedStat.textContent = `${speed}x`;
}

async function runOptimization(index) {
    const item = document.getElementById(`opt-${index}`);
    const status = item.querySelector('.optimization-status');
    
    item.classList.add('running');
    status.textContent = 'Running...';
    
    await new Promise(resolve => setTimeout(resolve, optimizations[index].duration));
    
    item.classList.remove('running');
    item.classList.add('completed');
    status.textContent = '✓ Done';
    
    const progress = ((index + 1) / optimizations.length) * 100;
    progressFill.style.width = `${progress}%`;
    updateStats(progress);
    
    if (index < optimizations.length - 1) {
        progressText.textContent = optimizations[index + 1].text;
    } else {
        progressText.textContent = '🎉 Optimization Complete!';
    }
}

async function startOptimization() {
    if (isOptimizing) return;
    
    isOptimizing = true;
    optimizeBtn.disabled = true;
    optimizeBtn.querySelector('.btn-text').textContent = 'Optimizing...';
    
    optimizationsList.innerHTML = '';
    optimizations.forEach((opt, index) => {
        const item = createOptimizationItem(opt, index);
        optimizationsList.appendChild(item);
    });
    
    progressFill.style.width = '0%';
    updateStats(0);
    
    for (let i = 0; i < optimizations.length; i++) {
        await runOptimization(i);
    }
    
    optimizeBtn.disabled = false;
    optimizeBtn.querySelector('.btn-text').textContent = 'Optimize Again';
    isOptimizing = false;
}

optimizeBtn.addEventListener('click', startOptimization);
