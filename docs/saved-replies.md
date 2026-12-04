# Saved replies

For launch-week comments and support email. Adapt each one to the question; never paste one unchanged into a thread where it doesn't fit. Facts must match `src/_data/site.js` and the FAQ.

## Why macOS 26 only?

> Mailkin translates inside Mail without opening a window. macOS 26 is the first version that lets an app use Apple's on-device translation that way (`TranslationSession(installedSource:target:)`). Before that, the API only worked from a window on screen, which a Mail extension doesn't have. So there's no way to back-port it, sorry.

## It's installed but nothing gets translated

> Three things to check:
> 1. Mail › Settings › Extensions: Mailkin is ticked.
> 2. In the Mailkin app, the language of that email is in your list and shows "Installed". Languages download once from Apple and can take a few minutes.
> 3. If you just updated Mailkin, quit Mail and open it again. Mail stops using an extension that was updated while it was running.
> If it still doesn't work, reply with the email's language and your macOS version.

## App Store or direct download, which should I get?

> Same app and same price. The App Store version updates through the App Store and works with Family Sharing; the direct version updates itself and gets a license key by email. You can't install both at once. If you're unsure, the App Store version is simpler.

## Is my email sent anywhere?

> No. Translation uses Apple's on-device engine, so email text never leaves your Mac, and there's no account. The app sends anonymous usage counts (for example, how many emails were translated), never any content, and you can turn them off in Settings › Privacy.

## Emails with attachments open slowly

> That's Apple Mail: with any extension of this kind enabled, Mail downloads an email with attachments from the server again every time you open it. Mailkin's own work takes a fraction of a second. Small attachments aren't noticeable; large ones on a slow connection can take a few seconds. I've reported it to Apple. Emails without attachments aren't affected.

## Does it translate what I write?

> Not yet: it translates the emails you receive. Translating replies is next on my list.

## Why not a subscription / why not free?

> It's a one-time €14.99 / US$14.99 after 30 free translated emails, because translation runs on your Mac and costs me nothing per email. No subscription.

## Refund

> Direct purchases: full refund within 14 days, just reply with the email you bought with. App Store purchases are refunded by Apple at reportaproblem.apple.com.

## Press or creator asking for a key

> Thanks for your interest! Here's a license key for the direct version: `<KEY>` (download at https://mailkin.app/download). Press kit with screenshots and facts: https://mailkin.app/press/. Happy to answer anything, including how it works with MailKit.

Issue the key through the license Worker's press path (`source=press`), so it doesn't count as a sale.

## Language X isn't supported

> Mailkin uses Apple's on-device translation, which covers 25 languages today. When Apple adds languages, Mailkin picks them up. Which language do you need? I'll pass it on to Apple too.
