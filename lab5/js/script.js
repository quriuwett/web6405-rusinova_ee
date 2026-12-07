const feedbackForm = document.getElementById("contact-form");
const sendButton = document.getElementById("send-button");
const formMessage = document.getElementById("formMessage");

const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    agreement: document.getElementById("agreement")
};

function showError(id, text) {
    const errorBox = document.getElementById(id + "Error");
    errorBox.textContent = text;
    if (text === "Всё хорошо") {
        errorBox.style.color = "#3c9a5f";
    } else {
        errorBox.style.color = "#d9534f";
    }
}

function isEmailCorrect(email) {
    if (email.includes(" ")) {
        return false;
    }
    const parts = email.split("@");
    if (parts.length !== 2 || parts[0] === "") {
        return false;
    }
    const domain = parts[1];
    const dot = domain.lastIndexOf(".");
    return dot > 0 && dot < domain.length - 2;
}

function validateField(field) {
    const value = field.value.trim();

    switch (field.id) {
        case "name":
            if (value.length === 0) {
                showError("name", "Поле с именем пустое");
                return false;
            }
            if (value.length < 2) {
                showError("name", "Слишком короткое имя, нужно хотя бы 2 буквы");
                return false;
            }
            for (let i = 0; i < value.length; i++) {
                if (!"абвгдеёжзийклмнопрстуфхцчшщъыьэюяabcdefghijklmnopqrstuvwxyz -".includes(value[i].toLowerCase())) {
                    showError("name", "В имени не должно быть цифр и знаков");
                    return false;
                }
            }
            showError("name", "Всё хорошо");
            return true;

        case "email":
            if (value.length === 0) {
                showError("email", "Укажите адрес почты");
                return false;
            }
            if (!isEmailCorrect(value)) {
                showError("email", "Адрес почты написан неверно, пример: cat@yandex.ru");
                return false;
            }
            showError("email", "Всё хорошо");
            return true;

        case "agreement":
            if (field.checked) {
                showError("agreement", "");
                return true;
            }
            showError("agreement", "Без согласия отправить форму нельзя");
            return false;
    }
}

function checkForm() {
    const nameValid = validateField(fields.name);
    const emailValid = validateField(fields.email);
    const agreementValid = validateField(fields.agreement);
    return nameValid && emailValid && agreementValid;
}

function updateButton() {
    const nameReady = fields.name.value.trim().length >= 2;
    const emailReady = isEmailCorrect(fields.email.value.trim());
    sendButton.disabled = !(nameReady && emailReady && fields.agreement.checked);
}

fields.name.addEventListener("input", function() {
    validateField(fields.name);
    updateButton();
});
fields.email.addEventListener("input", function() {
    validateField(fields.email);
    updateButton();
});
fields.name.addEventListener("blur", function() {
    validateField(fields.name);
});
fields.email.addEventListener("blur", function() {
    validateField(fields.email);
});
fields.agreement.addEventListener("change", function() {
    validateField(fields.agreement);
    updateButton();
});

feedbackForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!checkForm()) {
        formMessage.textContent = "В форме есть ошибки";
        return;
    }

    const formData = {
        userName: fields.name.value.trim(),
        userEmail: fields.email.value.trim(),
        agree: fields.agreement.checked
    };

    sendButton.disabled = true;
    formMessage.textContent = "Отправляем...";

    try {
        const response = await fetch("http://localhost:8000/feedback", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });
        if (!response.ok) {
            throw new Error("код ответа " + response.status);
        }
        console.log(await response.json());
        formMessage.textContent = "Спасибо, " + formData.userName + "! Сообщение отправлено";
        feedbackForm.reset();
        showError("name", "");
        showError("email", "");
    } catch (error) {
        console.log(error);
        formMessage.textContent = "Ошибка отправки, проверьте что сервер запущен";
    }
    updateButton();
});

updateButton();
