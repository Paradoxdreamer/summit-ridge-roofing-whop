import { Whop } from "@whop/sdk";
import { company, plans } from "../config";

export async function invoiceFinalBalance(input: {
  memberId: string;
  paymentMethodId?: string;
  amount: number;
  label: string;
  chargeAutomatically?: boolean;
}) {
  const whop = new Whop({ apiKey: process.env.WHOP_API_KEY! });
  return whop.invoices.create({
    company_id: company.accountId,
    member_id: input.memberId,
    product_id: plans.deposit.productId,
    collection_method: input.chargeAutomatically ? "charge_automatically" : "send_invoice",
    payment_method_id: input.paymentMethodId,
    plan: {
      plan_type: "one_time",
      currency: "usd",
      initial_price: input.amount,
    },
    line_items: [{ label: input.label, unit_price: input.amount, quantity: 1 }],
  });
}
