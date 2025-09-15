"use strict";
document.write('<h1>Задача 2</h1>');
document.write('<h2>Розробити функцію, у яку передають об’єкт (день, місяць, рік). Визначити, який буде рік через N місяців.</h2>');
document.write('<hr>');
if (confirm('Почати тестування?')) {
    const data = {
        day: 15,
        month: 9,
        year: 2025
    };
    /**
   * Обчислює рік, який настане після додавання певної кількості місяців.
   *
   * @param object Об’єкт з полями day, month та year
   * @param n Кількість місяців, які потрібно додати
   * @returns Рік (number), який буде після додавання n місяців.
   */
    function getYearAfterMonths(object, n) {
        return object.year + Math.floor((object.month + n - 1) / 12);
    }
    const newYear = getYearAfterMonths(data, 16);
    document.write(`${newYear}`);
}
