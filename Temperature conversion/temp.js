const temp = document.getElementById("temp");
const fahrenheit = document.getElementById("fahrenheit");
const celsius = document.getElementById("celsius");
const submit = document.getElementById("btn");
const result = document.getElementById("result");
let value;

function convert() {
  if (fahrenheit.checked) {
    value = Number(temp.value);
    value = (value * 9) / 5 + 32;
    result.textContent = value + "°F";
  } else if (celsius.checked) {
    value = Number(temp.value);
    value = value - (32 * 5) / 9;
    result.textContent = value + "°C";
  } else {
    result.textContent = "Select a Unit";
  }
}
