// Простая библиотека: sum и divide
export function sum(a, b) {
    return a + b;
    }
    
    
    export function divide(a, b) {
    if (b === 0) {
    throw new Error('Division by zero');
    }
    return a / b;
    }
    
    // Дополнительно: асинхронная функция для примера
    export function fetchData() {
    // имитация асинхронного запроса
    return new Promise((resolve) => {
    setTimeout(() => {
    resolve({ ok: true, data: { message: 'hello' } });
    }, 20);
    });
    }
    
    // Функция, которая использует глобальный fetch (для моков)
    export async function getUser(id) {
    const res = await fetch(`https://api.example.com/users/${id}`);
    if (!res.ok) throw new Error('Network error');
    return res.json();
    }