document.getElementById("currentyear").textContent = new Date().getFullYear();

document.getElementById("lastModified").textContent = document.lastModified;

const temperature = 31;
const windSpeed = 5;
let windChill = "N/A";
if (temperature <= 10 && windSpeed > 4.8) {
    windChill = 13.12 + 0.6215 * temperature - 11.37 * Math.pow(windSpeed, 0.16);
    windChill = windChill.toFixed(1) + " ℃";
}

document.getElementById("windchill").textContent = windChill;