import { company, plans, track } from "../config";

export function Home() {
  return (
    <main>
      <header>
        <p>{company.city}</p>
        <h1>{company.name}</h1>
        <p>{company.tagline}</p>
        <a href="#estimate">Request an estimate</a>
      </header>

      <section id="services">
        <h2>Services</h2>
        <article onClick={() => track("service_viewed", { service: "repair" })}>
          <h3>Repair</h3>
          <p>Emergency leak stop. Flat rate {plans.repair.price}.</p>
          <a href={plans.repair.url} onClick={() => track("deposit_started", { sku: "repair" })}>Pay {plans.repair.price}</a>
        </article>
        <article onClick={() => track("service_viewed", { service: "replacement" })}>
          <h3>Replacement</h3>
          <p>Full tear-off. Deposit {plans.deposit.price}, card stored for the balance invoice.</p>
          <a href={plans.deposit.url} onClick={() => track("deposit_started", { sku: "deposit" })}>Pay deposit</a>
        </article>
        <article onClick={() => track("service_viewed", { service: "inspection" })}>
          <h3>Inspection</h3>
          <p>On-site report. {plans.inspection.price}.</p>
          <a href={plans.inspection.url}>Book inspection</a>
        </article>
      </section>

      <section id="area">
        <h2>Service area</h2>
        <ul>{company.serviceArea.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>

      <section id="financing">
        <h2>Financing</h2>
        <p>Checkout runs on Whop Payment Elements. Approved merchants get Klarna, Splitit, Afterpay automatically. Apple Pay and Google Pay ride ExpressCheckoutElement.</p>
      </section>

      <section id="reviews">
        <h2>Reviews</h2>
        <blockquote>“They replaced the south slope in one day and invoiced the balance to the card from the deposit.” — M. Alvarez, Round Rock</blockquote>
        <blockquote>“Inspection report was clear. No scare tactics.” — J. Patel, Cedar Park</blockquote>
      </section>

      <section id="estimate">
        <h2>Request an estimate</h2>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.currentTarget) as any);
            await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
            track("estimate_requested", { service: data.service });
          }}
        >
          <input name="name" required placeholder="Name" />
          <input name="email" type="email" required placeholder="Email" />
          <input name="phone" placeholder="Phone" />
          <input name="address" required placeholder="Property address" />
          <select name="service">
            <option>Inspection</option>
            <option>Repair</option>
            <option>Replacement</option>
          </select>
          <button type="submit">Send estimate request</button>
        </form>
      </section>

      <section id="checkout">
        <h2>Pay with Whop Elements</h2>
        <p>Mount CheckoutElement or PaymentElement + ExpressCheckoutElement + BrandingElement against the plan IDs in config.ts. Do not use a custom card form.</p>
      </section>
    </main>
  );
}
