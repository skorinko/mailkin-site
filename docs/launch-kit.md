# Mailkin launch kit

Ready-to-paste copy for listings, launch posts, pitches and video. Part of month 1 in
[content-strategy.md](content-strategy.md). Keep the facts identical everywhere; if a fact
changes (price, languages, App Store availability), update `src/_data/site.js` and this file
together.

## Before you launch anything

- [x] **People can pay.** Paddle live checkout at `/buy/` and the Mac App Store version are both live.
- [x] Search Console and Bing Webmaster Tools set up, sitemap submitted.
- [ ] App Store provider ID added to `site.appStoreUrl` (`pt=`), so App Store clicks carry a campaign token.
- [x] Demo video uploaded, unlisted until 14 Dec: https://youtu.be/wtt0iVin7iQ (44 s). So every listing can link it. Also a 30-second cut and a 10-second clip of an email opening translated.
- [x] Press kit with all screenshots, icon sizes and a ZIP: https://mailkin.app/press/ (`assets/press/`).
- [x] Product Hunt gallery images at 1270×760 and a 240×240 thumbnail (`~/Mailkin/launch-assets/product-hunt/`).
- [ ] Maker story written into the Product Hunt first comment (the bracketed part below).
- [ ] App Store Featuring Nomination submitted for launch week (App Store Connect › Featuring).
- [x] Launch week chosen: **14–18 December 2026** (runbook below).

**Always:** say you're the developer, answer questions quickly and plainly, never ask friends to upvote (Product Hunt, HN and Reddit penalize it), and use a tracked link from the table below so PostHog shows where people came from.

## Launch runbook (14–18 December 2026)

One big channel a day, so every comment gets an answer within minutes.

| Day | Channel | What to do |
|---|---|---|
| Before 8 Dec | Accounts | Product Hunt, Reddit, Hacker News, Mastodon, Bluesky, X, Indie Hackers, AlternativeTo. Comment usefully for a week before posting your own app. |
| 8–11 Dec | Listings and press | Directories (AlternativeTo, MacUpdate, Softpedia, awesome-mac PR, Indie Hackers, SaaSHub, Uneed, Peerlist). Press pitches go out on 9–10 Dec; see `press-contacts.md`. |
| Mon 14 Dec | Social + r/macapps App Pile | Social posts with the 10-second clip, pinned. Then the r/macapps App Pile entry (main feed needs a 60-day-old account; see Reddit below). |
| Tue 15 Dec | Product Hunt | Goes live 00:01 PT (09:01 CET). Stay online all day; answer everything. |
| Wed 16 Dec | Show HN | Post 14:00–16:00 CET. Link the technical post in the first comment. |
| Thu 17 Dec | Regional and threads | German forums and subs, V2EX; answer existing "translate email in Mail" threads. |
| Fri 18 Dec | Wrap-up | Thank-you post with one real number; one follow-up to press that didn't reply; update App Store promotional text. |
| From 5 Jan | Second wave | Press and YouTube follow-ups, the localized pitches, an Indie Hackers retrospective with real numbers. |

### Tracked links

Campaign for all launch links: `utm_campaign=launch-dec26`.

| Where | Link |
|---|---|
| Product Hunt | `https://mailkin.app/?utm_source=producthunt&utm_campaign=launch-dec26` |
| Hacker News | `https://mailkin.app/?utm_source=hackernews&utm_campaign=launch-dec26` |
| r/macapps | `https://mailkin.app/?utm_source=reddit-macapps&utm_campaign=launch-dec26` |
| Other subreddits | `https://mailkin.app/?utm_source=reddit-<sub>&utm_campaign=launch-dec26` |
| Mastodon | `https://mailkin.app/?utm_source=mastodon&utm_campaign=launch-dec26` |
| Bluesky | `https://mailkin.app/?utm_source=bluesky&utm_campaign=launch-dec26` |
| X | `https://mailkin.app/?utm_source=x&utm_campaign=launch-dec26` |
| LinkedIn | `https://mailkin.app/?utm_source=linkedin&utm_campaign=launch-dec26` |
| YouTube | `https://mailkin.app/?utm_source=youtube&utm_campaign=launch-dec26` |
| Press (per outlet) | `https://mailkin.app/?utm_source=press-<outlet>&utm_campaign=launch-dec26` |
| Directories | `https://mailkin.app/?utm_source=<directory>&utm_campaign=launch-dec26` |

Submit Show HN with the clean URL `https://mailkin.app/` (HN readers distrust tracking parameters); PostHog still attributes it through the `news.ycombinator.com` referrer.

### Saved replies

Kept in [saved-replies.md](saved-replies.md): the macOS 26 requirement, turning the extension on, App Store vs direct, refunds, attachments opening slowly, and press key requests.

## Core facts (copy from here)

