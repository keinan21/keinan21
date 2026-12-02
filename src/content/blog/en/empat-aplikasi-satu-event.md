---
title: 'Four apps for one event: UX lessons from 10 students in Semarang'
description: 'A November 2026 user research case study on the friction of digital event sign-up, and how four separate steps should take a single click.'
dek: 'A UX research case study, November 2026'
pubDate: 2026-11-25
tags: ['riset', 'ux', 'luma']
lang: 'en'
translatedFrom: 'empat-aplikasi-satu-event'
draft: false
---

<figure>
  <img src="/images/blog/luma-cover.webp" alt="Article cover: “Luma UX Research” set on a textured white background, by Muhammad Yusuf Sintara." width="1375" height="772" />
</figure>

## INTRODUCTION

Hi, I'm Muhammad Yusuf Sintara. I'm a software AI engineer studying Computer Engineering at Universitas Diponegoro. This is my first article on Medium and the first UX research portfolio I've written here, so apologies for anything that falls short. The research is Group 2's work for the second assignment in our Human–Computer Interaction course. I hope it gives you something useful. Happy reading!

## OVERVIEW

To attend a single event in Semarang, the students we interviewed had to move between four apps at once: Instagram to find information, Google Form to sign up, a banking app to pay, and WhatsApp to send proof of transfer. All of it closed with one compulsory reflex: taking a screenshot at every step, in case the QR ticket fails to load at the door.

Luma (luma.com), meanwhile, already folds that entire flow into one platform, from finding an event, registering, paying, and reminders through to the QR ticket. Despite being popular among global tech communities, its adoption in Semarang is still very low. Of the six non-users we met, four had never tried Luma, and three had never even heard of it.

Even a good product can slip past the people who need it most. That gap is what we traced throughout November 2026.

## Getting to know Luma and its competitors

Before meeting users, we studied the product first. Luma (luma.com) was founded in 2020 by Dan Liu and Victor Pontis. It began as a simple initiative to help a friend move her yoga classes online during the pandemic, and grew into a platform for virtual and in-person events with ticketing, community calendars, and a mobile app. Creating an event on Luma is free, while paid ticket sales take a 5% cut on the Free plan or 0% on Plus, plus payment processing fees (referring to luma.com/pricing at the time of writing; fees and features can change at any time).

<figure>
  <img src="/images/blog/luma-brand.webp" alt="Luma's homepage with the line “Delightful events start here” and illustrations of event icons." width="1400" height="733" loading="lazy" />
  <figcaption>source: <a href="https://startups.gallery/companies/luma">https://startups.gallery/companies/luma</a></figcaption>
</figure>

We then compared Luma with a number of platforms and tools more familiar to users in Indonesia:

