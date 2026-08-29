export const company = {
  name: "Summit Ridge Roofing",
  tagline: "Repair. Replace. Inspect. Texas roofs that stay dry.",
  phone: "(512) 555-0148",
  email: "hello@summitridgeroofing.example",
  city: "Austin, TX",
  serviceArea: ["Austin", "Round Rock", "Cedar Park", "Pflugerville", "Georgetown"],
  accountId: "biz_YcWXXRciHgLrZz",
  productId: "prod_s0gpmxAyBte5H",
};

export const plans = {
  inspection: {
    id: "plan_ngc407u0bHnQ3",
    productId: "prod_s0gpmxAyBte5H",
    price: 149,
    checkoutId: "ch_ZLpNn8Zgpt2x5FU",
    url: "https://whop.com/checkout/ch_ZLpNn8Zgpt2x5FU/",
    label: "Roof inspection",
  },
  deposit: {
    id: "plan_I84nEkokIYngH",
    productId: "prod_j1wehhDVLeY6r",
    price: 500,
    checkoutId: "ch_5mTunrvxP2N7TbL",
    url: "https://whop.com/checkout/ch_5mTunrvxP2N7TbL/",
    setupUrl: "https://whop.com/checkout/ch_l9QhFgtrNoMSAT5/",
    label: "Project deposit",
  },
  repair: {
    id: "plan_IWwKDxgK6QB3d",
    productId: "prod_usA17upUAr2d1",
    price: 899,
    checkoutId: "ch_frG5H1ea8L1VyJX",
    url: "https://whop.com/checkout/ch_frG5H1ea8L1VyJX/",
    label: "Emergency leak repair",
  },
};

export function track(name: string, props?: Record<string, unknown>) {
  if (typeof window !== "undefined" && (window as any).whop?.track) {
    (window as any).whop.track(name, props);
  }
}
