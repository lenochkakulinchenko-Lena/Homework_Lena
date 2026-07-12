function checkProbabilityTheory(count) {
    // Ініціалізуємо лічильники для парних та непарних чисел
    let evenCount = 0;
    let oddCount = 0;

    // Цикл виконується count разів
    for (let i = 0; i < count; i++) {
        // Генерація випадкового числа від 100 до 1000 включно
        let randomNumber = Math.floor(Math.random() * (1000 - 100 + 1)) + 100;

        // Перевірка числа на парність
        if (randomNumber % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }

    // Обчислення відсоткового співвідношення парних та непарних чисел
    let evenPercentage = ((evenCount / count) * 100).toFixed(2);
    let oddPercentage = ((oddCount / count) * 100).toFixed(2);

    // Виведення результатів у консоль відповідно до умов ДЗ
    console.log(`Кількість згенерованих чисел: ${count}`);
    console.log(`Парних чисел: ${evenCount}`);
    console.log(`Не парних чисел: ${oddCount}`);
    console.log(`Відсоток парних до не парних: ${evenPercentage}% / ${oddPercentage}%`);
}

checkProbabilityTheory(1000); // Виклик функції з параметром 1000 для генерації 1000 випадкових чисел