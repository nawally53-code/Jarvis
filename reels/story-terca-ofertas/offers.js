// Device offers (screenshot price + R$ 200), installments = total / 12
const ADD = 200;
const OFFERS = [
  { img: "g47", nm: "Moto G47", gb: "128GB", plan: "Controle 20GB", price: 1099 },
  { img: "a07", nm: "Galaxy A07", gb: "128GB", plan: "Controle 20GB", price: 999 },
  { img: "a17", nm: "Galaxy A17", gb: "128GB", plan: "Controle 20GB", price: 1299 },
  { img: "g67", nm: "Moto G67", gb: "256GB", plan: "Multi 50GB", price: 1240, was: 1399 },
  { img: "g77", nm: "Moto G77", gb: "256GB", plan: "Multi 50GB", price: 1499 },
].map(o => ({ ...o, total: o.price + ADD, was: o.was ? o.was + ADD : null }));
const brl = v => v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const int = v => v.toLocaleString("pt-BR");
OFFERS.forEach(o => { o.inst = brl(o.total / 12); });
