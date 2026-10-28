---
title: "Payment Gateways in the UAE, Saudi Arabia and Kuwait"
description: "How a website takes payments in the UAE, Saudi Arabia and Kuwait: Jaywan, mada and KNET, licensed gateways, Stripe and Shopify Payments, fees and Apple Pay."
date: "2026-10-28"
category: "websites-and-ecommerce"
tags: ["payment-gateway", "ecommerce", "uae", "saudi-arabia", "kuwait", "checkout"]
keyword: "payment gateway in uae"
author: "althameem-ali"
cover: { from: "#1f48ff", to: "#8fa8ff", motif: "prism" }
services: ["ecommerce-development", "web-development"]
industries: []
---

> **Quick answer:** In the UAE a website can use a gateway licensed by the Central Bank of the UAE, and Stripe and Shopify Payments both serve UAE businesses. In Saudi Arabia the checkout should take mada cards, through a gateway licensed by the Saudi Central Bank (SAMA). In Kuwait it should take KNET, which opens on KNET's own hosted page and charges only in dinars. Stripe and Shopify Payments do not list Saudi Arabia or Kuwait, so stores there use a local gateway. Connecting the gateway is part of our [e-commerce development](/services/ecommerce-development) work.

This is a comparison by country, not a ranking. We take no commission from any gateway and recommend none over another; what follows is what each provider and regulator says, with the date we read it.

## Which payment gateways can a UAE website use?

Any provider licensed by the Central Bank of the UAE (CBUAE) for retail payment services, or a bank's own gateway. A few examples of what licensed providers publish about themselves:

