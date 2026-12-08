---
title: "Simply Paper"
description: "My first app: an Android wallpaper app I designed and shipped as a student in 2015. In 2026 I rebuilt it from scratch in Kotlin and Jetpack Compose and shipped a native SwiftUI version for iPhone."
excerpt: "The Android app that started my career in 2015, rebuilt from scratch in 2026 with Kotlin and Compose, and now on iPhone too, with SwiftUI."
outcome: "30k+ downloads since 2015. Rebuilt in 2026 and shipped on iPhone for the first time."
publishDate: 2015-03-01
updatedDate: 2026-12-08
status: "live"
featured: true
featuredOrder: 4
draft: false

company: "Personal"
industry: "Mobile / Consumer"
engagementType: "personal"
timeline: "2015 – Present"
myRole: "Solo designer and developer"
responsibilities:
  - "Designed all 600+ wallpapers, the branding and the store listings."
  - "Built and published the original Android app in Java in 2015."
  - "Rebuilt it from scratch in 2026 with Kotlin and Jetpack Compose, and shipped a native SwiftUI version for iPhone."
team:
  - "Solo"

stack:
  - "Kotlin"
  - "Jetpack Compose"
  - "MVVM"
  - "Material 3 Expressive"
  - "SwiftUI"
  - "Liquid Glass"
  - "Flickr API"
  - "Next.js"
  - "Claude Code"
  - "Codex"
platforms:
  - "Android"
  - "iPhone"
  - "Web"

links:
  live: "https://simplypaper.victoralvarado.dev/"
additionalLinks:
  - label: "Google Play"
    url: "https://play.google.com/store/apps/details?id=com.dev.victor.spaper"
  - label: "App Store"
    url: "https://apps.apple.com/app/simplypaper/id6837625610"
  - label: "Wallpapers on Flickr"
    url: "https://www.flickr.com/photos/134427773@N06/with/25694820412"

tags:
  - "Android"
  - "iOS"
  - "Legacy rebuild"
  - "AI-assisted development"
  - "Design"
categories:
  - "Case Study"

metrics:
  - label: "Downloads"
    value: "30k+"
  - label: "Original wallpapers"
    value: "600+"
  - label: "Made as a $1 app"
    value: "~$300"
  - label: "Play Store rating"
    value: "4.5 / 5"

journey:
  - stage: "Idea"
    date: "2015"
    detail: "A mobile development class at university got me into native Android. I had also studied graphic design, so I combined both: an app for minimal wallpapers I designed myself."
  - stage: "First release"
    date: "2015"
    detail: "Published it on Google Play as a $1 app and made around $300. When copies spread on unofficial sites, I made it free, and it passed 10,000 downloads by the end of 2015."
  - stage: "Maintenance mode"
    date: "2020"
    detail: "Shipped a small update to meet new Google Play requirements and keep the app from being removed. It still ran on Java, XML layouts and abandoned libraries."
  - stage: "Android rebuild"
    date: "2026"
    detail: "Rebuilt the app from scratch with Kotlin, Jetpack Compose and MVVM, using Claude Code and Codex to analyze the old code and plan the migration."
  - stage: "iPhone launch"
    date: "Dec 2026"
    detail: "Shipped a native SwiftUI version, my first app on the App Store, eleven years after the original Android release."

coverImage: "/assets/images/projects/simplypaper/website.webp"
gallery:
  - "/assets/images/projects/simplypaper/android-home.webp"
  - "/assets/images/projects/simplypaper/android-actions.webp"
  - "/assets/images/projects/simplypaper/ios-home.webp"
  - "/assets/images/projects/simplypaper/ios-fullscreen.webp"
ogImage: "/assets/images/projects/simplypaper/website.webp"

locale: "en"
readingTime: "6 min"
---

# The app that started my career, rebuilt eleven years later.

Simply Paper is the first app I ever released. I built it in 2015, while studying Software Engineering, as a collection of minimal wallpapers I designed myself. It became the project that got me my first job as an Android developer.

In 2026, I rebuilt it from scratch for modern Android and shipped it on iPhone for the first time. It's rare to get such a clear before-and-after of your own work: the original shows the developer I was in 2015, and the rebuild shows the engineer I am now.

![The Simply Paper website, 2026](/assets/images/projects/simplypaper/website.webp)

## 2015: design meets code

A mobile development class at university got me into native Android. It felt new and exciting, and in Honduras few people around me were working with it seriously. I also had a background in graphic design, so I combined both worlds.

