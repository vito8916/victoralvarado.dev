---
title: "BPFairValue"
description: "Subscription platform for options traders: fair value prices, premarket levels of interest, a screener and market insights. I designed and built it end to end, from brief to launch in four months."
excerpt: "A subscription platform for options traders, taken from a client brief to a paid launch in four months. I designed and built the whole product."
outcome: "Brief to paid launch in four months, then 600 subscribers, with about 30% of visitors signing up."
publishDate: 2026-04-19
updatedDate: 2026-12-08
status: "on-hold"
featured: true
featuredOrder: 3
draft: false

client: "BPFairValue"
company: "NSPROS"
industry: "Fintech / Options trading"
engagementType: "full-time"
timeline: "Feb 2025 – On hold"
myRole: "Senior Software Engineer"
responsibilities:
  - "Designed and built the whole product: marketing site, trading tools, accounts and subscriptions."
  - "Turned the product owner's trading methodology into screens traders can scan in seconds."
  - "Chose Stripe's hosted checkout over a custom payment form, and defended the decision."
team:
  - "Alec: product owner and trading methodology"
  - "Victor Alvarado: design and engineering"
  - "Juan: CEO of NSPROS"

stack:
  - "Next.js"
  - "TypeScript"
  - "Tailwind CSS"
  - "SWR"
  - "Supabase"
  - "Stripe Checkout"
  - "AWS Amplify"
platforms:
  - "Web"

links:
  live: "https://bpfairvalue.com/"

tags:
  - "SaaS"
  - "Fintech"
  - "Subscriptions"
  - "Real-time data"
  - "Client work"
categories:
  - "Case Study"

metrics:
  - label: "Brief to paid launch"
    value: "4 months"
  - label: "Subscribers"
    value: "600"
  - label: "Visitors who sign up"
    value: "~30%"
  - label: "Lighthouse (landing)"
    value: "100 / 100 / 100 / 93"
    note: "Performance, Best Practices and SEO at 100; Accessibility at 93."

journey:
  - stage: "Brief"
    date: "Feb 2025"
    detail: "Juan, CEO of NSPROS, brought the project to our team. Alec, the product owner, had the trading methodology and wanted to turn it into a product for options traders."
  - stage: "Shaping the product"
    date: "Feb – Apr 2025"
    detail: "Worked with Alec to understand what traders needed, how the calculations worked and how to handle options and fair values. Then I designed and built the product."
  - stage: "Beta"
    date: "May 7, 2025"
    detail: "Opened the beta with the fair value tool, premarket levels of interest, the screener and subscriptions through Stripe."
  - stage: "Launch"
    date: "Jun 7, 2025"
    detail: "Public launch with paid plans. The platform grew to 600 subscribers, and about 30% of visitors signed up."
  - stage: "On hold"
    date: "Now"
    detail: "The project is paused while the business restructures."

coverImage: "../../assets/images/projects/bpfv/landing-page.png"
gallery:
  - "../../assets/images/projects/bpfv/fair-value-tool.png"
  - "../../assets/images/projects/bpfv/screener-tool.png"
  - "../../assets/images/projects/bpfv/atr-tool.png"
  - "../../assets/images/projects/bpfv/tools.png"
ogImage: "../../assets/images/projects/bpfv/landing-page.png"
canonical: "https://bpfairvalue.com/"

confidentiality: "How the fair value model works is the client's and is left out."
locale: "en"
readingTime: "5 min"
---

# Fair value for options, built into a product traders pay for.

