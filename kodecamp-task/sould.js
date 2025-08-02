// DOM ELEMENTS SELECTION
const taskInput = document.getElementById('task-input')
const addBtn = document.getElementById('add-btn')
const taskList = document.getElementById('task-list')
const emptyState = document.getElementById('empty-state')
const totalTaskElement = document.getElementById('total-tasks')
const completedTask = document.getElementById('completed-tasks')
const pendingTask = document.getElementById('pending-tasks')
const filterButtons = document.querySelectorAll('.filter-btn')

// TASK DATA STORAGE
let tasks = []
let taskIdCounter = 1
let currentFilter = 'all'

// INPUT VALIDATION
taskInput.addEventListener('input', function () {
    const isEmpty = this.value.trim() === ''
    addBtn.disabled = isEmpty
})

// ADD TASK EVENT
addBtn.addEventListener('click', addTask)
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter' && !addBtn.disabled) {
        addTask()
    }
})

// FILTER BUTTONS
filterButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
        filterButtons.forEach((b) => b.classList.remove('active'))
        this.classList.add('active')
        currentFilter = this.dataset.filter
        renderTask()
    })
})

// ADDING TASK
function addTask() {
    const taskText = taskInput.value.trim()
    if (taskText === '') {
        alert('Please enter a task')
        return
    }
    const task = {
        id: taskIdCounter++,
        text: taskText,
        completed: false,
        createdAt: new Date(),
    }
    tasks.push(task)
    taskInput.value = ''
    addBtn.disabled = true
    renderTask()
    updateTask()
}

// TOGGLE COMPLETION
function toggleTask(taskId) {
    const task = tasks.find((task) => task.id === taskId)
    if (task) {
        task.completed = !task.completed
        renderTask()
        updateTask()
    }
}

// EDIT TASK
function editTask(taskId) {
    const task = tasks.find((task) => task.id === taskId)
    if (task) {
        const newText = prompt('Edit task:', task.text)
        if (newText !== null && newText.trim() !== '') {
            task.text = newText.trim()
            renderTask()
            updateTask()
        }
    }
}

// DELETE TASK
function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter((task) => task.id !== taskId)
        renderTask()
        updateTask()
    }
}

// CREATE DOM ELEMENT FOR TASK
function createTask(task) {
    const li = document.createElement('li')
    li.className = `task-item${task.completed ? ' completed' : ''}`
    li.setAttribute('data-id', task.id)

    // Task content
    const div = document.createElement('div')
    div.className = 'task-content'

    // Checkbox
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.className = 'task-checkbox'
    checkbox.checked = task.completed
    checkbox.addEventListener('change', () => toggleTask(task.id))

    // Task text
    const textSpan = document.createElement('span')
    textSpan.className = 'task-text'
    textSpan.textContent = task.text

    // Edit button
    const editBtn = document.createElement('button')
    editBtn.className = 'btn edit-btn'
    editBtn.textContent = 'Edit'
    editBtn.addEventListener('click', () => {
        // If already editing, do nothing
        if (li.querySelector('.edit-input')) return

        const input = document.createElement('input')
        input.type = 'text'
        input.value = task.text
        input.className = 'edit-input'
        textSpan.style.display = 'none'
        editBtn.textContent = 'Save'
        editBtn.classList.add('save-btn')
        editBtn.classList.remove('edit-btn')
        div.insertBefore(input, textSpan)

        // Cancel button
        const cancelBtn = document.createElement('button')
        cancelBtn.className = 'btn cancel-edit-btn'
        cancelBtn.textContent = 'Cancel'
        div.replaceChild(cancelBtn, deleteBtn)

        input.focus()

        // Save edit
        const saveEdit = () => {
            const newText = input.value.trim()
            if (newText) {
                task.text = newText
                renderTask()
                updateTask()
            }
        }
        editBtn.onclick = saveEdit
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') saveEdit()
        })
        // Cancel edit
        cancelBtn.addEventListener('click', () => {
            renderTask()
        })
    })

    // Delete button
    const deleteBtn = document.createElement('button')
    deleteBtn.className = 'btn delete-btn'
    deleteBtn.textContent = 'Delete'
    deleteBtn.addEventListener('click', () => deleteTask(task.id))

    // Append elements
    div.appendChild(checkbox)
    div.appendChild(textSpan)
    div.appendChild(editBtn)
    div.appendChild(deleteBtn)
    li.appendChild(div)

    return li
}

// RENDER ALL TASKS
function renderTask() {
    taskList.innerHTML = ''
    let filteredTask = tasks
    if (currentFilter === 'completed') {
        filteredTask = tasks.filter((task) => task.completed)
    } else if (currentFilter === 'pending') {
        filteredTask = tasks.filter((task) => !task.completed)
    }
    if (filteredTask.length === 0) {
        emptyState.style.display = 'block'
        return
    } else {
        emptyState.style.display = 'none'
    }
    filteredTask.forEach((task) => {
        const li = createTask(task)
        taskList.appendChild(li)
    })
}

// UPDATE STATS
function updateTask() {
    totalTaskElement.innerText = tasks.length
    completedTask.innerText = tasks.filter((task) => task.completed).length
    pendingTask.innerText = tasks.filter((task) => !task.completed).length
}

// INIT
function init() {
    addBtn.disabled = true
    renderTask()
    updateTask()
}

init()