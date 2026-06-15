export function validateUsername(username){
    const usernamePattern = /^[a-zA-Z0-9_]{3,30}$/;
    return usernamePattern.test(username);
}

export function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailPattern.test(email);
}

export function validatePassword(password) {
  const passwordPattern = /^(?=.*[0-9])(?=.*[!@#$%^&*\-_]).{8,20}$/;
  return passwordPattern.test(password);
}

export function validateName(name) {
  const namePattern = /^[A-Za-z\s]{3,50}$/;
  return namePattern.test(name);
}

export function validatePhone(phone) {
    const phonePattern = /^\d{10}$/;
    return phonePattern.test(phone);
}