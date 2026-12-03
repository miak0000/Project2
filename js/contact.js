// PART E: CONTACT FORM VALIDATION (contact.html)
const form = document.querySelector("#contactForm");
// - On submit: preventDefault, check every required field.
const messages = {
  firstName: { missing: "Please enter your first name." },
  lastName: { missing: "Please enter your last name." },
  email: {
    missing: "Please enter your email address.",
    invalid: "Enter a valid email address, like name@example.com."
  },
  topic: { missing: "Please choose a topic." },
  message: {
    missing: "Please write a message.",
    short: "Please write at least 10 characters so we can help you."
  },
  consent: { missing: "Please tick the box to agree to be contacted." }
};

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
  const text = messages[input.id];
  const isEmpty = input.type === "checkbox"
    ? !input.checked
    : input.value.trim() === "";
  if (isEmpty) {
    showError(input, text.missing);
    return false;
  }
  if (input.validity.typeMismatch) {
    showError(input, text.invalid);
    return false;
  }
  if (input.minLength > 0 && input.value.trim().length < input.minLength) {
    showError(input, text.short);
    return false;
  }
  return true;
}

// - On submit: preventDefault, check every required field.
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
  const firstName = document.querySelector("#firstName");
  const confirmBox = document.querySelector("#confirmBox");
  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! We will reply soon.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});

// - Clear errors as the visitor corrects a field (input event).
form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});

// - Live character counter under the message box (input event).
const messageBox = document.querySelector("#message");
const messageCount = document.querySelector("#messageCount");
messageBox.addEventListener("input", () => {
  messageCount.textContent = `${messageBox.value.length} / 500 characters`;
});