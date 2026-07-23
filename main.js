const btn = document.querySelector("#btn");
const input = document.querySelector("#input");
const copy = document.querySelector(".fa-copy");
const lengthInput = document.querySelector("#passLength");
let alertContainer = document.querySelector(".alert-container");

btn.addEventListener("click", () => {
  createPassword();
});

// Create Password
function createPassword() {
  const chars =
    "0123456789qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM!@$%^&#*()_+{}[]:<>?";
  let password = "";
  let passLength = Number(lengthInput.value);
  for (let i = 0; i < passLength; i++) {
    let randomNum = Math.floor(Math.random() * chars.length);
    password += chars[randomNum];
  }
  input.value = password;
  if(input.value){
    copy.style.opacity = 1;
  }
}

copy.addEventListener("click", () => {
  copyPassword();
});

// Copy Password
function copyPassword() {
  if (input.value) {
    // تحديد النص كله
    input.select();
    // تحديد النص لو على الموبايل
    input.setSelectionRange(0, 9999);
    // نسخ القيمة إلى الحافظه
    navigator.clipboard.writeText(input.value);
    // ظهور رساله
    alertContainer.classList.remove("active");
    setTimeout(() => {
      alertContainer.classList.add("active");
    }, 2000);
    copy.style.opacity = 0.5;
  } else {
    return;
  }
}
