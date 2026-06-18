const calculateBtn = document.getElementById("calculate-btn");
if (calculateBtn) {
  calculateBtn.addEventListener("click", () => {
    const propertyPrice = Number(
      document.getElementById("property-price").value,
    );

    const downPayment = Number(document.getElementById("down-payment").value);

    const interestRate = Number(document.getElementById("interest-rate").value);

    const loanYears = Number(document.getElementById("loan-years").value);

    const loanAmount = propertyPrice - downPayment;

    const totalMonths = loanYears * 12;

    const monthlyInterest = interestRate / 100 / 12;

    const monthlyPayment =
      (loanAmount *
        monthlyInterest *
        Math.pow(1 + monthlyInterest, totalMonths)) /
      (Math.pow(1 + monthlyInterest, totalMonths) - 1);

    document.getElementById("monthly-payment").textContent =
      "Monthly Payment: ₦" + monthlyPayment.toFixed(2);
  });
}
