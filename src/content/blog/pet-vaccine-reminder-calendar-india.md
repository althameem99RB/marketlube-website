---
title: "Dog and Cat Vaccine Reminders in India: A Calendar"
description: "A vaccine reminder calendar for vet clinics in India: when to send each message, what to say in English and Malayalam, and what WhatsApp reminders cost in 2026."
date: "2099-01-01" # HELD (Tailora, P3): a practising vet reads it before release (seo.md §6; still open); the lead sets the real day. The two rules it cites were re-read on 12 Oct 2026 (rules.md §13)
category: "software-erp-and-apps"
tags: ["pets", "vet-clinic", "reminders", "whatsapp", "india", "pet-care-software"]
keyword: "vaccine reminder for pets"
author: "althameem-ali"
cover: { from: "#241c33", to: "#ffd84d", motif: "wave" }
services: ["custom-software-development"]
industries: []
---

> **Quick answer:** Your vets set every dog's and cat's vaccine and deworming dates; a reminder calendar only makes sure each family hears about them on time. A plan that works: a WhatsApp message 7 days before a dose is due, a follow-up 3 days later if no visit is booked, then overdue notes at 14 and 30 days, all outside quiet hours. In India a WhatsApp utility message costs about ₹0.115 plus GST from 1 October 2026, so 1,200 reminders a year cost about ₹162.84 with GST. This is not medical, legal or tax advice.

We are a growth partner in Calicut, and our [custom software development](/services/custom-software-development) team has designed [Tailora, a system for vet clinics, groomers, boarding and pet shops](/proposals/pet-care-management-software). This guide is for the clinic: when to remind, what to say, and what it costs. It does not tell you which vaccines to give. That is your vets' call.

## Who decides the dates?

Your vets do, for each species and each pet. The schedule depends on the pet's age, its history, where it lives and how it is kept. Two dogs born the same week can need different dates.

The law also puts the duty on the owner. India's Animal Birth Control Rules, 2023 say it in one line: "In case of pet animals, the owner of the animal shall be responsible for the deworming, immunisation and sterilisation" (rule 8(1)). A clinic's reminder helps the owner meet that duty. In Kerala it also matters for the local body dog licence, which asks for a vet's certificate that the dog has had its rabies vaccine.

So the clinic's job has two parts: the vet sets the dates in the pet's record, and the system makes sure nobody forgets them.

## A reminder calendar that works

Here is the timing in Tailora's starter rules, as its sample screens show it. Change any step to suit your clinic.

| When | What goes out | Channel |
|---|---|---|
| 7 days before the due date | A friendly reminder with free times to book | WhatsApp |
| 3 days later, if nothing is booked | A follow-up for the front desk to call | Staff; with the AI receptionist add-on, an AI call makes that call first |
| 14 days after the due date | An overdue note, with a book link | WhatsApp |
| 30 days after the due date | A second overdue note, and a task for the front desk | WhatsApp and staff |
| When the dose is given | The certificate, as a PDF | WhatsApp |

Three habits keep this kind:

- **Stop as soon as a visit is booked.** Nobody wants a reminder for a visit already in the diary.
- **Respect quiet hours.** No messages between 9:00 pm and 8:00 am, and at most two a week to one family. These are the clinic's own limits, kinder than any rule asks.
- **Stop at once for a pet that has died.** A memorial flag on the record ends every reminder for that pet.

## What to say, in English and Malayalam

Short and clear works best. Name the pet, name the dose, give the date, and make booking easy.

**English, 7 days before:** "Hi Arjun, Bruno's rabies booster is due on Mon 2 Nov. Reply 1 to book Sat 31 Oct, 11:00 am, or tap the link for other times. Sample Pet Care, Kozhikode."

**English, overdue:** "Hi Arjun, Bruno's rabies booster was due on 2 Nov. Shall we find a time this week? Tap to book, or reply CALL and we will ring you."

