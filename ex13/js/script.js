const hourTens = document.getElementById("hour-tens");
const hourOnes = document.getElementById("hour-ones");
const minuteTens = document.getElementById("minute-tens");
const minuteOnes = document.getElementById("minute-ones");
const secondTens = document.getElementById("second-tens");
const secondOnes = document.getElementById("second-ones");
const clockText = document.getElementById("clock-text");
const greeting = document.getElementById("greeting");

function hienThiChuSo(image, digit) {
  const path = `images/0${digit}.gif`;

  if (image.getAttribute("src") !== path) {
    image.setAttribute("src", path);
  }
}

function hienThiHaiChuSo(value, tensImage, onesImage) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;

  hienThiChuSo(tensImage, tens);
  hienThiChuSo(onesImage, ones);
}

function layLoiChao(hour) {
  if (hour < 12) {
    return "Chào buổi sáng";
  }

  if (hour < 18) {
    return "Chào buổi chiều";
  }

  return "Chào buổi tối";
}

function capNhat() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();

  hienThiHaiChuSo(hour, hourTens, hourOnes);
  hienThiHaiChuSo(minute, minuteTens, minuteOnes);
  hienThiHaiChuSo(second, secondTens, secondOnes);

  clockText.textContent = `${hour} giờ ${minute} phút ${second} giây`;

  const message = layLoiChao(hour);

  if (greeting.textContent !== message) {
    greeting.textContent = message;
  }
}

capNhat();
setInterval(capNhat, 1000);