<figure>
  <img src="/images/blog/luma-perbandingan.webp" alt="Comparison table of Luma against Eventbrite, Loket.com, Instagram, Google Form, and WhatsApp." width="1400" height="556" loading="lazy" />
  <figcaption>Sources: luma.com, luma.com/pricing, and help.luma.com (including Luma's official Luma vs. Eventbrite comparison), while the Instagram column refers to our interview results.</figcaption>
</figure>

We deliberately included Instagram in this comparison even though it is not an event management platform. Based on the interviews, Instagram is the main channel where students actually find event information. The gap between "finding" and "signing up" is what we dig into in the findings section.

Beyond that, there is one crucial constraint in the Indonesian market. Ticket payments on Luma only support credit cards, Apple Pay, and Google Pay. Its regional payment options (such as iDEAL, Konbini, or PayNow) do not apply in Indonesia, and Stripe as its main payment processor has limited access here too. This note became a key detail whose impact becomes obvious in the payment findings later.

## Validating the problem with users: is it worth solving?

Even though the problem felt obvious to us, we couldn't simply trust our own assumptions. So we put together a research plan and validated the problem directly with the people living it: students in Semarang who search for, register for, pay for, and attend events, whether through dedicated platforms or through the manual flow of Google Form, Instagram, and WhatsApp.

## RESEARCH PLANNING

## 1. Objective

> The main objective of this research is to understand the experience of students in Semarang in attending events, from finding an event through check-in, both on the platforms they use day to day and on Luma.

To answer that objective, we needed to know how students find events, the pain points they hit at each stage, the needs still unmet, their expectations and perceptions of event platforms including Luma, the difference in experience between dedicated ticketing platforms and the manual flow, and how the dedicated platforms compare with each other.

## 2. Methodology

We used a qualitative method: in-depth, semi-structured interviews. Through intensive conversation with users, this method captures behaviour, the reasons behind it, and emotions a questionnaire would miss.

## 3. Respondent specification

Respondents were screened with a profile questionnaire and a quota split into two groups. The first group consisted of students who had used a dedicated event platform such as Luma or Loket.com. The second group were students used to finding event information through Instagram and registering through Google Form.

To keep the data relevant, the screening questionnaire set several criteria: at least 18 years old, living on the island of Java, having registered for at least one online event in the past six months, not working for an event organiser or an event platform provider, and willing to be interviewed and video-recorded. Participants who could not name a specific event from their registration history were eliminated immediately.

From that process we selected ten Computer Engineering students in Semarang aged 19–20, split into four from the first group and six from the second. Seven of them had attended a paid event in the past six months.

## 4. Key information areas

The key information areas are the main topics that formed the basis of the interview question guide:

- **User profile:** Background and general habits in attending events.
- **Behaviour of dedicated-platform users:** Usage patterns of Luma and Loket.com.
- **Behaviour of alternative-route users:** Habits of non-dedicated platform users (such as Instagram and Google Form), including how much they know about Luma and why they have not used it.

## 5. Writing the interview guide

We wrote the discussion guide once the research plan was finished. The flow was divided into four main parts:

- Introduction and warm-up, including consent for recording the session.
- Daily-life deep dive, exploring respondents' routines and habits around attending events.
- User journey, using two different question sets depending on the respondent group: one set for Luma and Loket.com users, and another for Instagram and Google Form users.
- Closing, in the form of a short summary and final confirmation.

Overall there were 24 questions, made up of 5 questions about daily habits and 19 questions about the platform experience.

## 6. Running the interviews

The process started by distributing the screening questionnaire, then scheduling sessions with the respondents who passed the criteria. Interviews were held online via Google Meet or in person, depending on each participant's comfort. With respondents' consent, every session was recorded so the team could review their answers accurately during analysis. Each session lasted 15 to 21 minutes and was led by two team members acting as moderator and note-taker. All respondents answered all 24 questions, and every result was documented straight into a spreadsheet for further analysis.

## Finding Insights

To distill insights from 24 answers per respondent, we used three analysis frameworks: affinity diagram, user persona, and customer journey map.

## - AFFINITY DIAGRAM -

We chose an affinity diagram because the technique surfaces hidden patterns by grouping findings through language. All answers were coded and grouped into 57 findings: 19 pain points, 13 behaviours, 16 perceptions, 7 needs, and 2 expectations.

<figure>
  <img src="/images/blog/luma-afinitas.webp" alt="Affinity diagram in FigJam grouping 57 findings into pain points, behaviours, perceptions, needs, and expectations." width="1400" height="1251" loading="lazy" />
  <figcaption>Affinity diagram in FigJam grouping 57 findings into pain points, behaviours, perceptions, needs, and expectations.</figcaption>
</figure>

From that grouping, six main patterns emerged:

- **How people find events** Event information almost always starts on Instagram; the ticketing platform is only opened after users see the promotion there. One respondent also pointed out Instagram's weakness: it cannot filter which events are still open and which have already passed.
- **Registration and approval** Required fields on Google Form were often confusing enough that attendees had to ask the committee again. In one case, scanning a QR code on a poster actually sent the user to a site full of ads. On top of that, the committee was still verifying registrant data manually in a spreadsheet.
- **Payment** Two respondents said QRIS was the main choice because it carries no admin fee and the amount is always exact. But because payment goes straight to the committee's account, attendees still had to upload proof of transfer and wait for a manual check.
- **Tickets and check-in** Most respondents said on-site check-in went smoothly. Even so, worry about weak signal meant they always kept a screenshot of the ticket. Another gap: tickets can still be passed on, because the committee does not check that the name on the ticket matches.
- **Event reminders** With no automatic notifications, attendees who registered through Google Form had to rely on their own methods, from noting it in Google Calendar, messaging themselves on WhatsApp, to simply trusting memory.
- **Perception of Luma** Among respondents who knew it, Luma was seen as modern and clean, fast and ad-free, and practical because it brings every stage of an event into one place.

## - USER PERSONA -

Based on the findings, we built two personas to represent two different worlds inside our data.

<figure>
  <img src="/images/blog/luma-persona-raka.webp" alt="Persona card for Raka Pradana, with profile, goals, behaviours, pain points, and needs." width="1400" height="1048" loading="lazy" />
  <figcaption>Persona card for Raka Pradana, 20, a Computer Engineering student and part-time devops engineer, and an active Luma user.</figcaption>
</figure>

Raka Pradana (20) is a Computer Engineering student in Semarang who works part-time as a DevOps engineer. He actively joins Capture The Flag (CTF) competitions and hackathons to sharpen his skills, and usually finds events through Luma's category feature, community calendars, or links in discussion groups. For him, registering on Luma is very fast because the system remembers his profile automatically. Still, a few things hold his experience back: no keyword search (only category filters), payment that still depends on a Visa or Mastercard, invitation emails that occasionally go out with draft notes still inside them, and a QR ticket that loads slowly when the signal at the door is weak.

<figure>
  <img src="/images/blog/luma-persona-bagas.webp" alt="Persona card for Bagas Prakoso, with profile, goals, behaviours, pain points, and needs." width="1400" height="1048" loading="lazy" />
  <figcaption>Persona card for Bagas Prakoso, 20, a student and event committee member who registers through Google Form, Instagram, and myticket, and has never used Luma.</figcaption>
</figure>

Bagas Prakoso (20), also a student in Semarang, holds two roles at once: attendee and event committee. He has never used Luma and relies day to day on Instagram, Google Form, and myticket. As an attendee, he is used to paying by QR or bank transfer; as a committee member, he has to verify proof of payment one by one in a spreadsheet. What bothers him most is the confusing required fields on Google Form, having to re-enter his data when re-registering on site despite having registered online, and event links whose authenticity is hard to confirm.

The contrast between them is a finding in itself: Raka's problem is the product, Bagas's problem is a process Luma already solved. The issue is one thing: Bagas doesn't know Luma exists.

## - CUSTOMER JOURNEY MAP (CJM) -

The customer journey map helped us see the shifts in emotion, pain points, and opportunities along the journey. We split attending an event into six stages: finding the event, registration and approval, payment, reminders and preparation, tickets and check-in, and post-event including recurring events.

<figure>
  <img src="/images/blog/luma-journey.webp" alt="Customer journey map of attending an event on Luma across six stages, with an emotion curve from +2 to -2." width="1400" height="1053" loading="lazy" />
  <figcaption>Customer journey map of attending an event on Luma across six stages, with an emotion curve from +2 to -2.</figcaption>
</figure>

The emotion curve tells the story at a glance. It starts high, because hunting for events is genuinely the fun part, though coloured by curiosity and worry: "Is there still quota left?" or "Is this an official event or not?" The curve then drops at registration and approval ("Why is the status still 'Pending Approval'?", "How long until I'm approved?"), and stays flat through payment ("Will the QRIS expire first?", "Will my debit card be accepted?"). It climbs again through reminders and preparation, peaks at tickets and check-in, which really did run smoothly, then falls after the event with questions like, "Do I have to register all over again?"

Interestingly, the lowest points on this curve line up with the spread of pain points we found: registration accounts for 8 of the 19 pain points, followed by payment (4), check-in (3), finding events (2), and reminders (2). Meanwhile tickets and recurring events recorded zero pain points; friction in those two areas showed up instead as a need for new features, such as series passes and an official resale channel.

## KEY FINDINGS

Based on the affinity diagram, personas, and customer journey map, here are the key insights from an experience they have lived with for a long time.

## Instagram is the lobby for every event

Organisers almost always promote events on Instagram, while the ticketing platform (Luma or gform) is only visited once the information reaches prospective attendees. Respondents also noted that Instagram cannot filter out events that have already passed. That pattern actually opens a large opportunity for Luma to become the main destination where people look for events from the start.

## Registration is where the flow breaks

As many as 8 of the 19 pain points piled up at this stage. On Google Form, required fields were often confusing enough that attendees asked the committee directly. In one case, scanning a QR code on a poster led to a site full of ads, while the committee was still verifying payments manually in a spreadsheet. On the other side, Loket.com's layered form also made life hard for its users. The experience on Luma felt very different, as one of its users put it:

> "It's just one click and it's saved."

## QRIS wins, manual transfer eats time

Respondents preferred QRIS because it carries no admin fee and the amount is exact. Paying straight into a committee account, by contrast, forces attendees to upload proof of transfer and then wait for a manual check. When a QRIS payment failed, they had to switch to another app and absorb extra fees. Loket.com users also complained about pending payment statuses and QRIS codes that expired before the transaction finished.

## The QR ticket is already good

On-site check-in basically ran smoothly according to several respondents. But weakening signal in a crowd meant they had to keep a screenshot of the ticket in their phone gallery. Tickets are also still easy to pass on, because there is no name matching check, and one respondent was even asked to rewrite their details on site despite having registered online.

## The most awaited feature: automatic reminders

Attendees who registered through Google Form had to set their own schedule reminders, whether through Google Calendar, private messages on WhatsApp, or simply relying on memory. Luma actually already has Add to Calendar and a tidy reminder system. The next need that came up was map and route integration to the event location.

## Trust grows from information that is honest and visible

Respondents expect live updates on remaining quota and deadlines, transparent approval status, and verified official links, given that QR codes circulating on Instagram are easy to fake. Luma also stumbled on this credibility front when an invitation email went out with draft notes still left inside it.

## Everyone likes Luma, but few know it exists

Its users describe Luma as modern and clean, fast and ad-free, and practical because it unifies every event need in one place. Yet of the six Google Form respondents, four had never used Luma, three had never heard of it, one had tried it and stopped, and one thought Luma was a URL shortener.

## Two needs still unanswered: recurring classes and cancelled tickets

Students still have to re-register for every session of a recurring class or event, even though the Calendar Subscribe feature already exists on Luma. And when they cannot make it, cancelled tickets end up being resold informally between attendees. Both situations are waiting for official features: a series pass and a resale or refund mechanism.

## RECOMMENDATIONS

## 1. Make Luma the first place to search for events

- **Search and filter features** Add keyword search along with date and category filters.
- **Clear availability information** Show registration status (open or closed) and remaining quota directly on the event landing page.
- **Instagram integration** Provide direct links from Instagram posts that lead smoothly to the event registration page on Luma.

## 2. Fix the break in the registration stage

- **Status transparency** Show registration approval status along with an estimate of when confirmation will arrive.
- **Automatic approval** Apply instant approval (auto-approve) for free events so attendees don't have to wait.
- **Invitation template validation** Add an automatic check before the email is sent so draft notes don't go out to attendees.
- **One-page form** Consolidate data entry into one compact page and use saved profile data for autofill.

## 3. Align payment with local habits

- **Local payment methods** Integrate QRIS, local digital wallets, and national bank virtual accounts.
- **QRIS transaction control** Add a countdown timer to the QR code along with transaction status and a retry button if payment fails.
- **Fee transparency** Break down service fees from the start and label free events clearly.

## 4. Strengthen the on-site check-in experience

- **Offline ticket access** Support saving tickets to a digital wallet (Apple/Google Wallet) so the QR code can still be opened without an internet connection.
- **Personal ticket security** Make QR codes personal and pair them with identity validation to stop tickets being passed around freely.
- **Location information hub** Bring all check-in guidance onto the event page, complete with map and route integration to the location.

## 5. Consolidate the reminder system

- **One unified inbox** Replace reminders scattered across email, calendar, and WhatsApp with a single notification centre inside the app.
- **Scheduled reminders** Send automatic notifications at D-3 and D-1 before the event starts.
- **Flexible sync** Enable automatic calendar sync while also offering WhatsApp or email reminders according to user preference.

## 6. Build trust through transparent information

- **Real-time updates** Make sure remaining quota and registration deadlines are always updated automatically.
- **Status clarity** Show approval status indicators that attendees can easily understand.
- **Authenticity verification** Mark official, verified event links, and make sure invitation templates are free of editorial mistakes before they are sent.

## 7. Introduce Luma to new prospective users

- **Community approach** Build an active presence in campus environments and communities.
- **New user onboarding** Design an opening screen that immediately explains Luma's core function the first time someone opens it.
- **Organiser network effect** Encourage more local event organisers to use Luma so its official links circulate more often and become familiar to students.

## 8. Answer recurring events and cancelled tickets

- **Recurring class support** Provide series pass tickets for recurring classes or activities, and encourage use of the Calendar Subscribe feature.
- **Cancelled ticket solution** Build an official mechanism to resell (resale) or request a refund for attendees who cannot make it.

## APPENDIX AND THANKS

First, our deepest thanks to the ten respondents who were willing to make time in the middle of a packed class schedule to share their stories and experiences. Second, our appreciation to our Group 2 teammates in the Human–Computer Interaction (IMK) course at Universitas Diponegoro for their cooperation in moderating and taking notes throughout every interview session: Rafly, Rais, Radhitya, and Rakyan.

All research artefacts and the full analysis are available through the following Figma links:

- [Customer Journey Map + User Persona](https://www.figma.com/design/HktmD0GuI4K9s3fJBJhx6Y/IMK-Luma-%E2%80%94-CJM---User-Persona?node-id=63-773&m=dev)
- [Research board (FigJam)](https://www.figma.com/board/SB1C6AskoRJVZbG2ZYuUdJ/IMK-Kelompok-2?node-id=0-1&p=f&t=arU6VkVqzLn9QnIp-0)

## WHAT WE LEARNED

From this research process, we learned that friction that looks trivial on the surface, just the fiddly business of signing up for an event, forms a consistent pattern across two different groups of respondents: Instagram as the main lobby, manual payment verification as the bottleneck, and scattered schedule reminders as an everyday habit.

We are fully aware of this research's limits. The data comes from ten respondents in one city, from one student population, and relies on self-reporting. The project started as a course assignment, not a large-scale market study. But when two different groups of users keep hitting the same wall, the wall is real.

If all of these findings had to be condensed into one line, we would choose what one respondent said:

> "Why did we register online just to register again with the committee?"

Thank you for reading this piece to the end. We know this study is still very open to going deeper. If you have suggestions, corrections to how we read the data, or have experienced something similar when attending events, please share them in the comments. We appreciate every piece of feedback.

## Find me on LinkedIn and Instagram!

- [LinkedIn — Muhammad Yusuf Sintara](https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/)
- [Instagram — @keinan_2117](https://www.instagram.com/keinan_2117/)
