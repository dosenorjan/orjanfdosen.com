const crypto = require("crypto");

module.exports.config = {
    api: {
        bodyParser: false
    }
};

async function readRawBody(req) {
    const chunks = [];

    for await (const chunk of req) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }

    return Buffer.concat(chunks);
}

function verifyStripeSignature(rawBody, signatureHeader, secret) {
    if (!signatureHeader || !secret) return false;

    const parts = signatureHeader.split(",").map(part => part.trim());
    const timestampPart = parts.find(part => part.startsWith("t="));
    const signatures = parts
        .filter(part => part.startsWith("v1="))
        .map(part => part.slice(3));

    if (!timestampPart || signatures.length === 0) return false;

    const timestamp = Number(timestampPart.slice(2));
    if (!Number.isFinite(timestamp)) return false;

    const age = Math.abs(Date.now() / 1000 - timestamp);
    if (age > 300) return false;

    const signedPayload = Buffer.concat([
        Buffer.from(timestampPart.slice(2) + "."),
        rawBody
    ]);

    const expected = crypto
        .createHmac("sha256", secret)
        .update(signedPayload)
        .digest();

    return signatures.some(signature => {
        if (!/^[a-f0-9]{64}$/i.test(signature)) return false;

        const received = Buffer.from(signature, "hex");
        return received.length === expected.length &&
            crypto.timingSafeEqual(received, expected);
    });
}

function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function formatAmount(amountInMinorUnits, currency) {
    return new Intl.NumberFormat("nb-NO", {
        style: "currency",
        currency: String(currency || "nok").toUpperCase()
    }).format(Number(amountInMinorUnits || 0) / 100);
}

function formatDate(timestamp) {
    const date = timestamp ? new Date(timestamp * 1000) : new Date();
    return new Intl.DateTimeFormat("nb-NO", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}

async function sendConfirmation({ email, name, amount, currency, frequency, date, reference }) {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
        throw new Error("RESEND_API_KEY mangler.");
    }

    if (!email) {
        throw new Error("Betalingen mangler e-postadresse.");
    }

    const safeName = escapeHtml(name || "giver");
    const safeAmount = escapeHtml(formatAmount(amount, currency));
    const safeFrequency = escapeHtml(frequency);
    const safeDate = escapeHtml(formatDate(date));
    const safeReference = escapeHtml(reference);

    const subject = "Takk for donasjonen til Ørjan F. Døsen";

    const html = `
<!doctype html>
<html lang="no">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${subject}</title>
</head>
<body style="margin:0;padding:32px 16px;background:#f5f2ec;color:#5b2020;font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;">
                    <tr>
                        <td style="padding:24px 0 52px;font-size:14px;">
                            Ørjan F. Døsen
                        </td>
                    </tr>
                    <tr>
                        <td style="border-top:1px solid rgba(91,32,32,.35);border-bottom:1px solid rgba(91,32,32,.35);padding:36px 0;">
                            <h1 style="margin:0 0 24px;font-size:30px;line-height:1.2;font-weight:normal;">Tusen takk for donasjonen!</h1>
                            <p style="margin:0 0 18px;font-size:17px;line-height:1.65;">Hei ${safeName},</p>
                            <p style="margin:0 0 24px;font-size:17px;line-height:1.65;">Betalingen din er mottatt. Bidraget ditt betyr mye for kommende utstillinger, bokproduksjon og kunstneriske ekspedisjoner.</p>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:15px;line-height:1.7;">
                                <tr><td style="padding:8px 0;opacity:.75;">Beløp</td><td align="right" style="padding:8px 0;">${safeAmount}</td></tr>
                                <tr><td style="padding:8px 0;opacity:.75;">Frekvens</td><td align="right" style="padding:8px 0;">${safeFrequency}</td></tr>
                                <tr><td style="padding:8px 0;opacity:.75;">Dato</td><td align="right" style="padding:8px 0;">${safeDate}</td></tr>
                                <tr><td style="padding:8px 0;opacity:.75;">Referanse</td><td align="right" style="padding:8px 0;font-size:12px;">${safeReference}</td></tr>
                            </table>
                            <p style="margin:24px 0 0;font-size:17px;line-height:1.65;">Takk for at du er en del av reisen.</p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:32px 0 12px;font-size:14px;line-height:1.6;">
                            Ørjan F. Døsen<br>
                            <a href="https://orjanfdosen.com" style="color:#5b2020;">orjanfdosen.com</a>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    const text = [
        "Tusen takk for donasjonen!",
        "",
        `Hei ${name || "giver"},`,
        "",
        "Betalingen din er mottatt. Bidraget ditt betyr mye for kommende utstillinger, bokproduksjon og kunstneriske ekspedisjoner.",
        "",
        `Beløp: ${formatAmount(amount, currency)}`,
        `Frekvens: ${frequency}`,
        `Dato: ${formatDate(date)}`,
        `Referanse: ${reference}`,
        "",
        "Takk for at du er en del av reisen.",
        "",
        "Ørjan F. Døsen",
        "https://orjanfdosen.com"
    ].join("\n");

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": `donation-confirmation-${reference}`
        },
        body: JSON.stringify({
            from: "Ørjan F. Døsen <donasjoner_noreply@orjanfdosen.com>",
            to: [email],
            reply_to: "dosenorjan@gmail.com",
            subject,
            html,
            text
        })
    });

    const result = await response.json();

    if (!response.ok) {
        console.error("Resend-feil:", result.message || result.name || response.status);
        throw new Error("Bekreftelseseposten kunne ikke sendes.");
    }

    console.log("Donasjonsbekreftelse sendt:", result.id);
}

async function getSubscription(subscriptionId, stripeKey) {
    if (!subscriptionId) return null;

    const response = await fetch(
        `https://api.stripe.com/v1/subscriptions/${encodeURIComponent(subscriptionId)}`,
        {
            headers: {
                "Authorization": `Bearer ${stripeKey}`
            }
        }
    );

    const subscription = await response.json();

    if (!response.ok) {
        console.error("Kunne ikke hente Stripe-abonnement:", subscription.error?.message);
        throw new Error("Kunne ikke hente abonnementsinformasjon fra Stripe.");
    }

    return subscription;
}

