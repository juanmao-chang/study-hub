// 1. 深色模式切換
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// 2. 頂部導覽按鈕切換分頁
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

function switchTab(targetId) {
    tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === targetId);
    });
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === targetId);
    });
}

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.target));
});

// 3. 番茄鐘專注計時器邏輯
let timeLeft = 25 * 60; // 25 分鐘（換算成秒）
let timerInterval = null;
const timeDisplay = document.getElementById('time-display');

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const seconds = (timeLeft % 60).toString().padStart(2, '0');
    timeDisplay.textContent = `${minutes}:${seconds}`;
}

document.getElementById('start-timer').addEventListener('click', () => {
    if (timerInterval) return; // 避免重複啟動
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert('🎉 太棒了！完成 25 分鐘的專注學習！');
        }
    }, 1000);
});

document.getElementById('pause-timer').addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

document.getElementById('reset-timer').addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 25 * 60;
    updateTimerDisplay();
});

// 4. 學習任務清單（含 localStorage 永久存檔與篩選）
let tasks = JSON.parse(localStorage.getItem('studyTasks')) || [
    { text: '完成第一個動態網頁版面', done: true },
    { text: '練習 JavaScript 按鈕事件', done: false }
];
let currentFilter = 'all';

const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

function saveAndRender() {
    localStorage.setItem('studyTasks', JSON.stringify(tasks));
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        if (currentFilter === 'pending' && task.done) return;
        if (currentFilter === 'completed' && !task.done) return;

        const li = document.createElement('li');
        if (task.done) li.classList.add('done');

        const span = document.createElement('span');
        span.textContent = task.done ? `✅ ${task.text}` : `⬜ ${task.text}`;
        span.addEventListener('click', () => {
            tasks[index].done = !tasks[index].done;
            saveAndRender();
        });

        const delBtn = document.createElement('button');
        delBtn.textContent = '🗑️';
        delBtn.className = 'del-btn';
        delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveAndRender();
        });

        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

document.getElementById('add-btn').addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.push({ text, done: false });
    taskInput.value = '';
    saveAndRender();
});

// 支援按 Enter 鍵直接新增任務
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') document.getElementById('add-btn').click();
});

// 篩選按鈕切換
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        saveAndRender();
    });
});

// 網頁載入時初始化渲染清單
saveAndRender();