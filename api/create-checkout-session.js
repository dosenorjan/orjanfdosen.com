
module.exports = async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Metoden er ikke tillatt." });
    }

    try {
        const secretKey = process.env.STRIPE_SECRET_KEY;
        const siteUrl = process.env.SITE_URL;

        if (!secretKey || !siteUrl) {
            return res.status(500).json({
                error: "Betalingsløsningen er ikke ferdig konfigurert."
            });
        }

        const {
            amount,
            frequency,
            donor_name,
            donor_email
        } = req.body || {};

        const kroner = Number(amount);
        const name = String(donor_name || "").trim();
        const email = String(donor_email || "").trim();

        if (
            !Number.isSafeInteger(kroner) ||
            kroner < 50 ||
            kroner > 10000000
        ) {
            return res.status(400).json({
                error: "Beløpet må være minst 50 kroner."
            });
        }

        if (!["once", "monthly", "yearly"].includes(frequency)) {
            return res.status(400).json({
                error: "Ugyldig betalingsfrekvens."
            });
        }

        if (!name || name.length > 200) {
            return res.status(400).json({
                error: "Skriv inn navnet ditt."
            });
        }

        if (
            email.length > 254 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            return res.status(400).json({
                error: "Skriv inn en gyldig e-postadresse."
            });
        }

        const baseUrl = siteUrl.replace(/\/+$/, "");
        const params = new URLSearchParams();

        params.append(
            "mode",
            frequency === "once" ? "payment" : "subscription"
        );

        params.append("success_url", `${baseUrl}/donasjoner.html?status=success`);
        params.append("cancel_url", `${baseUrl}/donasjoner.html?status=cancelled`);

        params.append("customer_email", email);

        params.append("line_items[0][quantity]", "1");
        params.append("line_items[0][price_data][currency]", "nok");
        params.append("line_items[0][price_data][unit_amount]", String(kroner * 100));
        params.append(
            "line_items[0][price_data][product_data][name]",
            "Donasjon til Ørjan F. Døsen"
        );

        if (frequency === "monthly" || frequency === "yearly") {
            params.append(
                "line_items[0][price_data][recurring][interval]",
                frequency === "monthly" ? "month" : "year"
            );

            params.append("subscription_data[metadata][donor_name]", name);
            params.append("subscription_data[metadata][donor_email]", email);
        } else {
            params.append("customer_creation", "always");
            params.append("payment_intent_data[metadata][donor_name]", name);
            params.append("payment_intent_data[metadata][donor_email]", email);
        }

        params.append("metadata[donor_name]", name);
        params.append("metadata[donor_email]", email);
        params.append("metadata[frequency]", frequency);

        const stripeResponse = await fetch(
            "https://api.stripe.com/v1/checkout/sessions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${secretKey}`,
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: params
            }
        );

        const session = await stripeResponse.json();

        console.log("Stripe livemode:", session.livemode);

        if (!stripeResponse.ok) {
            console.error("Stripe-feil:", session.error?.message);

            return res.status(400).json({
                error: "Stripe kunne ikke opprette betalingen. Prøv igjen."
            });
        }

        return res.status(200).json({
            url: session.url
        });

    } catch (error) {
        console.error("Checkout-feil:", error.message);

        return res.status(500).json({
            error: "Noe gikk galt. Prøv igjen senere."
        });
    }
};
