import { Whop } from "@whop/sdk";
import { company } from "../config";

export async function createEstimateLead(input: {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  service?: string;
}) {
  const whop = new Whop({ apiKey: process.env.WHOP_API_KEY! });
  return whop.leads.create({
    company_id: company.accountId,
    product_id: company.productId,
    metadata: input,
    referrer: "https://paratoma-summit-ridge.whop.site/#estimate",
  });
}
