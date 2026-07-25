var arr = [
  {
    userName: "Test",
    lastName: "Test",
    email: "test.test@gmail.com"
  },
  {
    userName: "Olena",
    lastName: "Nevara",
    email: "olena.nevara@yahoo.com"
  },
  {
    userName: "Andrii",
    lastName: "",
    email: "andrii@mail.ru" // Нам такі не підходять
  }
];

// Регулярний вираз:
// ^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)?  -- одне слово, або два слова через крапку
// @(gmail|yahoo)\.com$            -- лише gmail.com або yahoo.com
var emailRegex = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)?@(gmail|yahoo)\.com$/;

var trustedEmails = arr
  .filter(function (person) {
    return emailRegex.test(person.email);
  })
  .map(function (person) {
    return person.email;
  });

console.log(trustedEmails);
// ["test.test@gmail.com", "dmitro.porohov@yahoo.com"]