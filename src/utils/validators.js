// Vài hàm kiểm tra dữ liệu nhập đơn giản, dùng chung cho các form.

export function isEmail(value) {
  // Kiểm tra định dạng email cơ bản: có ký tự @ và tên miền
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isPhone(value) {
  // Số điện thoại VN: 10-11 chữ số
  return /^\d{10,11}$/.test(value.trim());
}

export function isEmpty(value) {
  return !value || !value.trim();
}
