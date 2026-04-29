const nameInput = document.getElementById("name-input");
const numberInput = document.getElementById("number-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");
const cvcInput = document.getElementById("cvc-input");

const cardName = document.getElementById("card-name");
const cardNumber = document.getElementById("card-number");
const cardExp = document.getElementById("card-exp");
const cardCvc = document.getElementById("card-cvc");
const form = document.getElementById("card-form");
const thankYou = document.getElementById("thank-you");
const continueBtn = document.getElementById("continue-btn");



nameInput.addEventListener("input", () => {
  cardName.textContent = nameInput.value || "JANE APPLESEED";
});


numberInput.addEventListener("input", () => {
  cardNumber.textContent = numberInput.value || "0000 0000 0000 0000";
});

function updateExpiry() {
  const month = monthInput.value || "00";
  const year = yearInput.value || "00";
  cardExp.textContent = `${month}/${year}`;
}

monthInput.addEventListener("input", updateExpiry);
yearInput.addEventListener("input", updateExpiry);

cvcInput.addEventListener("input", () => {
  cardCvc.textContent = cvcInput.value || "000";
}); 




form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload

  form.classList.add("hidden");
  thankYou.classList.remove("hidden");
});



continueBtn.addEventListener("click", () => {
  form.classList.remove("hidden");
  thankYou.classList.add("hidden");

  form.reset();
});