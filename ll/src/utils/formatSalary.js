const formatSalary = salary => {
  return `₹${Number(salary).toLocaleString(
    "en-IN"
  )}`;
};

export default formatSalary;