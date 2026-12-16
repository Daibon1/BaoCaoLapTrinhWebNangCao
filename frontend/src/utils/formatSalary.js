const salaryNumber = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });

export function formatSalary({ salaryMin, salaryMax }) {
  const format = (salary) => salaryNumber.format(salary / 1_000_000);
  if (salaryMin && salaryMax) {
    return salaryMin === salaryMax
      ? `${format(salaryMin)} triệu`
      : `${format(salaryMin)}–${format(salaryMax)} triệu`;
  }
  if (salaryMin) return `Từ ${format(salaryMin)} triệu`;
  if (salaryMax) return `Đến ${format(salaryMax)} triệu`;
  return "Thỏa thuận";
}
