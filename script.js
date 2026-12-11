const STORAGE_KEY = 'todo-items';

const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const counter = document.getElementById('counter');
const clearBtn = document.getElementById('clear');
const filterBtns = document.querySelectorAll('.filters button');

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let filter = 'all';

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function plural(n) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'задача';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'задачи';
  return 'задач';
}

function render() {
  list.innerHTML = '';
  const visible = tasks.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );

  if (visible.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = tasks.length ? 'Здесь пусто' : 'Добавьте первую задачу';
    list.appendChild(li);
  }

  for (const task of visible) {
    const li = document.createElement('li');
    li.className = 'item' + (task.done ? ' done' : '');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.done;
    check.addEventListener('change', () => {
      task.done = check.checked;
      save();
      render();
    });

    const text = document.createElement('span');
    text.textContent = task.text;

    const del = document.createElement('button');
    del.className = 'del';
    del.title = 'Удалить';
    del.textContent = '×';
    del.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
      render();
    });

    li.append(check, text, del);
    list.appendChild(li);
  }

  const left = tasks.filter(t => !t.done).length;
  counter.textContent = `Осталось: ${left} ${plural(left)}`;
  clearBtn.hidden = !tasks.some(t => t.done);
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.classList.add('error');
    setTimeout(() => input.classList.remove('error'), 400);
    return;
  }
  tasks.push({ id: Date.now(), text, done: false });
  input.value = '';
  save();
  render();
});

filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filter = btn.dataset.filter;
  render();
}));

clearBtn.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

render();
