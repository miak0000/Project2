// Campus Cafe: contact.js runs on contact.html only.
// It checks the form, shows our own error messages, shows a thank-you message,
// and counts the characters in the message box.

const form = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const confirmBox = document.querySelector("#confirmBox");
const messageBox = document.querySelector("#message");
const messageCount = document.querySelector("#messageCount")

// - Show a specific message in the feedback div and add is-invalid.
function showError(input, message) {
  input.classList.add("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = message;
}
// Remove the error message and the invalid style from a field.
function clearError(input) {
  input.classList.remove("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}
// Check one field. Returns true if it is fine, false if an error was shown.
function checkField(input) {
    clearError(input);
    if (input.validity.valueMissing) {
        showError(input, input.type === "checkbox" ? "Please tick this box to agree to be contacted." : "This field is required.");
        return false;
    }
    if (input.validity.typeMismatch) {
        showError(input, "Enter a valid email address, like name@example.com.");
        return false;
    }
    if (input.validity.tooShort) {
        showError(input, `Please write at least ${input.minLength} characters.`);
        return false;
    }
  return true;
}

// Show how many characters are in the message box (FEATURE: live character counter).
function updateCount() {
  const length = messageBox.value.length;
  messageCount.textContent = `${length} / 500 characters`;
  messageCount.classList.toggle("is-near-limit", length > 450);
}

// On submit: stop the page reload, check every required field, then thank the visitor.
form.addEventListener("submit", event => {
    event.preventDefault();
    let allGood = true;
    form.querySelectorAll("[required]").forEach(field => {
        if (!checkField(field)) allGood = false;
    });

  // - Move focus to the first invalid field.
  if (!allGood) {
    form.querySelector(".is-invalid").focus();
    return;
  }

  // - When valid: show "Thanks, <first name>! ..." in #confirmBox using
  //   textContent, remove d-none, and reset the form. No alert().
  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! We will reply soon.`;
  confirmBox.classList.remove("d-none");
  form.reset();
  updateCount();
});

// - Clear errors as the visitor corrects a field (input event).
form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});

// Update the character counter on every key in the message box.
messageBox.addEventListener("input", updateCount);