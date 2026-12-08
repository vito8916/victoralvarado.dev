---
title: "Chambitas"
description: "Home-services marketplace for Honduras: verified tradespeople, clear prices, arrival codes and card payment captured only when the job is done. Mobile app, admin dashboard and website, built as CTO."
excerpt: "A home-services marketplace for Honduras, taken from a friend's concept to a mobile app in store review, an admin dashboard and a live waitlist site in four months."
outcome: "Concept to a live waitlist site in four months. 150 people signed up, and the iOS and Android apps are in store review."
publishDate: 2026-12-07
status: "pre-launch"
featured: true
featuredOrder: 1
draft: false

company: "Colmena Technology"
industry: "Home services / Marketplace"
engagementType: "personal"
timeline: "Jun 2026 – Present"
myRole: "Product engineer and CTO"
responsibilities:
  - "Turned the original concept into the MVP and reworked the business model."
  - "Built the iOS and Android app, the admin dashboard and the website."
team:
  - "Victor Alvarado: product engineer and CTO"
  - "Eduardo: business administration, original concept"
  - "Juan: product manager"
  - "Joseph: junior developer"

stack:
  - "React Native"
  - "Expo"
  - "Next.js"
  - "TypeScript"
  - "shadcn/ui"
  - "Supabase"
  - "PostgreSQL"
  - "Edge Functions"
  - "Row Level Security"
  - "Realtime"
  - "ROKI Connect"
platforms:
  - "Mobile (iOS)"
  - "Mobile (Android)"
  - "Admin dashboard"
  - "Web"

links:
  live: "https://chambitashn.com/"

tags:
  - "Marketplace"
  - "Two-sided product"
  - "Business model"
  - "Trust & safety"
  - "Payments"
  - "Honduras"
categories:
  - "Case Study"

metrics:
  - label: "Idea to live site"
    value: "4 months"
  - label: "On the waitlist"
    value: "150"
  - label: "Services in the catalog"
    value: "35"
  - label: "Apps in store review"
    value: "iOS + Android"

journey:
  - stage: "Idea"
    date: "Jun 2026"
    detail: "Eduardo brought me the Chambitas concept: hiring a plumber or electrician in Tegucigalpa still means asking for numbers in WhatsApp groups, with no way to know who is coming or what it will cost."
  - stage: "From concept to MVP"
    date: "Jun 2026"
    detail: "Replaced the subscription model with free sign-up and commissions on both sides, added arrival codes, cut onboarding friction, and scoped the launch to six trades picked by survey."
  - stage: "Build"
    date: "Jul 2026"
    detail: "Started the iOS and Android app (React Native, Expo), the admin dashboard and the website, on Supabase with card payments through ROKI Connect."
  - stage: "Website launch"
    date: "Oct 1, 2026"
    detail: "Launched chambitashn.com to grow the waitlist and onboard tradespeople before the public launch. 150 people have signed up."
  - stage: "Store review"
    date: "Dec 2026"
    detail: "The app is in App Store and Google Play review, ready for the public launch in Tegucigalpa and Comayagüela."

coverImage: "/assets/images/projects/chambitas/cover.png"
gallery:
  - "/assets/images/projects/chambitas/app-client-home.webp"
  - "/assets/images/projects/chambitas/app-job-tracking.webp"
  - "/assets/images/projects/chambitas/app-track-record.webp"
  - "/assets/images/projects/chambitas/admin-dashboard.webp"
ogImage: "/assets/images/projects/chambitas/cover.png"

locale: "en"
---

# Trusted tradespeople, one tap away.

