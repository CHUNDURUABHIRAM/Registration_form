document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from submitting

  // Get form values
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  // Error message elements
  let usernameError = document.getElementById("usernameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let successMessage = document.getElementById("successMessage");

  // Clear previous errors
  usernameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  // Validate username
  if (username.length < 3) {
    usernameError.textContent = "Username must be at least 3 characters.";
    isValid = false;
  }

  // Validate email
  if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  // Validate password
  if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  }

  if (isValid) {
    // Show success message
    successMessage.textContent = "Registration successful!";
    
    // Optionally clear form
    document.getElementById("registrationForm").reset();
  }
});
