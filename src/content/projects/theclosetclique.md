---
title: "The Closet Clique"
description: "Student fashion marketplace for renting and reselling clothes in verified school networks. I designed and built the website, own the admin dashboard and its analytics, and built screens for the iOS app."
excerpt: "A student fashion marketplace taken from a client brief to an iOS app with 2,672 users in six months. I owned the website and the admin dashboard, and built app screens."
outcome: "Brief to iOS launch in six months. 2,672 users, plus 316 students on the waitlist."
publishDate: 2026-04-18
updatedDate: 2026-12-08
status: "live"
featured: true
featuredOrder: 2
draft: false

client: "The Closet Clique (DBA of The Clique Collective LLC)"
company: "NSPROS"
industry: "Fashion / Marketplace / Education"
engagementType: "full-time"
timeline: "May 2025 – Present"
myRole: "Senior Software Engineer"
responsibilities:
  - "Designed and built the website, from Figma to launch."
  - "Set up the admin dashboard's architecture, then took it over and built its analytics."
  - "Built screens for the iOS app, in a team led by Christian."
team:
  - "Mia: product owner (client)"
  - "Christian: lead developer, mobile app architecture"
  - "Victor Alvarado: website, admin dashboard and analytics, app screens"
  - "Ricardo: first version of the admin dashboard"
  - "Juan: CEO of NSPROS"

stack:
  - "Next.js"
  - "TypeScript"
  - "shadcn/ui"
  - "Tailwind CSS"
  - "Figma"
  - "React Native"
  - "Expo"
  - "Supabase"
  - "Stripe Connect"
platforms:
  - "Mobile (iOS)"
  - "Web"
  - "Admin dashboard"

links:
  live: "https://theclosetclique.com/"
additionalLinks:
  - label: "App Store"
    url: "https://apps.apple.com/us/app/the-closet-clique/id6749549708"

tags:
  - "Marketplace"
  - "Fashion tech"
  - "Analytics"
  - "Admin dashboard"
  - "Client work"
categories:
  - "Case Study"

metrics:
  - label: "Users"
    value: "2,672"
  - label: "On the waitlist"
    value: "316"
  - label: "Brief to MVP"
    value: "5 months"
  - label: "iOS launch"
    value: "Nov 2025"

journey:
  - stage: "Brief"
    date: "May 15, 2025"
    detail: "Juan, CEO of NSPROS, introduced our team to Mia, the product owner, with a project brief that became the foundation for The Closet Clique."
  - stage: "Admin dashboard architecture"
    date: "May 2025"
    detail: "I proposed Next.js and shadcn/ui for the admin dashboard and set up its project structure, conventions and architecture guidelines. Ricardo built the first version on top of it."
  - stage: "Website design and build"
    date: "Jul 2025"
    detail: "Designed the website in Figma with Mia reviewing as it progressed, then built it with Next.js, shadcn/ui and Tailwind."
  - stage: "Website launch"
    date: "Aug 2025"
    detail: "Launched theclosetclique.com with the waitlist and contact forms, then kept refining it with Mia until October."
  - stage: "MVP"
    date: "Oct 2025"
    detail: "The app team, led by Christian, had the MVP ready. I built several of its screens."
  - stage: "iOS launch"
    date: "Nov 2025"
    detail: "Launched on the App Store, iOS only, because most of Mia's users are on Apple devices."
  - stage: "Dashboard and analytics"
    date: "Ongoing"
    detail: "Took over the whole admin dashboard when Ricardo moved to another project, and added the analytics modules Mia uses to make decisions. I still maintain it."

coverImage: "/assets/images/projects/theclosetclique/website.webp"
gallery:
  - "/assets/images/projects/theclosetclique/admin-dashboard.webp"
  - "/assets/images/projects/theclosetclique/admin-declines.webp"
  - "/assets/images/projects/theclosetclique/app-home-clique.webp"
  - "/assets/images/projects/theclosetclique/app-shop.webp"
ogImage: "/assets/images/projects/theclosetclique/website.webp"
canonical: "https://theclosetclique.com/"

locale: "en"
readingTime: "6 min"
---

# Your Clique, your closet.

