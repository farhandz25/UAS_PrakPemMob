export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

export function validateLoginForm(values) {
  const errors = {};

  if (!values.email.trim()) {
    errors.email = 'Email wajib diisi.';
  }

  if (!values.password.trim()) {
    errors.password = 'Password wajib diisi.';
  }

  return errors;
}

export function validateRegisterForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Nama wajib diisi.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email wajib diisi.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Format email tidak valid.';
  }

  if (!values.password) {
    errors.password = 'Password wajib diisi.';
  } else if (values.password.length < 6) {
    errors.password = 'Password minimal 6 karakter.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Konfirmasi password wajib diisi.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Konfirmasi password tidak sama.';
  }

  return errors;
}
