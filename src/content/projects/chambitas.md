---
title: "Chambitas"
description: "Home-services marketplace for Honduras: verified tradespeople, clear prices, arrival codes and card payment charged only when the job is done. Mobile app, admin dashboard and waitlist site, built as CTO."
excerpt: "A home-services marketplace for Honduras, taken from a friend's concept to a built mobile app, admin dashboard and live waitlist site in four months."
publishDate: 2026-12-07
status: "pre-launch"
featured: true
draft: false

industry: "Home services / Marketplace"
company: "Colmena Technology"
engagementType: "personal"
timeline: "Jun 2026 – Present"
myRole: "Product engineer and CTO: refined the concept into the MVP, built the mobile app, admin dashboard and website, and shaped the business model"

stack:
  - "Next.js"
  - "TypeScript"
  - "React Native"
  - "Expo"
  - "Supabase"
  - "Card payments"
platforms:
  - "Web"
  - "Mobile (iOS)"
  - "Mobile (Android)"
  - "Admin dashboard"

links:
  live: "https://chambitashn.com/"

tags:
  - "Marketplace"
  - "Two-sided product"
  - "Trust & safety"
  - "Payments"
  - "Honduras"
categories:
  - "Case Study"

metrics:
  - label: "On the waitlist"
    value: "150"
  - label: "Idea to live site"
    value: "4 months"
  - label: "Website launch"
    value: "Oct 1, 2026"

journey:
  - stage: "Idea"
    date: "Jun 2026"
    detail: "A friend brought me the Chambitas concept. The problem: finding a trusted electrician or plumber in Tegucigalpa still means asking for numbers in WhatsApp groups, with no way to know who is coming to your door or what it will cost."
  - stage: "From concept to MVP"
    detail: "Refined the original concept into an MVP for the Honduran market and shaped the business model: a two-sided marketplace designed around trust: ID-verified tradespeople, arrival codes, reviews only from real customers, and card payment charged only after the job is done."
  - stage: "Build"
    date: "Jul 2026"
    detail: "Started development of the iOS and Android app with React Native and Expo on a Supabase backend, plus the admin dashboard and a Next.js marketing and waitlist site."
  - stage: "Waitlist launch"
    date: "Oct 1, 2026"
    detail: "Launched chambitashn.com to collect customers and tradespeople, and onboard and verify tradespeople before the public launch."
  - stage: "Next"
    detail: "Public launch in Tegucigalpa and Comayagüela on iOS and Android, starting with six trades."

coverImage: "/assets/images/projects/chambitas/cover.png"
gallery:
  - "/assets/images/projects/chambitas/como-funciona.png"
  - "/assets/images/projects/chambitas/pago.png"
  - "/assets/images/projects/chambitas/confianza.png"
  - "/assets/images/projects/chambitas/chamberos.png"
ogImage: "/assets/images/projects/chambitas/cover.png"

locale: "en"
---

# Trusted tradespeople, one tap away.

[**Chambitas**](https://chambitashn.com/) is a home-services marketplace for **Tegucigalpa and Comayagüela, Honduras**. Customers book electricians, plumbers, cleaners, painters, gardeners and tutors from their phone. The tradespeople, called *chamberos*, are ID-verified, set their own prices, and get paid through the app.

I'm the product engineer behind Chambitas and the CTO of **Colmena Technology**, the Honduran company that owns it. A friend brought me the original concept in June 2026. I refined it into an MVP for the Honduran market, helped shape the business strategy and model, and built the three products: the mobile app, the admin dashboard and the website. The website launched on October 1, 2026, four months after the idea, and has 150 people on the waitlist.

![Chambitas waitlist site, desktop](/assets/images/projects/chambitas/cover.png)

## The problem

In Honduras, hiring someone to fix something at home usually starts in a WhatsApp group: someone shares a number, and you hope for the best.

- **Customers** don't know who is coming to their door, how good they are, or what the final price will be.
- **Tradespeople** have years of experience but no way to prove it, and often have to chase customers to get paid.
- **Cash and upfront payments** leave both sides exposed when a job goes wrong.

## The product

Chambitas is one app with two sides. Customers pick between two ways to hire:

- **Choose yourself**: browse profiles, past jobs and reviews, then book a time.
- **Post a job and get quotes**: describe what you need and tradespeople send their price.

Booking, chat, favorites and status notifications all live in the app, and the customer sees the full total before booking.

![How it works: search, book, get the job done](/assets/images/projects/chambitas/como-funciona.png)

## Designing for trust

Letting a stranger into your home is the core risk, so trust features drove the design rather than being added at the end:

- **Verified identity**: every tradesperson's national ID (DNI) is reviewed before they can take jobs.
- **Arrival code**: the customer gets a four-digit code and gives it to the tradesperson on arrival, confirming the right person showed up.
- **Real reviews**: only customers who booked and paid for a job can rate it.
- **Levels**: tradespeople move from *Nuevo* to *Oficial*, *Maestro* and *Maestro de Confianza* as they complete good jobs, so experience is visible at a glance.

![Trust features and tradesperson levels](/assets/images/projects/chambitas/confianza.png)

## Protected payments

Payment follows the job, not the other way around:

1. The customer books with a card, and nothing is charged yet.
2. The tradesperson arrives and does the work, confirmed with the arrival code.
3. The card is charged when the job is finished. If something went wrong, the customer reports it and the case is reviewed before charging.

Cancelling is free up to 24 hours before the job. Customers pay a 10% service fee on top of the tradesperson's price. Tradespeople pay no monthly fee, only an 8% commission on paid jobs, and receive payouts to a local bank account.

![Protected payment flow and arrival code](/assets/images/projects/chambitas/pago.png)

## The tradesperson side

A marketplace needs supply before launch, so the tradesperson experience got the same attention as the customer one. Each completed job builds a public track record, and an earnings and history view shows income, jobs per month and level progress.

Tradespeople can sign up from the waitlist site today and get verified before the public launch, so the marketplace opens with supply in place.

![Tradesperson profile, earnings and levels](/assets/images/projects/chambitas/chamberos.png)

## Tech stack

| Layer | Choices |
|-------|---------|
| Mobile app (iOS & Android) | **React Native** with **Expo** |
| Marketing & waitlist site | **Next.js**, **TypeScript** |
| Backend | **Supabase** |
| Payments | Card payments in the app, charged on job completion |

## Where it is now

- **Shipped**: the waitlist site at [chambitashn.com](https://chambitashn.com/), live since October 1, 2026, with 150 people on the waitlist.
- **Built**: the iOS and Android app and the admin dashboard, ready for the public launch.
- **Launching with**: six trades (electrical, plumbing, cleaning, painting, gardening and tutoring), with carpentry, masonry, refrigeration, locksmithing and pest control planned next.
