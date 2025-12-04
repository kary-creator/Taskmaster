// Check authentication
const userData = JSON.parse(localStorage.getItem('taskmaster_user'));
if (!userData || !userData.loggedIn) {
    window.location.href = 'index.html';
}

// Get tasks from localStorage
function getTasks() {
    const tasks = localStorage.getItem('taskmaster_tasks');
    return tasks ? JSON.parse(tasks) : [];
}

// Save tasks to localStorage
function saveTasks(tasks) {
    localStorage.setItem('taskmaster_tasks', JSON.stringify(tasks));
}

// Web Component: Sidebar
class AppSidebar extends HTMLElement {
    connectedCallback() {
        const template = document.getElementById('sidebar-template');
        this.appendChild(template.content.cloneNode(true));
        
        // Update user info
        const userName = this.querySelector('.Nancy Karimi');
        const userEmail = this.querySelector('.kariminancy097@gmail.com');
        const userAvatar = this.querySelector('.K');
        
        if (userName) userName.textContent = userData.name || 'Nancy Karimi';
        if (userEmail) userEmail.textContent = userData.email || 'kariminancy097@gmail.com';
        if (userAvatar) userAvatar.textContent = (userData.name || 'K')[0].toUpperCase();
        
        // Logout handler
        const logoutBtn = this.querySelector('#logout-btn');
        logoutBtn?.addEventListener('click', () => {
            localStorage.removeItem('taskmaster_user');
            window.location.href = 'index.html';
        });
    }
}

customElements.define('app-sidebar', AppSidebar);

// Web Component: Task Card
class TaskCard extends HTMLElement {
    connectedCallback() {
        const template = document.getElementById('task-card-template');
        this.appendChild(template.content.cloneNode(true));
        
        const taskData = {
            id: this.getAttribute('task-id'),
            title: this.getAttribute('title'),
            description: this.getAttribute('description'),
            priority: this.getAttribute('priority'),
            dueDate: this.getAttribute('due-date'),
            completed: this.getAttribute('completed') === 'true'
        };
        
        this.querySelector('.task-title').textContent = taskData.title;
        this.querySelector('.task-description').textContent = taskData.description || 'No description';
        this.querySelector('.task-priority').textContent = taskData.priority.charAt(0).toUpperCase() + taskData.priority.slice(1);
        this.querySelector('.task-priority').className = `task-priority ${taskData.priority}`;
        this.querySelector('.task-date').textContent = taskData.dueDate ? new Date(taskData.dueDate).toLocaleDateString() : 'No due date';
        
        const checkbox = this.querySelector('.task-check');
        checkbox.checked = taskData.completed;
        
        checkbox.addEventListener('change', () => {
            this.toggleTask(taskData.id, checkbox.checked);
        });
        
        this.querySelector('.task-delete').addEventListener('click', () => {
            this.deleteTask(taskData.id);
        });
    }
    
    toggleTask(id, completed) {
        const tasks = getTasks();
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = completed;
            saveTasks(tasks);
            renderTasks();
        }
    }
    
    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            const tasks = getTasks().filter(t => t.id !== id);
            saveTasks(tasks);
            renderTasks();
        }
    }
}

customElements.define('task-card', TaskCard);

// Web Component: Task Modal
class TaskModal extends HTMLElement {
    connectedCallback() {
        const template = document.getElementById('task-modal-template');
        this.appendChild(template.content.cloneNode(true));
        
        const closeBtn = this.querySelector('.modal-close');
        const cancelBtn = this.querySelector('.btn-cancel');
        const createBtn = this.querySelector('.btn-create');
        const overlay = this.querySelector('.modal-overlay');
        
                closeBtn?.addEventListener('click', () => this.close());
                cancelBtn?.addEventListener('click', () => this.close());
                overlay?.addEventListener('click', (e) => {
                        if (e.target === overlay) this.close();
                });
                createBtn?.addEventListener('click', () => this.createTask());

                // Set min date to today
                const dateInput = this.querySelector('.task-date-input');
                if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
}

createTask() {
    const title = this.querySelector('.task-title-input').value.trim();
    const description = this.querySelector('.task-description-input').value.trim();
    const priority = this.querySelector('.task-priority-input').value;
    const dueDate = this.querySelector('.task-date-input').value;
    
    if (!title) {
        alert('Please enter a task title');
        return;
    }
    
    const newTask = {
        id: Date.now().toString(),
        title,
        description,
        priority,
        dueDate,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    const tasks = getTasks();
    tasks.push(newTask);
    saveTasks(tasks);
    
    this.close();
    renderTasks();
}

close() {
    this.remove();
}
}

customElements.define('task-modal', TaskModal);

// Render tasks list and counts
function renderTasks() {
    const tasks = getTasks();
    const activeTasks = tasks.filter(t => !t.completed);
    const completedTasks = tasks.filter(t => t.completed);

    const activeCountEl = document.getElementById('active-count');
    const completedCountEl = document.getElementById('completed-count');
    if (activeCountEl) activeCountEl.textContent = String(activeTasks.length);
    if (completedCountEl) completedCountEl.textContent = String(completedTasks.length);

    const tasksList = document.getElementById('tasks-list');
    if (!tasksList) return;

    tasksList.innerHTML = '';

    if (tasks.length === 0) {
        tasksList.innerHTML = `
            <div class="empty-state">
                <svg class="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
                </svg>
                <h3 class="empty-title">No tasks yet</h3>
                <p class="empty-text">Click "Add Task" to create your first task</p>
            </div>
        `;
        return;
    }

    tasks.forEach(task => {
        const taskCard = document.createElement('task-card');
        taskCard.setAttribute('task-id', task.id);
        taskCard.setAttribute('title', task.title || '');
        taskCard.setAttribute('description', task.description || '');
        taskCard.setAttribute('priority', task.priority || 'low');
        taskCard.setAttribute('due-date', task.dueDate || '');
        taskCard.setAttribute('completed', task.completed ? 'true' : 'false');
        tasksList.appendChild(taskCard);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
});