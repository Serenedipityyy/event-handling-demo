// =====================
// STEP 4.1 DOM ACCESS
// =====================

let clickBtn = document.getElementById("clickBtn");
let output = document.getElementById("output");
let textInput = document.getElementById("textInput");
let form = document.getElementById("myForm");
let keyOutput = document.getElementById("keyOutput");
let hoverBox = document.getElementById("hoverBox");


// =====================
// STEP 4.2 CLICK EVENT
// =====================

clickBtn.addEventListener("click", function () {
  output.textContent = "Button was clicked!";
});


// =====================
// STEP 4.3 INPUT EVENT
// =====================

textInput.addEventListener("input", function (e) {
  output.textContent = "Typing: " + e.target.value;
});


// =====================
// STEP 4.4 SUBMIT EVENT
// =====================

form.addEventListener("submit", function (e) {
  e.preventDefault();
  output.textContent = "Form Submitted!";
});


// =====================
// STEP 4.5 KEYUP EVENT
// =====================

document.addEventListener("keyup", function (e) {
  keyOutput.textContent = "Last key: " + e.key;
});


// =====================
// STEP 4.6 MOUSE EVENTS
// =====================

hoverBox.addEventListener("mouseover", function () {
  hoverBox.style.backgroundColor = "yellow";
  hoverBox.textContent = "Mouse Inside!";
});

hoverBox.addEventListener("mouseout", function () {
  hoverBox.style.backgroundColor = "lightblue";
  hoverBox.textContent = "Hover over me";
});


// =====================
// STEP 4.7 FOCUS / BLUR
// =====================

textInput.addEventListener("focus", function () {
  textInput.style.border = "2px solid green";
});

textInput.addEventListener("blur", function () {
  textInput.style.border = "1px solid #ccc";
});
