type Task = {
    id: number;
    title: string;
    description: string;
    completed: boolean;
};

let tasks: Task[] = [];
let taskIdCounter: number = 1;

const addTask = (title: string, description: string): void => {
    const newTask: Task = {
        id: taskIdCounter++,
        title,
        description,
        completed: false
    };
    tasks.push(newTask);
    console.log(`Задачу "${title}" додано з ID: ${newTask.id}`);
};

const removeTask = (id: number): void => {
    const initialLength = tasks.length;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            const removedTask = tasks.splice(i, 1)[0];
            console.log(`Задачу "${removedTask.title}" видалено`);
            return;
        }
    }
    
    if (tasks.length === initialLength) {
        console.log(`Задачу з ID ${id} не знайдено`);
    }
};

const markTaskAsCompleted = (id: number): void => {
    let taskFound = false;
    
    tasks.forEach(task => {
        if (task.id === id) {
            if (!task.completed) {
                task.completed = true;
                console.log(`Задачу "${task.title}" позначено як виконану`);
            } else {
                console.log(`Задача "${task.title}" вже була виконана`);
            }
            taskFound = true;
        }
    });
    
    if (!taskFound) {
        console.log(`Задачу з ID ${id} не знайдено`);
    }
};

const listTasks = (): void => {
    console.log('\n=== ВСІ ЗАВДАННЯ ===');
    
    if (tasks.length === 0) {
        console.log('Список завдань порожній');
        return;
    }
    

    tasks.forEach(task => {
        const status = task.completed ? '✅ Виконано' : '⏳ Очікує';
        console.log(`ID: ${task.id} | ${status} | "${task.title}" - ${task.description}`);
    });
};

const listCompletedTasks = (): void => {
    console.log('\n=== ВИКОНАНІ ЗАВДАННЯ ===');
    
    const completedTasks = tasks.filter(task => task.completed);
    
    if (completedTasks.length === 0) {
        console.log('Немає виконаних завдань');
        return;
    }
    
    completedTasks.forEach(task => {
        console.log(`ID: ${task.id} | "${task.title}" - ${task.description}`);
    });
};

const listPendingTasks = (): void => {
    console.log('\n=== НЕВИКОНАНІ ЗАВДАННЯ ===');
    
    const pendingTasks = tasks.filter(task => !task.completed);
    
    if (pendingTasks.length === 0) {
        console.log('Немає невиконаних завдань');
        return;
    }
    
    pendingTasks.forEach(task => {
        console.log(`ID: ${task.id} | "${task.title}" - ${task.description}`);
    });
};

console.log('=== ТЕСТУВАННЯ ПРОГРАМИ ДЛЯ КЕРУВАННЯ ЗАВДАННЯМИ ===\n');

// Додавання кількох завдань
console.log('1. Додавання завдань:');
addTask('Купити продукти', 'Молоко, хліб, яйця');
addTask('Зробити домашнє завдання', 'Математика та фізика');
addTask('Подзвонити лікарю', 'Записатися на прийом');
addTask('Прочитати книгу', 'Розділи 5-7');
addTask('Позаниматися спортом', 'Біг 30 хвилин');

listTasks();

// Видалення одного завдання
console.log('\n2. Видалення завдання:');
removeTask(2); // Видаляємо завдання з ID 2

// Позначення кількох завдань як виконаних
console.log('\n3. Позначення завдань як виконаних:');
markTaskAsCompleted(1);
markTaskAsCompleted(3);
markTaskAsCompleted(5); 
markTaskAsCompleted(4);

// Виведення всіх списків
listTasks();
listCompletedTasks();
listPendingTasks();

// Додаткове тестування
console.log('\n4. Додаткове тестування:');

// Спроба видалити неіснуюче завдання
removeTask(99);

// Спроба позначити неіснуюче завдання як виконане
markTaskAsCompleted(99);

// Виведення фінального стану
console.log('\n5. Фінальний стан:');
listTasks();