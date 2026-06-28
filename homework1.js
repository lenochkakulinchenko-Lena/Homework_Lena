// 1. 'number' + 3 + 3
// Оператор + з рядком зліва завжди виконує конкатенацію (об'єднання рядків)
// 'number' + 3 -> 'number3' (3 перетворюється в рядок "3")
// 'number3' + 3 -> 'number33'
var result1 = 'number' + 3 + 3; // "number33"
console.log(result1); // "number33"

// 2. null + 3
// null перетворюється в число 0 при арифметичній операції
// 0 + 3 = 3
var result2 = null + 3; // 3
console.log(result2); // 3

// 3. 5 && "qwerty"
// Оператор && повертає перше falsy-значення або останнє значення, якщо всі truthy
// 5 - truthy, тому повертається друге значення "qwerty"
var result3 = 5 && "qwerty"; // "qwerty"
console.log(result3); // "qwerty"

// 4. +'40' + +'2' + "hillel"
// Унарний + перетворює рядок у число: +'40' -> 40, +'2' -> 2
// 40 + 2 = 42 (числове додавання)
// 42 + "hillel" -> "42hillel" (далі рядок зліва, тому конкатенація)
var result4 = +'40' + +'2' + "hillel"; // "42hillel"
console.log(result4); // "42hillel"

// 5. '10' - 5 === 6
// Оператор - завжди перетворює операнди в числа: '10' -> 10
// 10 - 5 = 5
// 5 === 6 -> false (порівняння без приведення типів, числа не рівні)
var result5 = '10' - 5 === 6; // false
console.log(result5); // false

// 6. true + false
// true перетворюється в 1, false в 0
// 1 + 0 = 1
var result6 = true + false; // 1
console.log(result6); // 1

// 7. '4px' - 3
// '4px' неможливо повністю перетворити в число -> NaN
// NaN - 3 = NaN (будь-яка операція з NaN дає NaN)
var result7 = '4px' - 3; // NaN
console.log(result7); // NaN

// 8. '4' - 3
// '4' перетворюється в число 4
// 4 - 3 = 1
var result8 = '4' - 3; // 1
console.log(result8); // 1

// 9. '6' + 3 ** 0
// ** має вищий пріоритет, ніж +, тому спочатку 3 ** 0 = 1
// '6' + 1 -> конкатенація, бо зліва рядок -> "61"
var result9 = '6' + 3 ** 0; // "61"
console.log(result9); // "61"

// 10. 12 / '6'
// Оператор / завжди перетворює операнди в числа: '6' -> 6
// 12 / 6 = 2
var result10 = 12 / '6'; // 2
console.log(result10); // 2

// 11. '10' + (5 === 6)
// 5 === 6 -> false (булеве значення)
// '10' + false -> конкатенація, false перетворюється в рядок "false"
var result11 = '10' + (5 === 6); // "10false"
console.log(result11); // "10false"

// 12. null == ''
// При == null дорівнює лише undefined (особливий випадок специфікації)
// З рядком null НЕ прирівнюється, навіть з порожнім
var result12 = null == ''; // false
console.log(result12); // false

// 13. 3 ** (9 / 3)
// Спочатку обчислюється вираз у дужках: 9 / 3 = 3
// 3 ** 3 = 27
var result13 = 3 ** (9 / 3); // 27
console.log(result13); // 27

// 14. !!'false' == !!'true'
// Будь-який непорожній рядок - truthy, навіть рядок 'false'
// !!'false' -> true, !!'true' -> true
// true == true -> true
var result14 = !!'false' == !!'true'; // true
console.log(result14); // true

// 15. 0 || '0' && 1
// && має вищий пріоритет, ніж ||, тому спочатку виконується '0' && 1
// '0' - непорожній рядок, тому truthy -> повертається 1
// Далі: 0 || 1 -> 0 - falsy, тому повертається друге значення 1
var result15 = 0 || '0' && 1; // 1
console.log(result15); // 1

// 16. (+null == false) < 1
// +null -> 0 (унарний + перетворює null в число)
// 0 == false -> true (false перетворюється в 0 при == з числом)
// true < 1 -> true перетворюється в 1, 1 < 1 -> false
var result16 = (+null == false) < 1; // false
console.log(result16); // false

// 17. false && true || true
// && виконується першим: false && true -> false
// false || true -> true
var result17 = false && true || true; // true
console.log(result17); // true

// 18. false && (false || true)
// Спочатку дужки: false || true -> true
// false && true -> false
var result18 = false && (false || true); // false
console.log(result18); // false

// 19. (+null == false) < 1 ** 5
// 1 ** 5 = 1
// (+null == false) -> true (як у прикладі 16)
// true < 1 -> false
var result19 = (+null == false) < 1 ** 5; // false
console.log(result19); // false