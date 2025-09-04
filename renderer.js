const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('task-list');
const currentTask = document.getElementById('current-task');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

let tasks = [];
let currentTaskIndex = -1;
let timer;
let timeRemaining;
let isPaused = false;

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = `${task.name} (${task.duration} minutes)`;
        if (index === currentTaskIndex) {
            li.classList.add('active');
        }
        li.addEventListener('click', () => {
            setCurrentTask(index);
        });
            // Add delete button
        const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '-';
        deleteBtn.style.marginLeft = '10px';
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteTask(index);
            });
            li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}
// Delete Task function
function deleteTask(index) {
    tasks.splice(index, 1);
    // Adjust currentTaskIndex if needed
    if (tasks.length === 0) {
        currentTaskIndex = -1;
        currentTask.textContent = '';
        timeRemaining = 0;
        updateTimerDisplay();
    } else if (index === currentTaskIndex) {
        currentTaskIndex = Math.min(index, tasks.length - 1);
        setCurrentTask(currentTaskIndex);
    } else if (index < currentTaskIndex) {
        currentTaskIndex--;
    }
    renderTasks();
    saveTasks();
}

function addTask() {
    // Expect input format: "Task name, minutes"
    const inputValue = taskInput.value.trim();
    if (!inputValue) return;
    const parts = inputValue.split(',');
    if (parts.length < 2) return;
    const taskName = parts[0].trim();
    const taskDuration = parseInt(parts[1].trim());
    if (taskName && taskDuration > 0) {
        tasks.push({ name: taskName, duration: taskDuration });
        taskInput.value = '';
        renderTasks();
        saveTasks();
        if (currentTaskIndex === -1) {
            setCurrentTask(0);
        }
    }
}

function setCurrentTask(index) {
    currentTaskIndex = index;
    if (currentTaskIndex >= 0 && currentTaskIndex < tasks.length) {
        const task = tasks[currentTaskIndex];
        currentTask.textContent = task.name;
        timeRemaining = task.duration * 60;
        updateTimerDisplay();
        renderTasks();
    } else {
        currentTask.textContent = '';
        timeRemaining = 0;
        updateTimerDisplay();
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (currentTaskIndex === -1) return;

    if (!isPaused) {
        timeRemaining = tasks[currentTaskIndex].duration * 60;
    }

    isPaused = false;
    clearInterval(timer);
    timer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        if (timeRemaining <= 0) {
            clearInterval(timer);
            window.electron.sendNotification('Timebox Ended', `Your timebox for "${tasks[currentTaskIndex].name}" has ended.`);
            setCurrentTask(currentTaskIndex + 1);
        }
    }, 1000);
}

function pauseTimer() {
    isPaused = true;
    clearInterval(timer);
}

function resetTimer() {
    clearInterval(timer);
    isPaused = false;
    if (currentTaskIndex !== -1) {
        timeRemaining = tasks[currentTaskIndex].duration * 60;
        updateTimerDisplay();
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
        if (tasks.length > 0) {
            setCurrentTask(0);
        }
    }
}

addTaskBtn.addEventListener('click', addTask);
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

loadTasks();

// Compact view event handler removed
