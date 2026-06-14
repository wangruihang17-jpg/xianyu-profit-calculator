const fieldIds = [
  "salePrice",
  "purchaseCost",
  "shippingCost",
  "platformRate",
  "lossCost",
  "monthlySales",
];

const fields = Object.fromEntries(
  fieldIds.map((id) => [id, document.getElementById(id)])
);

const output = {
  netProfit: document.getElementById("netProfit"),
  profitMargin: document.getElementById("profitMargin"),
  platformFee: document.getElementById("platformFee"),
  monthlyProfit: document.getElementById("monthlyProfit"),
  breakEvenPrice: document.getElementById("breakEvenPrice"),
  advice: document.getElementById("advice"),
};

function valueOf(field) {
  return Math.max(0, Number.parseFloat(field.value) || 0);
}

function money(value) {
  return `¥${value.toFixed(2)}`;
}

function calculate() {
  const salePrice = valueOf(fields.salePrice);
  const purchaseCost = valueOf(fields.purchaseCost);
  const shippingCost = valueOf(fields.shippingCost);
  const platformRate = Math.min(100, valueOf(fields.platformRate)) / 100;
  const lossCost = valueOf(fields.lossCost);
  const monthlySales = Math.floor(valueOf(fields.monthlySales));

  const fixedCosts = purchaseCost + shippingCost + lossCost;
  const platformFee = salePrice * platformRate;
  const netProfit = salePrice - fixedCosts - platformFee;
  const profitMargin = salePrice > 0 ? (netProfit / salePrice) * 100 : 0;
  const breakEvenPrice =
    platformRate < 1 ? fixedCosts / (1 - platformRate) : Number.POSITIVE_INFINITY;

  output.netProfit.textContent = money(netProfit);
  output.netProfit.style.color = netProfit < 0 ? "#a61b1b" : "";
  output.profitMargin.textContent = `${profitMargin.toFixed(2)}%`;
  output.platformFee.textContent = money(platformFee);
  output.monthlyProfit.textContent = money(netProfit * monthlySales);
  output.breakEvenPrice.textContent = Number.isFinite(breakEvenPrice)
    ? money(breakEvenPrice)
    : "无法保本";

  if (netProfit < 0) {
    output.advice.textContent = "这单会亏钱，建议提高售价或降低进货与履约成本。";
  } else if (profitMargin < 15) {
    output.advice.textContent = "利润偏薄，遇到退货或议价就容易亏损。";
  } else if (profitMargin < 30) {
    output.advice.textContent = "利润尚可，建议先少量测试成交率和售后成本。";
  } else {
    output.advice.textContent = "利润空间不错，可以小批量测试市场。";
  }
}

fieldIds.forEach((id) => fields[id].addEventListener("input", calculate));
calculate();
