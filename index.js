const quotes = [
    { text: "Код — это поэзия.", author: "Неизвестный" },
    { text: "Простота — залог надёжности.", author: "Дзен программиста" },
    { text: "Не бойся ошибок, бойся их не исправить.", author: "Народная мудрость" },
    { text: "Учись каждый день чему-то новому.", author: "Аноним" },
    { text: "Сделай сегодня то, что другие откладывают.", author: "Мотивация" }
];

document.getElementById("btn").onclick = function () {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById("quote").textContent = `"${random.text}"`;
    document.getElementById("author").textContent = "— " + random.author;
};
