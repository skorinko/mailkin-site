# Press emails: English and German (send 15–16 Dec 2026)

Ready-to-send texts for the outlets in [press-contacts.md](press-contacts.md). Addresses come from that sheet (each was printed on the outlet's own page, checked 4 Dec 2026).

**Before sending**

- `KEY` stands for the outlet's press license key. Keys were issued on 15 Dec 2026 and are in `~/Mailkin/launch-assets/press/press-emails-with-keys.md`, outside this public repository. Never put a key in this file.
- Send one email at a time, from your own address, attach nothing.
- If you have a true personal line for a writer (a piece of theirs you read), put it first. Don't invent one.
- Log each send in the Status column of press-contacts.md.

| # | Outlet | To | Text |
|---|---|---|---|
| 1 | Michael Tsai | mjt@mjtsai.com | [E1](#e1-michael-tsai) |
| 2 | TidBITS (Adam Engst) | ace@tidbits.com | [E2](#e2-tidbits) |
| 3 | MacStories (John Voorhees) | voorhees@macstories.net | [E3](#e3-macstories) |
| 4 | Six Colors (Jason Snell) | jsnell@sixcolors.com | [E4](#e4-six-colors) |
| 5 | MacSparky (David Sparks) | desk@macsparky.com | [E5](#e5-macsparky) |
| 6 | Cult of Mac | reviews@cultofmac.com | [E6](#e6-cult-of-mac) |
| 7 | 9to5Mac | tips@9to5mac.com | [E7](#e7-news-tip-lines) |
| 8 | AppleInsider | news@appleinsider.com | [E7](#e7-news-tip-lines) |
| 9 | MacRumors | form https://www.macrumors.com/share.php, or tips@macrumors.com with subject "MacRumors Submission" | [E7](#e7-news-tip-lines) |
| 10 | The Mac Observer | form https://www.macobserver.com/contact/ | [E7](#e7-news-tip-lines) |
| 11 | Birchtree (Matt Birchler) | no email; Mastodon @matt_birchler@mastodon.social | [E8](#e8-birchtree-mastodon) |
| 12 | iFun.de | ifun.de@gmail.com | [D1](#d1-ifunde) |
| 13 | appgefahren.de | support@appgefahren.de | [D2](#d2-appgefahrende) |
| 14 | Macwelt (Stephan Wiesend) | redaktion@macwelt.de | [D3](#d3-macwelt) |
| 15 | Mac & i (heise) | form https://www.heise.de/mac-and-i/kontakt/ | [D4](#d4-mac--i) |
| 16 | Mac Life | news@maclife.de | [D5](#d5-mac-life) |
| 17 | apfelpage.de | support@apfelpage.de | [D6](#d6-apfelpagede) |

Not in this round: AppAddict (Lou Plummer is on hiatus; write in January), The Sweet Setup (inactive).

---

## English

### E1 Michael Tsai

**To:** mjt@mjtsai.com

**Subject:** A MailKit security handler that translates email (write-up)

> Hi Michael,
>
> You wrote about Mail app extensions when MailKit was announced in 2021, so this may interest you. I used the message security handler, the one made for decryption, to translate incoming email in place, and wrote up how it works and what I ran into: a MIME parser in C, fastText for language detection, Apple's Translation framework, and three Mail quirks (for example, Mail downloads emails with attachments again on every open when any security extension is enabled).
>
> https://mailkin.app/blog/apple-mail-translation-mailkit/
>
> The app is called Mailkin. If you want to try it, here is a license key:
>
> KEY
> (It unlocks the version downloaded from https://mailkin.app/: open Mailkin, click Unlock and paste the key.)
>
> Thanks,
> Dmitry Skorinko

### E2 TidBITS

**To:** ace@tidbits.com

**Subject:** Mailkin: Apple Mail translates whole emails, on the Mac

> Hi Adam,
>
> I know TidBITS doesn't take press releases, so this is a personal note from the developer.
>
> Apple Mail can translate a sentence you select, but not an email. I live in Spain and got tired of pasting my mail into Google Translate, so I built Mailkin, a Mail extension: you open an email in Spanish, German or any of 25 languages, and Mail shows it already translated, in place, with its layout.
>
> Two things are unusual. It works through MailKit's message security hook, the one made for decryption. And translation runs on the Mac with Apple's own Translation framework, so email never leaves the Mac and there is no account.
>
> 30 emails are free, then it's $14.99 once. It needs macOS 26.
>
> A license key for you:
>
> KEY
> (It unlocks the version downloaded from https://mailkin.app/: open Mailkin, click Unlock and paste the key.)
>
> How it works inside: https://mailkin.app/blog/apple-mail-translation-mailkit/
> Screenshots and facts: https://mailkin.app/press/
>
> Thanks for reading,
> Dmitry Skorinko

### E3 MacStories

**To:** voorhees@macstories.net

**Subject:** Mailkin: a MailKit extension that translates email in place (key inside)

> Hi John,
>
> I'm an independent Mac developer. I know MacStories only writes about apps you've used, so here is a license key first:
>
> KEY
> (It unlocks the version downloaded from https://mailkin.app/: open Mailkin, click Unlock and paste the key.)
>
> Mailkin is a Mail extension that translates incoming email inside Apple Mail. You open an email in German, Japanese or any of 25 languages and it's already in your language, in place, with its layout, links and images. "Show Original" brings the original back.
>
> It runs on Apple's on-device Translation framework, so email never leaves the Mac and there is no account. 30 emails are free, then $14.99 once. It needs macOS 26.
>
> 44-second demo: https://youtu.be/wtt0iVin7iQ
> Press kit: https://mailkin.app/press/
>
> Thanks,
> Dmitry Skorinko

### E4 Six Colors

**To:** jsnell@sixcolors.com

**Subject:** Apple's Translation framework, filling a gap in Apple's own Mail

> Hi Jason,
>
> Back in 2021 Six Colors wrote about what MailKit extensions might make possible. Here is one I didn't expect to be possible myself.
>
> Apple Mail on the Mac can translate selected text but not an email. Mailkin does it with Apple's own parts: MailKit's message security hook to replace what Mail shows, and the on-device Translation framework to translate it. You open a foreign-language email and it's already translated, in place. Nothing leaves the Mac and there is no account.
>
> 30 emails are free, then $14.99 once. It needs macOS 26.
>
> A license key if you'd like to try it:
>
> KEY
> (It unlocks the version downloaded from https://mailkin.app/: open Mailkin, click Unlock and paste the key.)
>
> How it works: https://mailkin.app/blog/apple-mail-translation-mailkit/
> Press kit: https://mailkin.app/press/
>
> Thanks,
> Dmitry Skorinko

### E5 MacSparky

**To:** desk@macsparky.com

**Subject:** For people who get email in other languages: Mailkin for Apple Mail

> Hi David,
>
> A small tool for an email workflow you may know from listeners: mail that arrives in another language. Mailkin is an Apple Mail extension that shows those emails already translated, in place, so there is no copying into a translator. You can set it per sender or per language, and "Show Original" is one click.
>
> It translates on the Mac with Apple's Translation framework: no account, nothing sent anywhere. 30 emails free, then $14.99 once. It needs macOS 26.
>
> A license key for you:
>
> KEY
> (It unlocks the version downloaded from https://mailkin.app/: open Mailkin, click Unlock and paste the key.)
>
> 44-second demo: https://youtu.be/wtt0iVin7iQ
>
> No reply needed. Thanks for reading,
> Dmitry Skorinko

### E6 Cult of Mac

**To:** reviews@cultofmac.com

**Subject:** Review key: Mailkin translates whole emails inside Apple Mail

> Hello,
>
> I'm an independent Mac developer. Apple Mail can translate a selected sentence, but not a whole email. Mailkin is a Mail extension that does it automatically: open an email in German, Japanese or any of 25 languages and Mail shows it translated, in place, with its layout.
>
> It uses Apple's on-device translation, so email never leaves the Mac and there is no account. 30 emails free, then $14.99 once. It needs macOS 26.
>
> Review key:
>
> KEY
> (It unlocks the version downloaded from https://mailkin.app/: open Mailkin, click Unlock and paste the key.)
>
> 44-second demo: https://youtu.be/wtt0iVin7iQ
> Press kit with screenshots: https://mailkin.app/press/
>
> Thanks,
> Dmitry Skorinko

### E7 News tip lines

**To:** tips@9to5mac.com · news@appleinsider.com · MacRumors: form https://www.macrumors.com/share.php (or tips@macrumors.com, subject "MacRumors Submission") · The Mac Observer: form https://www.macobserver.com/contact/

For 9to5Mac, AppleInsider, MacRumors and The Mac Observer. In a form, paste the body and use the subject as the title.

**Subject:** New Mac app: Mailkin translates whole emails inside Apple Mail, on-device

> Hello,
>
> A tip from the developer: Mailkin is a new extension for Apple Mail on the Mac that translates whole emails automatically. Mail itself can only translate selected text.
>
> - Open an email in any of 25 languages and it appears translated, in place, with its layout.
> - Translation runs on the Mac with Apple's Translation framework: email never leaves the Mac, no account.
> - Free for 30 emails, then $14.99 once, no subscription. Mac App Store and direct download. Requires macOS 26.
>
> Site: https://mailkin.app/
> Press kit: https://mailkin.app/press/
> Demo (44 s): https://youtu.be/wtt0iVin7iQ
>
> I can send a license key to whoever wants to try it.
>
> Dmitry Skorinko

### E8 Birchtree (Mastodon)

**To:** Mastodon @matt_birchler@mastodon.social (no email)

Fits Mastodon's 500 characters. A public reply or mention, since he lists no email.

> @matt_birchler Hi Matt, I'm an indie Mac developer. I made Mailkin, an Apple Mail extension that translates whole emails in place, on-device (Mail itself only translates selected text). If you'd like to try it, I'll gladly send a license key. 44-second demo: https://youtu.be/wtt0iVin7iQ

---

## German

Written by Claude, not read by a native speaker. iFun and appgefahren are addressed with "ihr", the others with "Sie".

### D1 iFun.de

**To:** ifun.de@gmail.com

**Betreff:** Mailkin: Apple Mail übersetzt ganze E-Mails, direkt auf dem Mac

> Hallo zusammen,
>
> ich bin unabhängiger Mac-Entwickler und lese, dass ihr oft über kleine Mac-Werkzeuge berichtet. Vielleicht passt dieses dazu.
>
> Apple Mail kann markierten Text übersetzen, aber keine ganze E-Mail. Mailkin ist eine Mail-Erweiterung, die das automatisch erledigt: Fremdsprachige E-Mails in 25 Sprachen erscheinen beim Öffnen direkt auf Deutsch, an Ort und Stelle und mit ihrem Layout.
>
> Übersetzt wird mit Apples On-Device-Übersetzung. Die E-Mails verlassen den Mac nie, und es gibt kein Konto. 30 E-Mails sind gratis, danach einmalig 14,99 €, kein Abo. Voraussetzung ist macOS 26.
>
> Ein Lizenzschlüssel zum Ausprobieren:
>
> KEY
> (Er gilt für die Version von https://mailkin.app/de/: Mailkin öffnen, auf „Unlock“ klicken und den Schlüssel einfügen.)
>
> Seite: https://mailkin.app/de/
> Screenshots: https://mailkin.app/press/
> Video (44 s, englisch): https://youtu.be/wtt0iVin7iQ
>
> Viele Grüße
> Dmitry Skorinko

### D2 appgefahren.de

**To:** support@appgefahren.de

**Betreff:** Neue Mac-App: Mailkin übersetzt ganze E-Mails in Apple Mail

> Hallo zusammen,
>
> ich bin unabhängiger Mac-Entwickler und möchte euch meine neue App vorstellen.
>
> Apple Mail kann markierten Text übersetzen, aber keine ganze E-Mail. Mailkin ist eine Mail-Erweiterung, die das automatisch erledigt: Fremdsprachige E-Mails in 25 Sprachen erscheinen beim Öffnen direkt auf Deutsch, an Ort und Stelle und mit ihrem Layout.
>
> Übersetzt wird mit Apples On-Device-Übersetzung. Die E-Mails verlassen den Mac nie, und es gibt kein Konto. 30 E-Mails sind gratis, danach einmalig 14,99 €, kein Abo. Es gibt Mailkin im Mac App Store und als Direktdownload, Voraussetzung ist macOS 26.
>
> Ein Lizenzschlüssel zum Ausprobieren:
>
> KEY
> (Er gilt für die Version von https://mailkin.app/de/: Mailkin öffnen, auf „Unlock“ klicken und den Schlüssel einfügen.)
>
> Seite: https://mailkin.app/de/
> Screenshots: https://mailkin.app/press/
>
> Viele Grüße
> Dmitry Skorinko

### D3 Macwelt

**To:** redaktion@macwelt.de

**Betreff:** Apple Mail übersetzt keine ganzen E-Mails. Diese Erweiterung schon, direkt auf dem Mac

> Guten Tag Herr Wiesend,
>
> ich bin unabhängiger Mac-Entwickler und schreibe Ihnen, weil Sie bei der Macwelt macOS und Software betreuen.
>
> Apple Mail kann markierten Text übersetzen, aber keine ganze E-Mail. Mailkin ist eine Mail-Erweiterung, die das automatisch erledigt: Fremdsprachige E-Mails in 25 Sprachen erscheinen beim Öffnen direkt auf Deutsch, an Ort und Stelle und mit ihrem Layout.
>
> Übersetzt wird mit Apples On-Device-Übersetzung. Die E-Mails verlassen den Mac nie, und es gibt kein Konto. 30 E-Mails sind gratis, danach einmalig 14,99 €, kein Abo. Voraussetzung ist macOS 26.
>
> Ein Lizenzschlüssel für Sie:
>
> KEY
> (Er gilt für die Version von https://mailkin.app/de/: Mailkin öffnen, auf „Unlock“ klicken und den Schlüssel einfügen.)
>
> Seite: https://mailkin.app/de/
> Pressematerial: https://mailkin.app/press/
>
> Für Fragen stehe ich gern zur Verfügung.
>
> Viele Grüße
> Dmitry Skorinko

### D4 Mac & i

**To:** form https://www.heise.de/mac-and-i/kontakt/ (no email)

Goes into the form "der Redaktion etwas mitteilen". The technical angle comes first.

**Betreff:** MailKit-Erweiterung übersetzt E-Mails lokal auf dem Mac, über den Security-Handler

> Guten Tag,
>
> ich bin unabhängiger Mac-Entwickler. Vielleicht ist das technisch für Sie interessant: Mailkin übersetzt eingehende E-Mails direkt in Apple Mail und nutzt dafür den Message-Security-Handler von MailKit, der eigentlich für das Entschlüsseln gedacht ist. Die Erweiterung gibt Mail eine übersetzte Fassung der Nachricht zurück; die gespeicherte E-Mail bleibt unverändert.
>
> Übersetzt wird ausschließlich lokal mit Apples Translation-Framework. Die E-Mails verlassen den Mac nie, und es gibt kein Konto. 25 Sprachen, 30 E-Mails gratis, danach einmalig 14,99 €. Voraussetzung ist macOS 26.
>
> Wie es intern funktioniert (englisch): https://mailkin.app/blog/apple-mail-translation-mailkit/
> Seite: https://mailkin.app/de/
> Pressematerial: https://mailkin.app/press/
>
> Gern schicke ich Ihnen einen Lizenzschlüssel.
>
> Viele Grüße
> Dmitry Skorinko

### D5 Mac Life

**To:** news@maclife.de

**Betreff:** Mailkin: Apple Mail übersetzt ganze E-Mails, direkt auf dem Mac

> Guten Tag,
>
> ich bin unabhängiger Mac-Entwickler. Sie haben E-Mail-Apps für den Mac getestet; Mailkin ist eine Ergänzung für alle, die bei Apple Mail bleiben.
>
> Apple Mail kann markierten Text übersetzen, aber keine ganze E-Mail. Mailkin ist eine Mail-Erweiterung, die das automatisch erledigt: Fremdsprachige E-Mails in 25 Sprachen erscheinen beim Öffnen direkt auf Deutsch, an Ort und Stelle und mit ihrem Layout.
>
> Übersetzt wird mit Apples On-Device-Übersetzung. Die E-Mails verlassen den Mac nie, und es gibt kein Konto. 30 E-Mails sind gratis, danach einmalig 14,99 €, kein Abo. Voraussetzung ist macOS 26.
>
> Ein Lizenzschlüssel für die Redaktion:
>
> KEY
> (Er gilt für die Version von https://mailkin.app/de/: Mailkin öffnen, auf „Unlock“ klicken und den Schlüssel einfügen.)
>
> Seite: https://mailkin.app/de/
> Pressematerial: https://mailkin.app/press/
>
> Viele Grüße
> Dmitry Skorinko

### D6 apfelpage.de

**To:** support@apfelpage.de

**Betreff:** App-Tipp: Mailkin übersetzt ganze E-Mails in Apple Mail auf dem Mac

> Hallo zusammen,
>
> ein App-Tipp vom Entwickler: Mailkin ist eine neue Erweiterung für Apple Mail auf dem Mac. Fremdsprachige E-Mails in 25 Sprachen erscheinen beim Öffnen direkt auf Deutsch, mit ihrem Layout. Apple Mail selbst übersetzt nur markierten Text.
>
> Übersetzt wird lokal mit Apples On-Device-Übersetzung, ohne Konto. 30 E-Mails sind gratis, danach einmalig 14,99 €. Voraussetzung ist macOS 26.
>
> Seite: https://mailkin.app/de/
> Screenshots: https://mailkin.app/press/
>
> Gern schicke ich einen Lizenzschlüssel.
>
> Viele Grüße
> Dmitry Skorinko