- **Checkout.com.** Its certificates page says Checkout MENA FZ-LLC is licensed by the Central Bank of the UAE as a provider of Retail Payment Services and is listed on the CBUAE register ([Checkout.com, licences and certificates](https://www.checkout.com/legal/certificates), read 28 Oct 2026).
- **Adyen.** Adyen MEA FZ-LLC says it holds a Retail Payment Services Licence (Category II) and points readers to the CBUAE register of financial service providers to check its status ([Adyen, EMEA licences](https://www.adyen.com/en_AE/licenses/emea), read 28 Oct 2026).
- **Network International.** Its N-Genius Online gateway offers hosted payment pages, a web SDK and a direct API, takes Apple Pay, Samsung Pay and Google Pay, and supports pay-by-link ([WooCommerce, N-Genius Online by Network International](https://woocommerce.com/document/ngenius), read 28 Oct 2026).
- **Stripe and Shopify Payments.** Both serve UAE businesses; more on them below.

The newer piece is **Jaywan**, the UAE's own card scheme. Gulf News reported in July 2026 that residents can now get Jaywan cards from banks, licensed financial institutions and exchange houses, with cards rolling out in phases, and that Jaywan is run by Al Etihad Payments, a subsidiary of the Central Bank. Network International has added Jaywan to its e-commerce gateway. Jaywan-only cards work mainly inside the UAE, while co-badged cards carry an international network as well ([Gulf News, The UAE rolls out Jaywan](https://gulfnews.com/business/banking/uae-rolls-out-jaywan-the-first-national-payment-card-banks-launch-new-schemes-1.500614102), updated 20 Jul 2026, read 28 Oct 2026). For a UAE store, the question to ask any gateway is simple: do you accept Jaywan cards online today, and from what date?

## Which gateways work for a Saudi store, and why does mada come first?

Because it is the network Saudi bank cards run on. mada is the Saudi Payments Network, owned by SAMA, and SAMA requires all banks in Saudi Arabia to issue cards that are compatible with it; its e-commerce service started in 2018 ([Wikipedia, Saudi Payments Network](https://en.wikipedia.org/wiki/Saudi_Payments_Network), read 28 Oct 2026). A Saudi checkout that takes Visa and Mastercard but not mada risks turning local cards away at the last step.

The gateway must be licensed by SAMA. Examples:

| Provider | What it says about itself | Source (read 28 Oct 2026) |
|---|---|---|
| Moyasar | Under the control and supervision of the Saudi Central Bank; takes mada, Visa, Mastercard, American Express, Apple Pay, Samsung Pay and STC Pay | [Moyasar](https://moyasar.com/en/) |
| HyperPay | SAMA licensed its Saudi company on 31 December 2024 to provide payment services through e-wallets | [Argaam, SAMA licenses HyperPay](https://www.argaam.com/en/article/articledetail/id/1779540) |
| Tamara (pay later) | Operates under the supervision and control of SAMA, licence No. 95/A Sh/202502 | [Tamara, Saudi Arabia](https://tamara.co/en-SA) |

Sharikat Mubasher reported in May 2026 that a new licence for e-wallet payments brought the number of licensed payment companies in Saudi Arabia to 32 ([Sharikat Mubasher, SAMA licenses Lite Advanced Financial](https://en.sharikatmubasher.com/news/article/21548822/sama-licenses-lite-advanced-financial-to-boost-saudi-payments-sector?lang=en), 5 May 2026, read 28 Oct 2026). Rather than trust a count, check the name on [SAMA's list of licensed payment service providers](https://www.sama.gov.sa/en-US/LicenseEntities/Pages/Licensed_Payment_Service_Providers_companies.aspx) before you sign.

The rest of a Saudi build is on our [website development page for Saudi Arabia](/website-development-company-saudi-arabia).

## How does KNET work on a Kuwait website?

KNET is Kuwait's shared card network, and it behaves differently from a normal card form. Tap Payments' developer documentation says KNET accepts Kuwaiti dinars only and that redirecting the shopper to KNET's payment page to enter card details is a must ([Tap Payments developer docs, KNET](https://developers.tap.company/docs/knet), read 28 Oct 2026). In practice that means:

- **The checkout is a redirect.** The shopper leaves your site, pays on KNET's page and comes back. Your site needs a success page, a failure page and a cancel page, and it must update the order from the gateway's notification, not only from the shopper's return.
- **Payment links expire.** In Tap's sample response, the transaction URL expires after 30 minutes, so a basket left open needs a fresh link.
- **Totals have three decimals.** The dinar is divided into 1,000 fils ([Wikipedia, Kuwaiti dinar](https://en.wikipedia.org/wiki/Kuwaiti_dinar), read 28 Oct 2026), so a cart built for dirhams or dollars, with two decimals, can round prices wrongly.

The gateway must be registered with the Central Bank of Kuwait (CBK). In April 2024 the CBK added KNET (The Shared Electronic Banking Services Co.) as an e-payment systems operator, and MyFatoorah, Tap Payments, Payzah and Casheer as e-payment service providers ([Central Bank of Kuwait, press release](https://www.cbk.gov.kw/en/cbk-news/announcements-and-press-releases/press-releases/2024/04/202404071100-cbk-adds-5-new-companies-to-e-payment-services-providers-e-money-services), 7 Apr 2024, read 28 Oct 2026).

Kuwait's new digital commerce law makes this a condition of selling online. Kuwait Times reported that Amiri Decree-Law No. 10 of 2026 requires online sellers to use only e-payment providers licensed by the CBK, needs the CBK's prior approval before a fee is added for paying electronically, and enters into force six months after publication in the official gazette ([Kuwait Times, Kuwait issues law regulating e-commerce](https://kuwaittimes.com/article/40244/kuwait/other-news/kuwait-issues-law-regulating-e-commerce/), 23 Feb 2026, read 28 Oct 2026). This is a summary for planning a website, not legal advice; your lawyer should confirm what applies to your business.

Our [Sanbouk concept build](/projects/car-rental-website-kuwait), for a fictional Kuwait car leasing firm (a concept build, not a client; its forms send nothing), has a lease calculator that gives the monthly price, the total and the deposit in dinars: the figures a checkout would then have to collect. More on Kuwait builds is on our [website development page for Kuwait](/website-development-company-kuwait).

## Are Stripe and Shopify Payments available in the Gulf?

In the UAE, yes. In Saudi Arabia and Kuwait, no.

| Country | Stripe | Shopify Payments |
|---|---|---|
| UAE | Listed | Listed |
| Saudi Arabia | Not listed | Not listed |
| Kuwait | Not listed | Not listed |
| Qatar | Not listed | Not listed |
| Bahrain | Not listed | Not listed |
| Oman | Not listed | Not listed |

Sources: [Stripe, global availability](https://stripe.com/global) and [Shopify Help Center, Shopify Payments supported countries](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries), both read 28 Oct 2026. Shopify's page says that if your country is not listed, you need to use a third-party payment provider. So a Shopify store run by a Saudi or Kuwaiti business can still be built on Shopify; it connects a local gateway instead of Shopify Payments. Our [Shopify vs WooCommerce comparison](/blog/shopify-vs-woocommerce-india) sets out how the two platforms differ.

For Qatar and Bahrain, our [Qatar](/website-development-company-qatar) and [Bahrain](/website-development-company-bahrain) pages cover the local payment detail, and the [Dubai page](/website-development-company-dubai) covers the UAE.

## What do Gulf payment gateways charge, and which publish their fees?

Few publish them. Here is what we found on providers' own pages:

| Provider | Published rate | Source |
|---|---|---|
| Stripe (UAE) | 2.9% + AED 1.00 per successful domestic card payment; +1% for international cards; +1% if currency conversion is needed; no setup or monthly fees | [Stripe, pricing (UAE)](https://stripe.com/ae/pricing), read 28 Oct 2026 |
| Ziina (UAE) | 2.6% + AED 1 per payment received; +1.5% for international cards or non-AED currencies | [Ziina Help Center, business fees](https://ziina.com/help-center/12781259-what-are-the-fees-to-use-ziina-business), updated 29 Jun 2026, read 28 Oct 2026 |
| Moyasar (Saudi Arabia) | Not published: its sales team quotes fees based on the business | [Moyasar](https://moyasar.com/en/), read 28 Oct 2026 |
| Tabby and Tamara (pay later) | Not published on the pages we read | [Tabby for business](https://tabby.ai/en-AE/business), [Tamara](https://tamara.co/en-SA), read 28 Oct 2026 |

When a rate is quoted rather than published, ask for it in writing with four things in it: the rate for local cards (Jaywan, mada or KNET) and for international cards, any monthly or set-up fee, how often you are paid out, and what a refund or a chargeback costs. Compare those lines, not the headline percentage. And if you plan to pass the fee on to shoppers in Kuwait, remember that the new law needs the CBK's approval before a store adds a charge for paying electronically.

## How do Apple Pay and buy now, pay later fit in?

Apple lists the UAE, Saudi Arabia, Kuwait, Qatar, Bahrain and Oman as Apple Pay countries ([Apple, Apple Pay countries and regions](https://support.apple.com/en-us/102775), read 28 Oct 2026). For Saudi Arabia, Apple's list of participating providers includes the major banks, stc pay, Hyper Pay, Tabby and Tamara ([Apple, Apple Pay participating banks](https://support.apple.com/en-us/109516), read 28 Oct 2026).

Two technical points decide whether it works:

- **Domain verification.** MyFatoorah's documentation says you must verify your domain to enable Apple Pay ([MyFatoorah docs, Apple Pay](https://docs.myfatoorah.com/docs/apple-pay), read 28 Oct 2026). A staging address and a live address each need it.
- **Kuwait routes Apple Pay through KNET.** Checkout.com's documentation says Apple Pay payments in Kuwait must use the KNET network, with a payment processing certificate set up in the KNET portal and three KNET credentials (a Transportal ID, a Transportal password and an encryption key) requested from your acquirer ([Checkout.com docs, Apple Pay via KNET](https://www.checkout.com/docs/payments/add-payment-methods/apple-pay/apple-pay-via-knet), read 28 Oct 2026).

Buy now, pay later sits beside the gateway as its own contract. Tabby says UAE shoppers can split a purchase into four interest-free payments, or longer plans of up to 12, while the merchant receives the full amount in days ([Tabby for business](https://tabby.ai/en-AE/business), read 28 Oct 2026). Tamara received a restricted finance licence from the Central Bank of the UAE in October 2025 ([Tamara, CBUAE approval](https://tamara.co/en-ae/blog-post/tamara-secures-central-bank-uae-approval), 20 Oct 2025, read 28 Oct 2026), and its UAE site says it is available in stores across Saudi Arabia and the UAE ([Tamara, UAE](https://tamara.co/en-ae), read 28 Oct 2026). On a monthly product, such as the leasing calculator in our [Rawahil concept build](/projects/car-rental-website-riyadh) for a fictional Riyadh car rental firm (a concept build, not a client; its forms send nothing), the business decides whether the deposit, the first month or the whole term goes through the checkout.

## How do you check that a gateway is licensed?

Look the provider's legal name up on the regulator's own register, not on the provider's website alone:

| Country | Regulator | Where to check |
|---|---|---|
| UAE | Central Bank of the UAE | The CBUAE register of financial service providers, Retail Payment Services section |
| Saudi Arabia | Saudi Central Bank (SAMA) | [SAMA, licensed payment service providers](https://www.sama.gov.sa/en-US/LicenseEntities/Pages/Licensed_Payment_Service_Providers_companies.aspx) |
| Kuwait | Central Bank of Kuwait | [CBK, e-payment services](https://www.cbk.gov.kw/en/supervision/e-payment-services), which links to separate lists for e-payment service providers, e-money service providers and e-payment operators |

Two cautions: the brand and the licensed company often have different names, so search the legal name; and a licence in one country does not cover another.

## What does connecting a gateway to your website involve?

This is the part we do. The steps, in the order we run them:

1. **Your business signs with the gateway** in its own name, with its own trade licence or commercial registration and bank account. We never hold client money, and the merchant account, the dashboard and the payouts are yours.
2. **We connect the gateway's hosted page or SDK**, so card details are typed into the gateway's page or its secure fields and never pass through your website's server.
3. **We build the return paths:** success, failure and cancel pages, plus the server-side notification that marks an order paid even if the shopper closes the browser.
4. **We test in sandbox mode** with the gateway's test cards, including a local card (Jaywan, mada or KNET where the gateway supports it) and a declined payment.
5. **We test Apple Pay on a real iPhone** on the live domain before launch, then run one small live payment and refund it.

Every Gulf quote of ours lists the payment gateways the project needs. Our Gulf prices are fixed figures, the same number in dirhams, Qatari riyals and Saudi riyals, never a live conversion of the rupee price. A Shopify store, with up to 50 products set up, starts from AED 12,000 (₹1.2 lakh in India); a custom online store on WooCommerce or a headless build starts from AED 15,000 (₹1.5 lakh); and a custom business website of up to 8 pages starts from AED 8,000, or from KWD 650 in Kuwait. The website care plan starts from AED 500 a month, billed yearly. These are starting prices before GST (18%) in India and before VAT where it applies in the Gulf. Gateway fees are not part of them: you pay those to the gateway directly, and store and app fees are billed at cost, in your name. The full list is on [our pricing page](/pricing).

We are a web team in Calicut, Kerala, and we build for Gulf businesses remotely, over WhatsApp and video calls in your working hours. We have no office, licence or staff in the Gulf.

## Want a checkout that takes local cards?

Tell us the country, the platform you sell on and the gateway you have, or are talking to, and we will tell you what connecting it involves and what we would test before launch. Start with our [e-commerce development](/services/ecommerce-development) page, or [send us the details](/contact).
