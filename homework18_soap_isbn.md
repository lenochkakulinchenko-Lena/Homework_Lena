# ДЗ 18.1. Тестування SOAP API — Book ISBN Numbers

Колекція: Public SOAP APIs → Book ISBN Numbers
Endpoint: `http://webservices.daehosting.com/services/isbnservice.wso`

Колекція містить 2 SOAP-запити:

1. Is Valid ISBN13 Number
2. Is Valid ISBN10 Number

---

## Запит 1: Is Valid ISBN13 Number

Тіло запиту:

```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <IsValidISBN13 xmlns="http://webservices.daehosting.com/ISBN">
      <sISBN>978-1-4612-9090-2</sISBN>
    </IsValidISBN13>
  </soap:Body>
</soap:Envelope>
```

Приклад відповіді:

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
   <soap:Body>
      <m:IsValidISBN13Response xmlns:m="http://webservices.daehosting.com/ISBN">
         <m:IsValidISBN13Result>true</m:IsValidISBN13Result>
      </m:IsValidISBN13Response>
   </soap:Body>
</soap:Envelope>
```

Тести (вкладка Scripts → Post-response):

```javascript
const jsonObject = xml2Json(responseBody);
const body = jsonObject['soap:Envelope']['soap:Body'];
const response = body['m:IsValidISBN13Response'];
const result = response ? response['m:IsValidISBN13Result'] : undefined;

pm.test("Header Content-Type присутній і містить text/xml", function () {
    pm.response.to.have.header("Content-Type");
    pm.expect(pm.response.headers.get("Content-Type")).to.include("text/xml");
});

pm.test("Header Content-Length присутній", function () {
    pm.response.to.have.header("Content-Length");
});

pm.test("Content-Length є числом більше нуля", function () {
    const len = Number(pm.response.headers.get("Content-Length"));
    pm.expect(len).to.be.above(0);
});

pm.test("Заголовок Date присутній", function () {
    pm.response.to.have.header("Date");
});

pm.test("Заголовок Server присутній", function () {
    pm.response.to.have.header("Server");
});

pm.test("Статус код 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Тіло відповіді — валідний XML", function () {
    pm.expect(() => xml2Json(responseBody)).to.not.throw();
});

pm.test("Відповідь містить SOAP Envelope і Body", function () {
    pm.expect(jsonObject).to.have.property('soap:Envelope');
    pm.expect(jsonObject['soap:Envelope']).to.have.property('soap:Body');
});

pm.test("IsValidISBN13Response присутній у відповіді", function () {
    pm.expect(response).to.not.be.undefined;
});

pm.test("IsValidISBN13Result — булеве значення true або false", function () {
    pm.expect(["true", "false"]).to.include(String(result).toLowerCase());
});

pm.test("Для переданого валідного ISBN13 результат саме 'true'", function () {
    pm.expect(String(result).toLowerCase()).to.eql("true");
});

pm.test("Час відповіді менше 3 секунд", function () {
    pm.expect(pm.response.responseTime).to.be.below(3000);
});
```

Результат прогону: 12/12 тестів пройдено успішно.

---

## Запит 2: Is Valid ISBN10 Number

Тіло запиту:

```xml
<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <IsValidISBN10 xmlns="http://webservices.daehosting.com/ISBN">
      <sISBN>0-306-40615-2</sISBN>
    </IsValidISBN10>
  </soap:Body>
</soap:Envelope>
```

Приклад відповіді:

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
   <soap:Body>
      <m:IsValidISBN10Response xmlns:m="http://webservices.daehosting.com/ISBN">
         <m:IsValidISBN10Result>true</m:IsValidISBN10Result>
      </m:IsValidISBN10Response>
   </soap:Body>
</soap:Envelope>
```

Тести (вкладка Scripts → Post-response):

```javascript
const jsonObject = xml2Json(responseBody);
const body = jsonObject['soap:Envelope']['soap:Body'];
const response = body['m:IsValidISBN10Response'];
const result = response ? response['m:IsValidISBN10Result'] : undefined;

pm.test("Header Content-Type присутній і містить text/xml", function () {
    pm.response.to.have.header("Content-Type");
    pm.expect(pm.response.headers.get("Content-Type")).to.include("text/xml");
});

pm.test("Header Content-Length присутній", function () {
    pm.response.to.have.header("Content-Length");
});

pm.test("Content-Length є числом більше нуля", function () {
    const len = Number(pm.response.headers.get("Content-Length"));
    pm.expect(len).to.be.above(0);
});

pm.test("Заголовок Date присутній", function () {
    pm.response.to.have.header("Date");
});

pm.test("Content-Type не є application/json (це SOAP, а не REST)", function () {
    pm.expect(pm.response.headers.get("Content-Type")).to.not.include("application/json");
});

pm.test("Статус код 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Тіло відповіді — валідний XML", function () {
    pm.expect(() => xml2Json(responseBody)).to.not.throw();
});

pm.test("Відповідь містить SOAP Envelope і Body", function () {
    pm.expect(jsonObject).to.have.property('soap:Envelope');
    pm.expect(jsonObject['soap:Envelope']).to.have.property('soap:Body');
});

pm.test("IsValidISBN10Response присутній у відповіді", function () {
    pm.expect(response).to.not.be.undefined;
});

pm.test("IsValidISBN10Result — булеве значення true або false", function () {
    pm.expect(["true", "false"]).to.include(String(result).toLowerCase());
});

pm.test("Для переданого валідного ISBN10 результат саме 'true'", function () {
    pm.expect(String(result).toLowerCase()).to.eql("true");
});

pm.test("Час відповіді менше 3 секунд", function () {
    pm.expect(pm.response.responseTime).to.be.below(3000);
});
```

Результат прогону: 12/12 тестів пройдено успішно.