- **One-liner:** Mailkin is a Mac app that automatically translates emails inside Apple Mail, on your Mac, in 25 languages.
- **Tagline (≤60 chars):** Read every email in your language, right in Apple Mail
- **Price:** 30 translated emails free, then €14.99 / US$14.99 once. No subscription.
- **Requirements:** macOS 26 or later, Apple Mail.
- **Privacy:** Apple's on-device translation; emails never leave the Mac; no account.
- **Links:** https://mailkin.app/ · https://mailkin.app/press/ (fact sheet, screenshots, icon)

## Short and medium descriptions

**Short (≤160 chars):**
> Mailkin translates emails in other languages right inside Apple Mail on your Mac. On-device and private, 25 languages, pay once.

**Medium (directories, ~80 words):**
> Mailkin adds automatic translation to Apple Mail on the Mac. Open an email in German, Japanese, Spanish or any of 25 languages and it appears in your language, in place, with its layout intact. Translation runs on your Mac with Apple's built-in engine, so emails never leave it. A banner shows the original language and Show Original brings it back. Always or never translate specific senders. No account, no subscription: 30 emails free, then a one-time purchase.

**Tags / categories:** Apple Mail, Mail extension, email, translation, translator, macOS, privacy, productivity, on-device AI.

## Product Hunt