[**BPFairValue**](https://bpfairvalue.com/) is a **subscription platform for options traders**. It shows what an option should be worth according to a **proprietary fair value model**, so traders can spot contracts priced too high or too low. Around that core it adds **premarket levels of interest**, a **screener** for mispriced contracts and **market insights**.

I built it as a **Senior Software Engineer at NSPROS**, and I was the only engineer. I **designed and built the whole product**: the marketing site, the trading tools, accounts and subscriptions. It went from brief to a paid launch in **four months** and grew to **600 subscribers**.

![The BPFairValue landing page](../../assets/images/projects/bpfv/landing-page.png)

## How it started

In **February 2025**, Juan, the CEO of NSPROS, brought the project to our team. **Alec**, the product owner, had the trading methodology: the formulas and the logic behind the fair value of an option. What he needed was a product people would pay for.

The team was just the two of us. Alec knew the trading side, and I owned the product, design and engineering. Before I designed a single screen, we worked through what traders needed, how the calculations worked, and how to handle options and fair values correctly. I had to understand the domain well enough to make good product decisions on my own.

*How the model works is the client's, so it's left out of this case study.*

## The problem

Options traders have plenty of charts and opinions, but few repeatable answers to a simple question: **what should this contract be worth right now?** A product that answers it has to:

- Show fair values that are **fresh**. A price from a few minutes ago is useless during market hours.
- Make dense data **easy to scan**, so a trader can find what matters in seconds instead of reading a spreadsheet.
- **Earn trust quickly**, because people are paying for numbers they'll trade on.
- Let people **subscribe without friction**.

## What I built

- **Marketing site** that explains the product, shows performance stats and leads to pricing. About **30% of visitors sign up**.
- **Fair value tool:** pick a symbol and see its option chain with the fair value next to the market price.
- **Premarket levels of interest:** support and resistance levels to plan around before the market opens.
- **Screener:** a list of contracts where the market price is far from the fair value.
- **Analysis tools and market insights,** plus a blog for education.
- **Accounts and subscriptions** with Supabase Auth and Stripe.

<div class="article-two-up" role="group" aria-label="BPFairValue tools">
<figure>

![BPFairValue fair value tool with an option chain](../../assets/images/projects/bpfv/fair-value-tool.png)

<figcaption>Fair value tool: the option chain with fair values next to market prices.</figcaption>
</figure>
<figure>

![BPFairValue stock screener](../../assets/images/projects/bpfv/screener-tool.png)

<figcaption>Screener: contracts priced furthest from their fair value.</figcaption>
</figure>
</div>

<div class="article-two-up" role="group" aria-label="More BPFairValue tools">
<figure>

![BPFairValue average true range chart](../../assets/images/projects/bpfv/atr-tool.png)

<figcaption>Analysis tools, like average true range.</figcaption>
</figure>
<figure>

![BPFairValue tools overview](../../assets/images/projects/bpfv/tools.png)

<figcaption>Every tool in one place.</figcaption>
</figure>
</div>

## The hardest problem: data that stays live

The fair values come from a separate service: an external API that runs the model. The web app's job is to show those values **as they change**, refreshing every second during market hours.

The problem was that **Next.js caches requests and data by default**. That's great for most pages, but for live prices it meant traders could be looking at stale fair values without knowing it.

I moved the live data to the client with **SWR**. It fetches fresh values on an interval, while the rest of the site keeps Next.js caching for speed. Traders can choose how often values refresh: **every 1, 10, 20 or 30 seconds**. One second is the default, and a slower interval helps on weak connections.

## The decision I had to defend: Stripe's hosted checkout

For payments, I chose **Stripe's hosted checkout**. The partners questioned it heavily: they wanted a custom, branded payment form.

I argued that hosted checkout was the **fastest, easiest and most secure** option, and the industry standard. Stripe handles card security, compliance and payment methods. A custom form would have taken longer to build and made us responsible for much more.

A few days later, another platform we manage proved the point. It used Paid Memberships Pro on WordPress with a custom checkout, and an update **forced it to switch to Stripe's hosted checkout**. That was when the partners understood the decision and agreed it was the right one.

## Tech stack

| Layer | Choices |
|-------|---------|
| Web app and marketing site | **Next.js**, **TypeScript**, **Tailwind CSS** |
| Live data | **SWR**, from an external fair value API |
| Database and auth | **Supabase** |
| Payments | **Stripe** hosted checkout and subscriptions |
| Hosting | **AWS Amplify** |

## Team

- **Alec**: product owner. Brought the trading methodology and shaped the product with me.
- **Victor Alvarado**: design and engineering, end to end.
- **Juan**: CEO of NSPROS. Brought the project.

## Results

- **Brief to beta in three months** (May 7, 2025) and to a **paid launch in four** (June 7, 2025).
- **600 subscribers** in total.
- **About 30% of visitors sign up.**
- **Lighthouse 100** for performance, best practices and SEO on the landing page, and 93 for accessibility.

## Where it is now

The project is **on hold** while the business restructures.

## What I learned

Building for a domain I didn't know taught me to learn the problem before designing anything. The weeks with Alec on formulas and options made every later decision faster.

It also taught me to defend a technical decision with reasons, not preferences. Hosted checkout wasn't the exciting choice, but it was the right one, and it took an outside event for everyone to see it.
