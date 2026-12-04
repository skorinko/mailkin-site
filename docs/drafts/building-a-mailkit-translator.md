---
status: DRAFT for Dmitry to rewrite in his own voice before publishing
target: link from the Show HN first comment (16 Dec) and send to Michael Tsai / TidBITS
publish as: /guides/ or a new /blog/ section, English only, with Article JSON-LD
---

# What I learned building a MailKit extension that translates email in place

Apple Mail on the Mac can translate a sentence you select. It can't translate an email. I get mail in [German / Russian / …: fill in], so I built Mailkin, a Mail extension that does it automatically and on-device. This post is about how it works and the parts of MailKit and Apple's Translation framework that surprised me.

## The hook: a message "security" handler

MailKit gives extensions a few entry points: compose, content blocking, actions and message security. Only the last one sees, and can change, the message Mail is about to display. It exists for things like S/MIME or PGP: `decodedMessage(forMessageData:)` receives the raw RFC 822 bytes and can return different bytes, plus a banner.

So Mailkin is, as far as Mail knows, a decryption extension. It returns a rewritten message whose text is translated, and Mail renders that instead of the stored one. The stored message is never touched, which is why "Show Original" is instant and uninstalling leaves nothing behind.

Two constraints shape everything:

- **It's synchronous.** Mail calls the decoder and waits. Translation is async. Every millisecond I spend is a millisecond the email doesn't open.
- **Returning `nil` is the fast path.** Mail then renders the original with no banner and no re-serialization. Most email is already in your language, so the pipeline is ordered to say "nothing to do" as early and cheaply as possible.

## Cheapest checks first

1. Translation off: return `nil`.
2. Build a key for the message by scanning only the header block, no MIME parse.
3. A per-email or per-sender "don't translate" choice: `nil`.
4. Cached result: return it. Mail often decodes the same email twice within 300 ms, so this pays off immediately.
5. Only now parse the MIME, take up to 8,000 visible characters outside quoted replies, and detect the language.
6. Your language, a language you didn't pick, or a language pair that isn't downloaded: remember that and return `nil`.
7. Translate, splice the text back into the HTML, serialize, cache, return with a banner.

Parsing, detecting and serializing take 1–30 ms even for a 1.5 MB email. Translation is where the time goes.

## Language detection

I use fastText's lid.176 model, with `NLLanguageRecognizer` as a fallback. It scores all 176 languages in well under a millisecond. Two things mattered more than the model:

- **Sample size.** I started with 2,000 characters. A Spanish email whose first 2,000 characters were menus and links came out as something else. Now it's 8,000 visible characters, with entities, invisible padding and URLs removed.
- **Knowing when not to guess.** Apple can translate 25 languages. If an email is clearly Catalan, the closest translatable language is Spanish, and forcing it into Spanish produces nonsense. So if the best overall match is a language Apple can't translate and it clearly beats the best listed one, Mailkin leaves the email alone.

## Apple's Translation framework, without a window

The Translation framework arrived in macOS 15, but there you could only get a session from a SwiftUI view. A Mail extension has no view at decode time. macOS 26 added `TranslationSession(installedSource:target:)`, which works with no UI, and that one initializer is why Mailkin requires macOS 26.

Things I learned the hard way:

- **Installed pairs only.** There's no online fallback through the API. If German→English isn't downloaded, the session fails with `notInstalled`. Downloads need UI (`prepareTranslation()` shows the system sheet), so they happen in the Mailkin app during setup, never while you're reading.
- **Downloads are slow and opaque.** One pair took about ten minutes, and the API has no progress callback. The app polls `LanguageAvailability` and links to the System Settings page that does show progress.
- **Cost scales with characters.** Roughly 0.3–0.7 ms per character after warm-up; the first call pays for loading the model. Batching pieces into fewer requests was *slower*, and four parallel sessions barely helped.
- **The service is serial and doesn't cancel.** Apple's translation service handles one request at a time and keeps working on requests you've abandoned. A 90,000-character newsletter once blocked it for minutes. So emails over 20,000 characters wait for a click.
- **Keeping the HTML.** `AttributedString` translation drops markup, so I translate sentence by sentence with `<xN>` placeholder markers around links and formatting, and put the HTML back together afterwards. Quoted replies, scripts, URLs and email addresses are skipped.

With a 3-second budget per decode, slower translations finish in the background behind a "Translating…" banner and land in the cache for the next open.

## Mail quirks worth knowing if you build one of these

- **Attachments get downloaded again on every open.** With any message-security extension enabled, Mail loads emails with attachments through a different path that doesn't rebuild them from its split on-disk copy, so it re-fetches the whole message from the server, every time. Mailkin's own work on a 3.8 MB email was 13–22 ms; the open took 6–8 s, all of it Mail downloading. I've filed this with Apple. [add FB number]
- **Updates silently disconnect the extension.** If the extension is updated while Mail is running, Mail keeps showing it as enabled but stops calling it until Mail restarts. Mailkin now detects this and tells you to restart Mail.
- **Banners can crash Mail.** On macOS 26.1, returning a view controller from the banner action crashed Mail.app, so on older versions Mailkin draws its own banner inside the email instead.

## Privacy

All of this runs on the Mac. Email text never goes to a server, there's no account, and nothing is stored outside Mail except a local cache of translated results (capped at 2,000 emails / 300 MB) that you can clear. The app sends anonymous usage counts, which you can turn off in Settings › Privacy.

## Try it

Mailkin is at [mailkin.app](https://mailkin.app/) and on the Mac App Store. The first 30 translated emails are free, then it's a one-time €14.99. I'm happy to go deeper on any of this in the comments.

---

Fact sources: `mailkin/docs/translation-plan.md`, `mailkin/docs/known-limitations.md`, `MessageSecurityHandler.swift`. Check every number against the current build before publishing.
