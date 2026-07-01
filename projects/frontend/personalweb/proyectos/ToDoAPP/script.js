document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const listPending = document.getElementById('todo-list-pending');
    const listCompleted = document.getElementById('todo-list-completed');
    const pendingCountDisplay = document.getElementById('pending-count');
    const themeBtn = document.getElementById('theme-toggle');
    const clearBtn = document.getElementById('clear-completed');

    let tasks = JSON.parse(localStorage.getItem('tasks-pro')) || [];

    // --- MODO OSCURO MANUAL ---
    themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeBtn.textContent = isDark ? '☀️' : '🌙';
    });

    // --- LIMPIAR COMPLETADAS ---
    clearBtn.addEventListener('click', () => {
        tasks = tasks.filter(t => !t.completed);
        updateApp();
    });

    function updateApp() {
        listPending.innerHTML = '';
        listCompleted.innerHTML = '';
        let pendingCount = 0;

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.dataset.id = task.id;
            if (task.completed) li.classList.add('completed');
            else pendingCount++;

            li.innerHTML = `
                <span>${task.text}</span>
                <div class="task-actions">
                    <button class="complete-btn">${task.completed ? '↩' : '✔'}</button>
                    <button class="delete-btn">✖</button>
                </div>
            `;

            if (task.completed) listCompleted.appendChild(li);
            else listPending.appendChild(li);
        });

        pendingCountDisplay.textContent = pendingCount;
        localStorage.setItem('tasks-pro', JSON.stringify(tasks));
        
        // Sincronizar icono del sol/luna al cargar
        const isDark = document.documentElement.classList.contains('dark');
        themeBtn.textContent = isDark ? '☀️' : '🌙';
    }

    // El resto de la lógica de añadir y clicks se mantiene igual...
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        tasks.push({ id: Date.now().toString(), text, completed: false });
        input.value = '';
        updateApp();
    });

    document.addEventListener('click', (e) => {
        const li = e.target.closest('li');
        if (!li) return;
        const id = li.dataset.id;

        if (e.target.classList.contains('delete-btn')) {
            tasks = tasks.filter(t => t.id !== id);
        } else if (e.target.classList.contains('complete-btn')) {
            tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        }
        updateApp();
    });

    updateApp();
});