[**The Closet Clique**](https://theclosetclique.com/) is a **student fashion marketplace** for renting and reselling clothes inside **verified school networks**. Each network is a private **Clique**, where students list clothes from their own closets, earn money, and rent or buy looks from friends and friends of friends. It launched in Dallas with select high schools and is growing into college campuses.

I worked on it as a **Senior Software Engineer at NSPROS**, the company that builds it for the client. My part covered three products:

- **The website**: I designed it and built it, end to end.
- **The admin dashboard**: I defined its architecture, then took it over, built its analytics modules and still maintain it.
- **The iOS app**: I built several screens, in a team led by Christian, our lead developer.

The project went from brief to MVP in five months. The app now has **2,672 users**, and **316 students** are on the waitlist for their school's Clique.

![The Closet Clique website](/assets/images/projects/theclosetclique/website.webp)

<a href="https://theclosetclique.com/" target="_blank" rel="noopener noreferrer">View live site →</a>
&nbsp;·&nbsp;
<a href="https://apps.apple.com/us/app/the-closet-clique/id6749549708" target="_blank" rel="noopener noreferrer">App Store →</a>

## How it started

Work began on **May 15, 2025**. Juan, the CEO of NSPROS, introduced our team to **Mia**, the product owner, along with a project brief. That brief became the foundation for everything The Closet Clique is today.

The product had to balance two audiences:

- **Students** want something fun and social, built around outfits and occasions.
- **Parents and schools** care about safety and about knowing who is in the network.

## The website

The website was assigned entirely to me, from design to deployment.

**Design first.** I designed the site in **Figma**, where Mia could follow progress and ask for changes before any code was written. I met with her regularly throughout the project.

**Then the build.** Once Mia approved the design, I built it with **Next.js**, **shadcn/ui** and **Tailwind CSS**. It's more than a landing page: it has a waitlist, contact forms and pages for the brand's story, community and policies. That's why I chose a full framework over a simple static page.

The site launched in **August 2025**, and I kept refining it with Mia until October. It's where students join the waitlist for their school and find the App Store link: **316 students** are on the waitlist today.

## The admin dashboard
*Revenue figures and student details in these screenshots are blurred to protect the client's data and users' privacy.*

### Architecture

At the start of the project, I was asked to define the architecture for the admin dashboard. I proposed **Next.js** and **shadcn/ui**: the team already knew that stack well, and it works smoothly with **Supabase**, which the app uses as its backend.

Ricardo was assigned to build the dashboard. I helped him implement the first version and set up the project's structure, conventions and architecture guidelines, so he had a clear base to work from. When he moved to another project, the dashboard became mine.

### What it manages

The dashboard runs the marketplace: schools and Cliques, users, products, rentals, purchases, categories, the waitlist, account recovery requests, students moving from high school to college, and push notifications to users.

**School verification** is handled from here. Admins register schools and Cliques in the dashboard, and students then sign up with their school or college email address.

![Admin dashboard: Clique list](/assets/images/projects/theclosetclique/admin-cliques.webp)

![Admin dashboard: rentals across Cliques, with student details blurred](/assets/images/projects/theclosetclique/admin-rentals.webp)

### Analytics: the hardest problem

My biggest challenge was building analytics that Mia could **understand at a glance** and use to make decisions. The hard part wasn't the charts themselves. It was the amount of data and all the conditions to handle: what to count, how to group it, which comparisons matter, and how to show it without overwhelming her.

I solved it by working closely with Mia: sharing progress and previews, and folding in her feedback at each step. The result is a set of modules, each built around a question she needs to answer:

- **How is the business doing?** Sales volume, platform revenue and active sellers compared with the previous period, plus revenue by source, average order value, transactions and top categories.
- **Where does the money come from?** A revenue summary for rentals and sales, with conversion and take rates, and a funnel for each.
- **Why do rentals get cancelled?** Decline rate, cancellations by owner, fees at risk, how often a reason is captured, declines over time, and a request funnel, with filters by Clique, school and date range.
- **What needs attention?** Failed payments, waitlist entries and recovery requests waiting on an admin.

![Admin dashboard overview with sales and revenue analytics, figures blurred](/assets/images/projects/theclosetclique/admin-dashboard.webp)

![Rental decline analytics, figures blurred](/assets/images/projects/theclosetclique/admin-declines.webp)

![All-time revenue summary and funnels, figures blurred](/assets/images/projects/theclosetclique/admin-revenue.webp)

## The iOS app

The app was built with **React Native**, **Expo** and **Supabase**, with an architecture chosen by Christian, our lead developer. I was part of the development team and built several of the app's screens.

It launched in **November 2025**, on iOS only: Mia asked for this because most of her users are on Apple devices.

Payments run through **Stripe Connect**, so students pay each other directly in the app. Minors were a challenge for Stripe Connect, and the team solved it by putting a guardian in charge of the account.

<div class="article-two-up" role="group" aria-label="The Closet Clique iOS app screenshots">
<figure>
<img src="/assets/images/projects/theclosetclique/app-home-clique.webp" alt="The Closet Clique iOS app home screen with the student's Cliques, people they follow and favorites" loading="lazy" decoding="async" />
<figcaption>Home: your Cliques, people you follow and favorites.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/theclosetclique/app-shop.webp" alt="The Closet Clique iOS app shop screen with categories and items to rent" loading="lazy" decoding="async" />
<figcaption>Shop: search and browse items to rent or buy.</figcaption>
</figure>
</div>

## Tech stack

| Layer | Choices |
|-------|---------|
| Website | **Next.js**, **shadcn/ui**, **Tailwind CSS**, designed in **Figma** |
| Admin dashboard | **Next.js**, **shadcn/ui** |
| iOS app | **React Native** with **Expo** |
| Backend | **Supabase** |
| Payments | **Stripe Connect** |

## Team

- **Mia**: product owner on the client side.
- **Christian**: lead developer. Chose the mobile app's architecture.
- **Victor Alvarado**: website design and build, admin dashboard architecture, analytics and maintenance, app screens.
- **Ricardo**: built the first version of the admin dashboard.
- **Juan**: CEO of NSPROS. Brought the project and the brief.

## Where it is now

- **Live**: the iOS app since November 2025, with **2,672 users**, and the website since August 2025, with **316 students** on the waitlist.
- **Ongoing**: I maintain the admin dashboard and keep extending its analytics as Mia's questions change.