The plan wasn't to build a business. Simply Paper started as a way to practice Android and understand it better: a simple app where people could browse my wallpapers, download them and set them as their wallpaper. I kept designing new wallpapers, improving the app and fixing bugs, until I decided to publish it on Google Play.

### More than code

Shipping it meant doing everything myself:

- Designing every wallpaper, more than 600 in the end.
- Creating the branding, screenshots and promotional material.
- Writing the Play Store listing and registering as a Google merchant.
- Promoting it on Facebook.
- Answering feedback, fixing bugs and publishing updates as Android changed.

It was the first time I understood that building a product isn't only about finishing the code. You also have to release it, support it and take responsibility for it.

### Paid, then free

Simply Paper launched as a **$1 app** and made around **$300**, which felt incredible for a university student's first app. When copies started spreading on unofficial websites, sales stopped growing. Instead of abandoning it, I made it free. It reached a much bigger audience and passed **10,000 downloads** by the end of 2015.

## Why rebuild it

Work and other projects took over, and Simply Paper moved into the background. The last real change was in **2020**: a quick update to meet new Google Play requirements so the app wouldn't be removed. It kept the app alive, but it wasn't a modernization. The code was still:

- Written entirely in Java with XML layouts.
- Dependent on abandoned libraries.
- Connected to services that had been shut down years earlier.
- Missing a clear architecture, so every change risked breaking something else.

Each year it got harder to maintain, and the risk grew that Google would remove it. Long ago I promised myself I would never voluntarily take it off the store. Small fixes every few years were no longer enough, so I had to choose between letting it die slowly and rebuilding it properly.

## How I rebuilt it with AI

I'd thought about rebuilding Simply Paper for years. The hard part was never deciding what the new version should look like. It was starting: opening a codebase I'd barely touched since 2020, full of old dependencies, outdated APIs and decisions I no longer remembered making.

AI coding tools got me past that. I didn't ask for a rebuild in one shot. I split the work into three steps:

1. **Analyze.** I used **Claude Code** to study the old project and write a migration plan in phases. I had it go through each screen and every function in it, and list every Flickr API call the app made. The goal was to learn how the old app worked, which dependencies and services were dead, which features were worth keeping and what had to be replaced.
2. **Challenge the plan.** I had **Codex** review that plan, looking for missing steps, wrong assumptions, needless complexity and architecture risks. Claude wrote the first proposal, Codex reviewed it, and I made the final decisions.
3. **Implement.** I built the new app separately, keeping the old code only as a reference for behavior: what each screen did, which actions were available and how people moved through the app. I didn't want a line-by-line Java-to-Kotlin translation.

AI was most useful for the slow parts of a legacy rebuild: reading half-forgotten code, finding outdated dependencies, tracing features across files, breaking the migration into phases and keeping momentum on work that isn't exciting.

It wasn't enough on its own. I still decided which features to keep and which services to drop, how the architecture should work, how close the new design should stay to the original, and which generated solutions were too complicated. I reviewed the code, tested on real devices and rejected what didn't fit. AI didn't know which parts mattered for the product and which only existed because of 2015's limits. That context was mine.

### Before and after

| | 2015 | 2026 |
|-|------|------|
| Language | Java | **Kotlin** (Android), **Swift** (iPhone) |
| UI | XML layouts | **Jetpack Compose**, **SwiftUI** |
| Architecture | None | **MVVM** |
| Design | Android patterns of 2015 | **Material 3 Expressive**, **Liquid Glass** |
| Dependencies | Abandoned networking and image libraries, dead push service | Maintained networking and image loading, dead services removed |
| Storage | Legacy behavior | Compatible with current Android rules |
| Tests | None | Unit-tested data layer |

I kept the **Flickr API** as the backend. It already hosted all the wallpapers and it worked well, so there was no reason to replace it.

## A new design, same identity

Simply Paper has always been a visual project, so modernizing the code wasn't enough. I studied the current design languages, **Material 3 Expressive** on Android and **Liquid Glass** in SwiftUI, and redesigned the app to feel like it belongs on today's phones while keeping its original idea: browse the collection, open a wallpaper full screen, download it, share it or set it as your wallpaper.

<div class="article-two-up" role="group" aria-label="Home screen before and after">
<figure>
<img src="/assets/images/projects/simplypaper/2015-home.webp" alt="Simply Paper 2015 home screen on Android" loading="lazy" decoding="async" />
<figcaption>Home, 2015.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/simplypaper/android-home.webp" alt="Simply Paper 2026 home screen on Android with category chips and a rounded wallpaper grid" loading="lazy" decoding="async" />
<figcaption>Home, 2026: category chips and a rounded grid.</figcaption>
</figure>
</div>

