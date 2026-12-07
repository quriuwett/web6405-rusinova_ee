const sweetsTable = document.getElementById("sweets-table");
const updateInfo = document.getElementById("updateInfo");
const fiveMinutes = 300000;

function makeCell(text, className) {
    const td = document.createElement("td");
    td.textContent = text;
    td.className = className;
    return td;
}

function addRow(sweet) {
    const row = document.createElement("tr");
    row.className = "sweet-row";
    row.appendChild(makeCell(sweet.name, "left"));
    row.appendChild(makeCell(sweet.description, "left"));
    row.appendChild(makeCell(sweet.drink, "center"));
    row.appendChild(makeCell(sweet.price, "right"));
    sweetsTable.appendChild(row);
}

async function getSweets() {
    try {
        const response = await fetch("http://localhost:8000/sweets");
        if (!response.ok) {
            throw new Error("сервер ответил " + response.status);
        }
        const list = await response.json();

        for (const oldRow of sweetsTable.querySelectorAll(".sweet-row")) {
            oldRow.remove();
        }
        for (const sweet of list) {
            addRow(sweet);
        }

        const now = new Date();
        let minutes = now.getMinutes();
        if (minutes < 10) {
            minutes = "0" + minutes;
        }
        updateInfo.textContent = "Последнее обновление: " + now.getHours() + ":" + minutes;
        updateInfo.style.color = "";
    } catch (error) {
        console.log(error);
        updateInfo.textContent = "Меню сейчас недоступно, попробуем ещё раз через 5 минут";
        updateInfo.style.color = "#d9534f";
    }

    setTimeout(getSweets, fiveMinutes);
}

getSweets();
