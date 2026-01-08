document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const msg = document.getElementById("formMsg");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        if (name.length < 2) {
            msg.textContent = "Вкажіть ім'я (мін. 2 символи).";
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            msg.textContent = "Введіть коректний email";
            return;
        }
        if (message.length < 5) {
            msg.textContent = "Повідомлення занадко коротке.";
            return;
        }
        const contact = {name, email, message, date: new Date().toISOString()};
        const saved = JSON.parse(localStorage.getItem("contacts")) || [];
        saved.push(contact);
        localStorage.setItem("contacts", JSON.stringify(saved));
        msg.textContent = "Дякуємо! Повідомлення надіслано.";
        form.reset();
    })
});