<div class="article-two-up" role="group" aria-label="Wallpaper actions before and after">
<figure>
<img src="/assets/images/projects/simplypaper/2015-detail.webp" alt="Simply Paper 2015 full-screen wallpaper with a floating menu button" loading="lazy" decoding="async" />
<figcaption>Full screen, 2015: a floating menu button.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/simplypaper/android-actions.webp" alt="Simply Paper 2026 full-screen wallpaper on Android with Set wallpaper, Download and Share actions" loading="lazy" decoding="async" />
<figcaption>Full screen, 2026: the same actions in a Material 3 Expressive menu.</figcaption>
</figure>
</div>

The rebuild also added screens the original never had: browsable collections, and settings for theme and grid size.

<div class="article-two-up" role="group" aria-label="New Android screens">
<figure>
<img src="/assets/images/projects/simplypaper/android-collections.webp" alt="Simply Paper 2026 Collections screen on Android with Animals and Flags collections" loading="lazy" decoding="async" />
<figcaption>Collections, new in 2026.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/simplypaper/android-settings.webp" alt="Simply Paper 2026 Settings screen on Android with theme and grid column options" loading="lazy" decoding="async" />
<figcaption>Settings: light or dark theme, and 2 or more grid columns.</figcaption>
</figure>
</div>

## Bringing it to iPhone

I never built an iOS version in 2015. At first I didn't own a MacBook, and later I told myself it wasn't worth the effort. With the Android rebuild done and AI tools that let me move much faster, I finally built a native **SwiftUI** version. It's my first app on the App Store, eleven years after the Android original.

<div class="article-two-up" role="group" aria-label="iPhone home and full-screen view">
<figure>
<img src="/assets/images/projects/simplypaper/ios-home.webp" alt="Simply Paper iPhone home screen with collection filters and a Liquid Glass tab bar" loading="lazy" decoding="async" />
<figcaption>Home on iPhone, with a Liquid Glass tab bar.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/simplypaper/ios-fullscreen.webp" alt="Simply Paper iPhone full-screen wallpaper with Liquid Glass share, favorite, download and info buttons" loading="lazy" decoding="async" />
<figcaption>Full screen: share, favorite, download and info.</figcaption>
</figure>
</div>

The hardest problem was an iOS limitation: **apps can't change your wallpaper on iPhone**. On Android, Simply Paper sets it directly. On iPhone, the app saves the full-quality image to Photos, asking only for add-only access so it never sees your library, and then shows the quick steps to apply it from Settings.

Like the Android rebuild, it has collections. It also adds favorites, with no account, no ads and no tracking. Favorites stay on your device.

<div class="article-two-up" role="group" aria-label="iPhone app screens">
<figure>
<img src="/assets/images/projects/simplypaper/ios-collections.webp" alt="Simply Paper iPhone Collections screen with Holidays, Animals, Flags and Floral" loading="lazy" decoding="async" />
<figcaption>Collections on iPhone.</figcaption>
</figure>
<figure>
<img src="/assets/images/projects/simplypaper/ios-favorites.webp" alt="Simply Paper iPhone Favorites screen with four saved wallpapers" loading="lazy" decoding="async" />
<figcaption>Favorites, stored only on the device.</figcaption>
</figure>
</div>

## Results

- **30,000+ downloads** on Google Play and a **4.5-star** rating.
- **Around $300** from the original $1 version, my first income from software.
- **My first job as an Android developer**, which started my software career.
- **A modern codebase** on Android, with Kotlin, Compose, MVVM and tests, and no abandoned dependencies.
- **A native iPhone app**, my first on the App Store.
- **A new website** at [simplypaper.victoralvarado.dev](https://simplypaper.victoralvarado.dev/), built with Next.js.

## What I learned

Simply Paper isn't the biggest or most complex project I've worked on, but it's one of the most personal: my first published app, my first income from software, and my first experience maintaining something for people I didn't know.

Rebuilding it showed me how much has changed in ten years. Java gave way to Kotlin, XML to Compose, libraries disappeared and AI coding tools appeared. My way of building software changed even more: I now think much more carefully about architecture, maintainability, product decisions and the long-term cost of technical choices.

AI made the rebuild faster. It didn't replace engineering judgment.
