var services = {
  "стрижка": "60 грн",
  "гоління": "80 грн",
  "Миття голови": "100 грн"
};

services['Розбити скло'] = "200 грн";

// Допоміжна функція: дістає число з рядка типу "60 грн"
function parsePrice(value) {
  return parseInt(value, 10); // parseInt сам зупиниться на першому нецифровому символі
}

function price() {
  let total = 0;
  for (let key in services) {
    total += parsePrice(services[key]);
  }
  return total;
}

function minPrice() {
  let prices = Object.values(services).map(parsePrice);
  return Math.min(...prices);
}

function maxPrice() {
  let prices = Object.values(services).map(parsePrice);
  return Math.max(...prices);
}

// Перевірка
console.log("Загальна сума:", price());   // 60+80+100+200 = 440
console.log("Мінімальна ціна:", minPrice()); // 60
console.log("Максимальна ціна:", maxPrice()); // 200