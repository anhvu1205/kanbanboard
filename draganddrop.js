const todoInput = document.getElementById('todoInput');
const addButton = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

const columns = {
    todo: document.getElementById('todoList'),
    inProgress: document.getElementById('inProgressList'),
    done: document.getElementById('doneList')
}
function dragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.id);
}

addButton.addEventListener('click', () => {
    const todoText = todoInput.value.trim();
    if (todoText) {
        const newTodo = {
            id: Date.now(),
            text: todoText,
            status: 'todo'
        };
        todos.push(newTodo);
        todoInput.value = '';
        saveAndRender();
    }
});
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addButton.click();
    }
});
function saveAndRender() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}
function renderTodos() {
    columns.todo.innerHTML = '';
    columns.inProgress.innerHTML = '';
    columns.done.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.draggable = true;
        li.dataset.id = todo.id;
        li.className = `task-item ${todo.status}`;


        const textNode = document.createElement('span');
        textNode.textContent = todo.text;


        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '×';
        deleteBtn.className = 'delete-btn';


        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            todos = todos.filter(t => t.id !== todo.id);
            saveAndRender();
        });


        li.appendChild(textNode);
        li.appendChild(deleteBtn);

        li.addEventListener('dragstart', dragStart);

        columns[todo.status].appendChild(li);
    });
}

function allowDrop(event) {
    event.preventDefault();
}

function drop(event) {
    event.preventDefault();
    const draggedId = event.dataTransfer.getData('text/plain');
    const targetColumn = event.target.closest('.column');

    if (targetColumn) {
        const newStatus = targetColumn.id;

        todos = todos.map(todo => {
            if (todo.id.toString() === draggedId) {
                return { ...todo, status: newStatus };
            }
            return todo;
        });

        saveAndRender();
    }
}

renderTodos();