module.exports = async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).send("Method not allowed");
    }

    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const stripeKey = process.env.STRIPE_SECRET_KEY;

    if (!webhookSecret || !stripeKey || !process.env.RESEND_API_KEY) {
        console.error("Webhook mangler en nødvendig miljøvariabel.");
        return res.status(500).send("Webhook is not configured");
    }

    let rawBody;
    try {
        rawBody = await readRawBody(req);
    } catch (error) {
        console.error("Kunne ikke lese webhook-data:", error.message);
        return res.status(400).send("Invalid request body");
    }

    if (!verifyStripeSignature(rawBody, req.headers["stripe-signature"], webhookSecret)) {
        return res.status(400).send("Invalid Stripe signature");
    }

    let event;
    try {
        event = JSON.parse(rawBody.toString("utf8"));
    } catch (error) {
        return res.status(400).send("Invalid JSON");
    }

    try {
        if (
            event.type === "checkout.session.completed" ||
            event.type === "checkout.session.async_payment_succeeded"
        ) {
            const session = event.data.object;

            if (session.mode === "payment" && session.payment_status === "paid") {
                await sendConfirmation({
                    email: session.customer_details?.email || session.customer_email,
                    name: session.metadata?.donor_name || session.customer_details?.name,
                    amount: session.amount_total,
                    currency: session.currency,
                    frequency: "Én gang",
                    date: event.created,
                    reference: session.id
                });
            }
        }

        if (event.type === "invoice.paid") {
            const invoice = event.data.object;
            const subscriptionId =
                (typeof invoice.subscription === "string" && invoice.subscription) ||
                (typeof invoice.subscription === "object" && invoice.subscription?.id) ||
                (typeof invoice.parent?.subscription_details?.subscription === "string" &&
                    invoice.parent.subscription_details.subscription) ||
                (typeof invoice.parent?.subscription_details?.subscription === "object" &&
                    invoice.parent.subscription_details.subscription?.id);

            if (subscriptionId) {
                const subscription = await getSubscription(subscriptionId, stripeKey);
                const interval = subscription?.items?.data?.[0]?.price?.recurring?.interval;
                const frequency = interval === "year" ? "Årlig" : "Månedlig";

                await sendConfirmation({
                    email: invoice.customer_email || subscription?.metadata?.donor_email,
                    name: subscription?.metadata?.donor_name || invoice.customer_name,
                    amount: invoice.amount_paid,
                    currency: invoice.currency,
                    frequency,
                    date: invoice.status_transitions?.paid_at || event.created,
                    reference: invoice.id
                });
            }
        }

        return res.status(200).json({ received: true });
    } catch (error) {
        console.error("Stripe webhook-feil:", error.message);
        return res.status(500).send("Webhook processing failed");
    }
};
