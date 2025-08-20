const ValidatePassword = (password) => {
  // Check if password is at least 6 characters long
  if (password.length < 6) {
    return false;
  }

  // Check if password contains at least one uppercase letter
  const hasUpperCase = /[A-Z]/.test(password);
  if (!hasUpperCase) {
    return false;
  }

  // Check if password contains at least one lowercase letter
  const hasLowerCase = /[a-z]/.test(password);
  if (!hasLowerCase) {
    return false;
  }

  // Check if password contains at least one digit
  const hasDigit = /\d/.test(password);
  if (!hasDigit) {
    return false;
  }

  // Check if password contains at least one special character
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  if (!hasSpecialChar) {
    return false;
  }

  return true;
};

export default ValidatePassword;