[**Chambitas**](https://chambitashn.com/) is a home-services marketplace for **Tegucigalpa and Comayagüela, Honduras**. Customers book electricians, plumbers, cleaners, painters, gardeners and tutors from their phone. The tradespeople, called *chamberos*, are ID-verified, set their own prices, and get paid through the app.

I'm the product engineer behind Chambitas and the CTO of **Colmena Technology**, the Honduran company that owns it. My friend Eduardo brought me the original concept in June 2026. I turned it into an MVP for the Honduran market, reworked the business model with the team, and built the three products: the mobile app, the admin dashboard and the website.

The website launched on October 1, 2026, four months after the idea, and has 150 people on the waitlist. The iOS and Android apps are in store review.

![Chambitas website, desktop](/assets/images/projects/chambitas/cover.png)

## The problem

In Honduras, hiring someone to fix something at home usually starts in a WhatsApp group: someone shares a number, and you hope for the best.

- **Customers** don't know who is coming to their door, how good they are, or what the final price will be.
- **Tradespeople** have years of experience but no way to prove it. Their work history and income exist only in their heads, so they can't use them to access credit or other benefits.
- **Cash** costs everyone time: customers withdraw it from banks or ATMs, often paying fees and fuel just to pay for a job.

## From concept to MVP

Eduardo's concept came with a full set of mockups. It was a strong starting point, and I used it to decide what the first version needed, what to change, and what could wait.

![Eduardo's original concept mockups: sign-up, role selection and home screens](/assets/images/projects/chambitas/concept-mockups.webp)

### A fairer business model

The original concept charged tradespeople a monthly subscription, plus extra fees for each additional trade and for multiple profiles. That put the whole cost on the people with the fewest resources.

We also considered a **credits** model, where tradespeople buy credits that are used up each time they win a job. I first argued for it, then turned against it: it still put the entire financial burden on the tradesperson while the customer, who usually has more purchasing power, paid nothing.

I replaced both with the model we're launching:

- **Free sign-up, no monthly fee.** Tradespeople can list up to two trades. Multiple profiles aren't allowed for now.
- **Commission on both sides**, with the larger share on the customer: a 10% service fee for customers and an 8% commission for tradespeople, charged only on paid jobs.
- **Card payments in the app**, which also saves customers the trip to the ATM.

The long-term goal is to help tradespeople formalize their work. Every completed job builds a verifiable record of their experience and income, something they've never had.

### Trust without friction

Letting a stranger into your home is the core risk, so trust features had to work without slowing anyone down:

- **Arrival code.** My idea, borrowed from Uber: the customer gives the tradesperson a four-digit code on arrival, confirming the right person showed up. It adds security for both sides at almost no cost to the user.
- **Staged onboarding.** The app asks tradespeople for their DNI and criminal record, but they can create their account first and upload the criminal record later. This keeps sign-up short without dropping the check.
- **Levels.** Juan, our product manager, proposed levels for tradespeople: *Nuevo*, *Oficial*, *Maestro* and *Maestro de Confianza*, earned through completed jobs in each trade. I implemented them.
- **Real reviews.** Only customers who booked and paid for a job can rate it.

### A focused launch

We launched with the six trades that came out on top in a survey: electrical, plumbing, cleaning, painting, gardening and tutoring. We started in Tegucigalpa because the whole team lives there, so we can move around the city and keep close control of the first jobs.

## The app

Customers can hire in two ways: pick a tradesperson directly, or post a job and receive quotes. Every booking shows the full price before the customer confirms.

<div class="article-two-up" role="group" aria-label="Customer screens">
<figure>
<img src="/assets/images/projects/chambitas/app-client-home.webp" alt="Customer home screen with categories and services nearby" loading="lazy" decoding="async" />
<figcaption>Customer home: categories, services nearby and featured tradespeople.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/chambitas/app-service-detail.webp" alt="Service detail with price, duration, tradesperson and availability" loading="lazy" decoding="async" />
<figcaption>Service detail: fixed price, duration, what's included and real availability.</figcaption>
</figure>
</div>

Each job has a live timeline, from request to arrival code to completion, with a chat to coordinate access.

<div class="article-two-up" role="group" aria-label="Job and tradesperson screens">
<figure>
<img src="/assets/images/projects/chambitas/app-job-tracking.webp" alt="Job timeline from request to completion" loading="lazy" decoding="async" />
<figcaption>Job tracking: every step is timestamped.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/chambitas/app-my-services.webp" alt="Tradesperson's list of services with prices and durations" loading="lazy" decoding="async" />
<figcaption>Tradespeople set their own services, prices and durations.</figcaption>
</figure>
</div>

Tradespeople get their own home screen with requests to answer, upcoming jobs and earnings, plus a track record of jobs, levels and income they can share.

<div class="article-two-up" role="group" aria-label="Tradesperson screens">
<figure>
<img src="/assets/images/projects/chambitas/app-chambero-home.webp" alt="Tradesperson home with requests, earnings and upcoming jobs" loading="lazy" decoding="async" />
<figcaption>Tradesperson home: requests, earnings and next jobs.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/chambitas/app-track-record.webp" alt="Track record screen with income, jobs per month and levels" loading="lazy" decoding="async" />
<figcaption>Track record: the verifiable work history they never had.</figcaption>
</figure>
</div>

## Payments

Payments run through **ROKI Connect**. The amount is **authorized when the job is booked** and **captured when the job is marked as completed**, so customers never pay for work that didn't happen. If something goes wrong, the customer reports it from the app and the case is reviewed before the charge is captured. Tradespeople receive payouts to a local bank account.

![Protected payment flow and arrival code](/assets/images/projects/chambitas/pago.png)

## The hardest problem: scheduling

The hardest challenge wasn't technical. It was logistics: setting fair rules for bookings, cancellations and no-shows, and matching the schedules of tradespeople and customers.

- **Booked 24 hours or more ahead**: free cancellation up to 24 hours before the job. Cancelling with less than 24 hours' notice has a cancellation fee.
- **Booked 12 to 24 hours ahead**: the booking can't be cancelled, and the app tells the customer before they book.
- **Immediate availability** ("Ya mismo") is a separate scheduling mode for trades like plumbing and electrical, so customers can book emergency jobs.

## The admin dashboard

The admin dashboard, built with Next.js and shadcn/ui, runs the whole marketplace: the service catalog, users and their DNI and document reviews, bookings and orders, refunds and disputes, payouts, reviews, analytics, the app's home banners and the cities where Chambitas operates.

Each service has its own set of questions and search aliases, so customers find the right service with the words they actually use. The catalog has 35 services, 139 questions and 220 aliases.

![Admin dashboard overview](/assets/images/projects/chambitas/admin-dashboard.webp)

![Admin service catalog](/assets/images/projects/chambitas/admin-services.webp)

## Tech stack

| Layer | Choices |
|-------|---------|
| Mobile app (iOS & Android) | **React Native** with **Expo** |
| Website | **Next.js**, **TypeScript** |
| Admin dashboard | **Next.js**, **shadcn/ui** |
| Backend | **Supabase**: Postgres, Auth, Row Level Security, Edge Functions, database triggers, Realtime for chat, Storage for documents |
| Payments | **ROKI Connect**: authorize on booking, capture on completion |

## Team

- **Victor Alvarado**: product engineer and CTO. Product, architecture, mobile app, admin dashboard and website.
- **Eduardo**: business administration and the original concept.
- **Juan**: product manager. Proposed the tradesperson levels.
- **Joseph**: junior developer.

## Where it is now

- **Live**: the website at [chambitashn.com](https://chambitashn.com/), since October 1, 2026, with 150 people on the waitlist.
- **In review**: the iOS and Android apps, in App Store and Google Play review.
- **Next**: public launch in Tegucigalpa and Comayagüela with six trades. Carpentry, masonry, refrigeration, locksmithing and pest control come after.