**Malayalam:** many Kerala families read Malayalam first. Write each template in both languages and send the family's own choice from their record. Have a native speaker read every Malayalam line before it goes out: a reminder in clumsy Malayalam reads as careless.

Keep offers out of these messages. On WhatsApp, a reminder about a pet's own care is a utility message; add a discount and Meta can count it as marketing, which costs more and needs separate consent.

## SMS and calls in India

**SMS:** a business sending SMS in India registers itself, its sender headers and every template with its telecom provider's DLT platform, under TRAI's commercial communication regulations of 2018. Plan a week for template approvals before go-live.

**AI calls:** in Tailora, an AI call is one step in the calendar, for clinics that add the AI receptionist. It says it is the clinic's AI assistant, says the call is recorded, and calls only between 9:00 am and 6:00 pm. An unanswered family gets at most one try a day and two a week, and never another call after a "no". TRAI's amendment of 18 September 2026 treats a call that software starts as an automated call: the clinic declares that use, and the numbers it calls from, to its telecom provider before the first call. The AI never gives health advice: a family that mentions a sick or injured pet is passed straight to the team.

## What it costs

At Meta's Indian rate from 1 October 2026, a utility message costs about ₹0.115 plus GST, as resellers publish it. Here is a clinic with 300 dogs and cats, each with about four reminders a year:

- 300 pets × 4 reminders = 1,200 messages a year
- 1,200 × ₹0.115 = ₹138
- with 18% GST: about ₹162.84 a year

Even doubled, for overdue follow-ups, that is under ₹350 a year in message fees. The bigger cost is the time it takes to send them by hand, which is where software pays its way. Messages are billed by the provider, in the clinic's own name.

## A worked week at a Kerala clinic

Take a made-up clinic in Kozhikode with these numbers in the week of 28 October:

- 17 vaccines due this week: 8 rabies, 5 DHPPi, 4 of the cats' 3-in-1
- 9 dewormings due
- 6 vaccines overdue

At 9:00 am on Wednesday, the reminders go out on WhatsApp for the doses due a week later. The families of this week's 17 heard a week ago, so the desk sees who has booked and who has not. The overdue list sits on the front desk's follow-ups, each with a one-tap call or message. Nobody had to keep a notebook.

These numbers are the sample data in our proposal's screens, not a real clinic's results.

## How Tailora handles this

Tailora is the pet care business system in our proposal. No pet business runs Tailora yet. It is a ready product on the Xale platform (reported by our team), set up for your business. For vaccines it gives a clinic:

- **A vaccine and deworming grid:** every pet's doses, with due and overdue in colour, set by the clinic's vets for each species.
- **Rules you can read:** When, If, Send and At, with a log of every message that went out.
- **Certificates:** the vaccine, its batch, the date, the vet's name and registration number, as a PDF the family keeps.
- **A pet parent app** in English and Malayalam with the vaccine card on it.

## Common questions

**Should the reminder name the vaccine?** Yes, by the name your vets use on the card, so the family knows what the visit is for.

**What if a family has three pets due on different days?** Send one message that lists all three, with one booking link. Fewer messages, less noise.

**Can we remind about deworming the same way?** Yes. A deworming rule with its own timing, often 3 days before, works the same way.

## Before you rely on this

This is a reminder plan, not a vaccine schedule, and it is not medical, legal or tax advice. Your vets set every date. Message rates were checked on 11 October 2026 as resellers publish Meta's rates; Meta can change them. The two rules quoted were read on 12 October 2026: the Animal Birth Control Rules, 2023 in the Animal Welfare Board of India's copy of the Gazette text, and TRAI's press release of 18 September 2026 on its amended commercial communication regulations. Your telecom provider confirms what your clinic must register and declare.

Read the [Tailora proposal](/proposals/pet-care-management-software), our guide to the [pet dog licence in Kerala](/blog/pet-dog-licence-kerala), or our note on [WhatsApp AI chatbots for business](/blog/whatsapp-ai-chatbot-business).
