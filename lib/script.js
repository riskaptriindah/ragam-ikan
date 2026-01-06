const menuBar = document.querySelector('.menu-bar');
const menuNav = document.querySelector('.menu-navigation');

menuBar.addEventListener('click', function () {
    menuNav.classList.toggle('menu-active');
});


// =======================
// DATE & TIME
// =======================
function updateDateTime() {
    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const date = now.toLocaleDateString("id-ID", options);
    const time = now.toLocaleTimeString("id-ID");

    const dateTimeEl = document.getElementById("datetime");
    if (dateTimeEl) {
        dateTimeEl.innerHTML = `${date} | ${time}`;
    }
}

setInterval(updateDateTime, 1000);
updateDateTime();
