const hoursLabel = document.querySelector(".hours");
const minutesLabel = document.querySelector(".minutes");
const secondsLabel = document.querySelector(".seconds");

const operations = function () {
    const currentDate = new Date();
    const hours = currentDate.getHours();
    const minutes = currentDate.getMinutes();
    const seconds = currentDate.getSeconds();

    hoursLabel.textContent = String(hours).padStart(2, "0");
    minutesLabel.textContent = String(minutes).padStart(2, "0");
    secondsLabel.textContent = String(seconds).padStart(2, "0");
};

operations();
setInterval(operations, 1000);