- **Name:** Mailkin
- **Tagline:** Read every email in your language, right in Apple Mail
- **Launch tags (max 3):** Mac, Email, Productivity
- **Pricing:** Free options (Product Hunt's term for paid with a free trial or free version)
- **Promo code:** none (decided 4 Dec).
- **Logo:** 240×240, PNG, ≤2 MB. **Gallery:** 1270×760, at least 3 images plus the video.
- **Description (≤500 chars; this one is ~260):**
  > Apple Mail can't translate a whole email. Mailkin can: emails in 25 languages open already translated, in place, with their layout. It runs on your Mac with Apple's on-device translation, so nothing is sent anywhere. 30 emails free, then pay once.
- **Gallery:** demo video first, then translated email, options popup, languages, setup.
- **Product Hunt's own rules (launch guide, read 4 Dec 2026):** personal account with a verified email; launches go live 00:01 PT and run until midnight PT; schedule from tomorrow up to 30 days ahead; name ≤40 chars, tagline ≤60, description ≤500. Never ask for upvotes; ask people to try it, comment and give feedback. No vote-tied giveaways, no paid engagement, no mass DMs, no extra accounts. Upvotes from established, active members count much more than from new accounts, so a wave of brand-new signups barely moves the launch. Only post your link in communities where you're already active. The first comment is posted and pinned automatically at launch (≤5,000 chars).
- **Maker's first comment:**
  > Hi Product Hunt! I'm Dmitry, the developer of Mailkin.
  >
  > [Your real reason for building it, in 1–2 sentences: which emails you kept copying into a translator, and how often.] Apple Mail can translate a selected sentence, but not the email.
  >
  > Mailkin is a Mail extension that does it for you: open an email in one of the languages you pick, and Mail shows it translated, keeping links, tables and images. It uses Apple's on-device translation, so your email never leaves your Mac, and there's no account.
  >
  > What it doesn't do yet: translate what you write. That's next on my list, and I'd love to hear what else you'd want in Mail.
  >
  > The first 30 translated emails are free, then it's a one-time purchase. Happy to answer anything!

  *(Fill in the bracketed part with your own story; a real reason beats a polished one.)*

## Hacker News (Show HN)

**Show HN rules (showhn.html and the moderators' tips, read 4 Dec 2026):**
- **Write every word by hand.** The moderators ask that no LLM generates or even edits text posted to HN; the community reacts badly to it. The title and first comment below, and the technical post, are fact sheets only: write your own from scratch.
- It must be something people can try now, easily, without signups. Mailkin fits (DMG, no account, 30 free emails); say up front that it needs macOS 26.
- Include the backstory (why you built it) and what's different. Factual, direct, no marketing language. Personal stories and technical details go down well.
- No booster comments or upvotes from friends or users. Don't ask anyone to upvote or comment.
- Put your email in your HN profile so moderators can contact you or send a repost invite. A username can be changed by emailing hn@ycombinator.com.
- A new version only qualifies as a new Show HN if it's a major overhaul, at most once or twice a year.

- **Title:** Show HN: Mailkin – on-device translation for Apple Mail (MailKit extension)
- **URL:** https://mailkin.app/
- **First comment:**
  > I built a Mail extension that translates incoming email in place in Apple Mail on macOS 26.
  >
  > How it works: it's a MailKit message security handler, which lets an extension rewrite the message Mail displays without touching the stored message. Language detection uses fastText's lid.176 model with NLLanguageRecognizer as a fallback; translation uses Apple's Translation framework with installed languages only, so nothing leaves the machine. It keeps the HTML, skips quoted replies and signed messages, and caches results.
  >
  > Limits: Apple's 25 on-device languages, incoming mail only, very long newsletters need a click.
  >
  > Pricing is 30 free translations then a one-time €14.99. Happy to go into MailKit's quirks, which are many.

## Reddit

**r/macapps rules (Phase 4, read 4 Dec 2026).** A main-feed app post needs an account that is 60+ days old with 200+ Reddit karma, a pricing flair, and the labels Problem, Comparison, Pricing and Trust. u/skorinko was created on 4 Dec, so it qualifies from about **2 Feb 2027**. Until then the only place for Mailkin is the monthly **App Pile** megathread: one entry per developer per month, labels Problem, Comparison and Pricing. Other limits: one app post per developer per 30 days (a removed post counts), no promoting your app in other developers' posts, and in request threads only once the account meets the 60-day/200-karma baseline. Mods remove AI-sounding text (em dashes are a named trigger) and farmed karma, so write the entry yourself, in your own words.

**App Pile entry, December thread (Mon 14 Dec).** Rewrite in your own words before posting:
  > **Mailkin**: emails in other languages open already translated in Apple Mail, on your Mac.
  >
  > **Problem:** Apple Mail can translate a selected sentence but not a whole email, so foreign-language mail means copying text into a translator.
  >
  > **Comparison:** vs DeepL and Mate Translate. Mailkin translates the whole email automatically inside Mail when you open it, keeps the layout, links and images, and runs fully on-device with no account. DeepL is better on translation quality for some language pairs and also translates what you write; Mate Translate works in every app, not just Mail. Mailkin covers Apple's 25 on-device languages and needs macOS 26.
  >
  > **Pricing:** 30 translated emails free, then €14.99 / US$14.99 once, no subscription. https://mailkin.app/?utm_source=reddit-macapps&utm_campaign=launch-dec26
  >
  > Developer here, happy to answer anything.

  Check the competitor claims against their current apps before posting.

**Main-feed post (from about 2 Feb 2027, when u/skorinko has 60+ days and 200+ karma).** Pricing flair: **Lifetime** (any paid option rules out Free; no subscription). Use the four labels above plus:
  > **Trust:** MAS (link the Mac App Store page, https://apps.apple.com/app/id6835083704, in Pricing)

  or, for the direct version, `Trust: Website, <your LinkedIn URL>, https://mailkin.app/privacy/` (the app is signed and notarized). Or skip the wait: a top-3 finish in December's App Pile also qualifies for the main feed (add 🥇/🥈/🥉 to the end of the title).

**r/MacOS rules (read 4 Dec 2026).** Self-promotion only on **Saturdays (UTC)**, and only for apps on the Mac App Store (or established GitHub repos), so link the App Store page, not the DMG. No karma minimum is published, but a brand-new account may still be auto-filtered. No reposts. Planned for **Sat 19 Dec**. Post, rewritten in your own words:
- **Title:** Mailkin: emails in other languages open already translated in Apple Mail (on-device, Mac App Store)
- **Body:**
  > Developer here. Mail on macOS can translate a selected sentence, but not a whole email, so I built a Mail extension that does it when you open the email. It uses Apple's on-device translation (macOS 26), keeps the layout, and nothing leaves the Mac. 25 languages, 30 emails free, then a one-time purchase.
  >
  > Mac App Store: https://apps.apple.com/app/id6835083704
  >
  > Happy to answer questions about how MailKit extensions work.

**r/apple rules (read 4 Dec 2026).** Developers may self-promote on **Sundays only**, as a self-post with real information about the app (a bare link is removed). You must be an active participant: at least 5 posts or comments in r/apple in the past month that aren't about your app, spread out naturally (a burst right before posting doesn't count), and no more than 10% of your activity may be self-promotion. Promo every week, or an account used only for promotion, means an immediate ban. Titles: at least four words, not misleading, no all-caps. Planned for **Sun 10 Jan 2027**, when people are setting up new Macs from the holidays; comment in r/apple 2–3 times a week from now until then.

**Answering existing threads** (r/applehelp, r/MacOS, r/expats, r/germany, r/japanlife, Apple Community) — only where someone asks how to translate email on a Mac; answer the question fully first:
> On a Mac, Mail can translate selected text: select it, Control-click, choose Translate. It's one selection at a time in a pop-up. If you want whole emails translated automatically, there are Mail extensions for that. Disclosure: I make one, Mailkin (mailkin.app), which does it on-device. Outlook for Mac also has a built-in translator if you use Outlook.

## AlternativeTo

- List as **alternative to:** Mate Translate, DeepL, Google Translate, Mailbutler, Microsoft Translator.
- **License:** Commercial, free trial. **Platforms:** Mac. **Tags:** email, translation, apple-mail, privacy, offline.
- Description: use the medium description.

## Mac directories

- **MacUpdate / Softpedia Mac / MacMenuBar-style lists:** medium description, category "Email" or "Productivity", link to `https://mailkin.app/download`.
- **awesome-mac** (GitHub, section "Email"), one line in their format:
  > [Mailkin](https://mailkin.app/) - Automatically translates emails in Apple Mail, on-device. ![Freeware][Freeware Icon] *(use their "commercial with free trial" marker if they have one)*
- **Setapp:** apply as a developer if you want subscription-bundle reach; it requires a Setapp build.

## Press pitch

Send one at a time, personalized, to the writer who covers Mac apps or Mail. Attach nothing; link the press kit.

**Subject:** Apple Mail still can't translate an email. This on-device extension fixes it

> Hi <name>,
>
> I'm an independent Mac developer. Apple Mail can translate a selected sentence, but not a whole email, so I built Mailkin, a Mail extension that does it automatically: open an email in German, Japanese or any of 25 languages and Mail shows it translated, in place, with its layout.
>
> It uses Apple's on-device Translation framework, so email never leaves the Mac and there's no account. 30 emails free, then €14.99 once.
>
> Press kit with screenshots and facts: https://mailkin.app/press/
> Happy to send a license key or answer questions.
>
> Thanks,
> Dmitry

**German version (Macwelt, iFun, Mac & i):**

> Betreff: Apple Mail übersetzt keine E-Mails. Diese Erweiterung schon, direkt auf dem Mac
>
> Hallo <Name>,
>
> ich bin unabhängiger Mac-Entwickler. Apple Mail kann markierten Text übersetzen, aber keine ganze E-Mail. Mailkin ist eine Mail-Erweiterung, die das automatisch erledigt: E-Mails in 25 Sprachen erscheinen beim Öffnen direkt übersetzt, mit Layout.
>
> Übersetzt wird mit Apples On-Device-Übersetzung, die E-Mails verlassen den Mac also nie, und es gibt kein Konto. 30 E-Mails gratis, danach einmalig 14,99 €.
>
> Pressematerial: https://mailkin.app/press/ – gern schicke ich einen Lizenzschlüssel.
>
> Viele Grüße
> Dmitry

## Demo video (60 seconds)

- **YouTube title:** How to translate emails in Apple Mail on Mac (automatically)
- **Description** (for the 44 s full cut, `launch-assets/video/v3/mailkin-demo-full-1440p.mp4`; YouTube needs at least 3 chapters, each 10 s or longer, the first at 0:00):

  ```text
  Mailkin adds automatic translation to Apple Mail on the Mac. Open an email in German, Japanese, Spanish or any of 25 languages and it appears in your language, in place, with its layout intact.
  Try it free: https://mailkin.app/?utm_source=youtube&utm_campaign=launch-dec26

  Translation runs on your Mac with Apple's built-in engine, so your emails never leave it. A banner shows the original language, and Show Original brings it back. You can always or never translate specific senders.

  No account, no subscription: 30 emails free, then a one-time purchase. For Apple Mail on macOS 26.

  Chapters
  0:00 Apple Mail can't translate a whole email
  0:12 Emails open in your language: German, Japanese, Spanish
  0:29 See the original any time

  In the video, a sweep shows each email before and after translation. In Mail, the email simply opens already translated.

  #AppleMail #Mac #Translation
  ```
- **Script:**
  1. *(0–5 s)* A German email open in Mail, untranslated. "Apple Mail can't translate this email."
  2. *(5–20 s)* Mailkin setup: choose English, pick German, tick Mailkin in Mail › Settings › Extensions.
  3. *(20–35 s)* Open the same email: it's in English, banner "Translated from German". Scroll: links and table intact.
  4. *(35–45 s)* Options › Show Original, then "Always translate this sender".
  5. *(45–55 s)* A Japanese email opens translated. "25 languages, translated on your Mac. Nothing is sent anywhere."
  6. *(55–60 s)* mailkin.app — 30 emails free.
- After uploading, embed it on `/translate-email-apple-mail/` and add `VideoObject` structured data.

## Social posts

- **Mastodon / Bluesky / X:**
  > Apple Mail can translate a sentence, but not an email. So I built Mailkin: emails in 25 languages open already translated, right in Mail, on-device. 30 emails free, then pay once. https://mailkin.app
- **LinkedIn:**
  > If you work with suppliers, clients or colleagues abroad, you know the copy-paste-into-a-translator routine. I built Mailkin to end it for Apple Mail users: emails in other languages open translated in place, on your Mac, with nothing sent to a server. Would love feedback from anyone who reads email in more than one language. https://mailkin.app/?utm_source=linkedin
