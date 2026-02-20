// Массив для логов — всё аккуратно собираем сюда
let logs = [];

// Функция для записи в лог (и в консоль, и в файл)
function log(message) {
  console.log(message);
  logs.push(message);
}

// 2. Переменная с именем пользователя
let userName = "Ишачок";
log(`Имя пользователя: ${userName}`);

// 3. Две числовые переменные и их сумма
let a = 42;
let b = 13;
let sum = a + b;

log(`Числа: ${a} и ${b}`);
log(`Сумма: ${sum}`);

// 4. Функция приветствия
function sayHello(name) {
  log(`Привет, ${name}!`);
}

sayHello(userName);
sayHello("Обобе");
sayHello("Дадад!");  // любимый тест

// 5. Функция квадрата
function getSquare(num) {
  let result = num * num;
  log(`${num}² = ${result}`);
  return result;
}

getSquare(5);
getSquare(13);
getSquare(7.5);

// 6. Мини-калькулятор
log("─── Запуск калькулятора ───");

let firstInput = prompt("Введите первое число:");
let secondInput = prompt("Введите второе число:");

let num1 = Number(firstInput);
let num2 = Number(secondInput);

if (isNaN(num1) || isNaN(num2)) {
  log("Ошибка: введены некорректные числа");
} else {
  let result = num1 + num2;
  log(`Введены числа: ${num1} и ${num2}`);
  log(`Результат сложения: ${result}`);
}

log("─── Калькулятор завершил работу ───");

// ─────────────────────────────────────────────
// Создаём и скачиваем файл console.log
// ─────────────────────────────────────────────
function saveLogsToFile() {
  const content = logs.join("\n");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "console.log";
  document.body.appendChild(link);
  link.click();

  // чистим за собой
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  console.log("Файл console.log успешно сохранён");
}

// Даём браузеру секунду на всё посчитать и prompt'ы отработать
setTimeout(saveLogsToFile, 1500);