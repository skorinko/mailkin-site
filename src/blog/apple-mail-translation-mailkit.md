---
title: "Is MailKit dead? Not quite, I made it translate emails"
short: How Mailkin translates email in Apple Mail
description: "How Mailkin translates emails inside Apple Mail: a MailKit security handler made for decryption, a MIME parser in C, fastText language detection and Apple's on-device Translation framework."
published: 2026-12-15
updated: 2026-12-15
readingTime: 6
---

<p class="answer">Apple Mail on the Mac can't translate emails. I made an extension that makes it happen, right in the reading pane and on your Mac. To do it I used the only MailKit hook that can change what you see, the one made for decrypting messages.</p>

<figure class="post-media">
  <video src="/assets/blog-demo-loop-720p.mp4" poster="/assets/blog-demo-loop-poster.jpg" width="1280" height="720" autoplay loop muted playsinline aria-label="A German email in Apple Mail turns into English"></video>
  <figcaption>A German email in Apple Mail, translated in place by Mailkin.</figcaption>
</figure>

I like the Mail.app for Mac. I like the simplicity, the always-available offline mail history. The local mail client gives me a feeling of ownership of my emails. On the one hand, I'm not really a demanding superuser, and on the other, the Mail.app provides probably 95% of what every other mail client out there provides, so I always felt like we found each other. Every time I buy a new Mac it is there, not super powerful and not without glitches, but a good workhorse that I can rely on.

Still, the Mail.app sometimes feels like an empty room, and I want to add something, make it a little more pretty, a little more capable. Once in a while I need to open the Gmail web client to do some very specific stuff. It's rare but annoying, especially considering that Mail.app has an extension mechanism specifically to solve all the limitations of the basic mail client.

This extension mechanism (aka the MailKit framework), through which developers are supposed to add new features to the client, is so limited that the market for Mail extensions virtually doesn't exist. Once you read the docs on what is available to do, you are really surprised that this framework exists at all. Cutting out tracking pixels and decrypting encrypted emails come to mind first, and then... then the ideas end, and you already think of switching to making Safari extensions or really anything else that brings more usefulness to this world.

One thing I always wanted to add right into the Mail.app is the ability to automatically translate other languages. After moving to Spain years ago, I relied heavily on tools like Google Translate for my written communication. Copy, translate somewhere else: that's how it works in Mail.app even now, despite web Gmail having had an integrated translate option for many years.

I started to dig deeper into MailKit earlier this year, hoping for any kind of trick or workaround that could allow the translation functionality, and I found that the security handler that is supposed to decode encrypted messages can actually do what I need: replace the content of an email with something else for the user. That is essentially the function of decoding: you don't want to see encrypted garbage, you want to see the actual message.

Simplified, the whole handler looks like this:

```swift
import MailKit

class MessageSecurityHandler: NSObject, MEMessageSecurityHandler {

    // Mail calls this for every email it is going to show
    // and waits for the answer.
    func decodedMessage(forMessageData messageData: Data) -> MEDecodedMessage? {
        // nil means "nothing to decode", Mail shows the original email.
        guard let translated = translate(messageData) else { return nil }

        return MEDecodedMessage(
            data: translated.rawMime,   // Mail shows this instead of the original
            securityInformation: MEMessageSecurityInformation(
                signers: [],
                isEncrypted: false,     // otherwise Mail shows "Security: Encrypted"
                signingError: nil,
                encryptionError: nil),
            context: nil,
            banner: MEDecodedMessageBanner(
                title: "Translated from German",
                primaryActionTitle: "Options",
                dismissable: false))
    }
}
```

Raw bytes in, raw bytes out, plus a banner above the email. Everything else happens inside that `translate` call.

Two problems immediately arose. The first is that this handler was created only for encryption (the so-called security handler) and not for any other possible email transformation.

The second is that the mechanism gives you the whole raw MIME, and you need to return another (changed) raw MIME. And now imagine a translation service for email in these circumstances:

<ol class="pipeline">
  <li>The raw MIME must be parsed with a MIME parser</li>
  <li>The needed MIME part must be found</li>
  <li>This MIME part must be decoded from Base64 or quoted-printable encoding</li>
  <li>The HTML from the MIME part must be parsed</li>
  <li>All the visible significant text should be extracted with its exact place in the HTML</li>
  <li>Based on this extracted text, you need to detect the language of the message</li>
  <li>If you can detect the language and can translate it, you do it and insert the translated texts back into the HTML</li>
  <li>Then you assemble this matryoshka back to HTML, back to a MIME part and back to raw MIME.</li>
</ol>

It took me a few months to test this wrapping-unwrapping on my corpus of 10,000+ emails to achieve a result that I can really shape into a product for other users. I called it Mailkin.

I started by testing all the available open-source MIME parsers and ended up writing my own in C.

For language detection I use fastText's lid.176 model. It's the compressed version, less than 1 MB, so it ships right inside the extension. It knows 176 languages and gives the answer in less than a millisecond, so I just run it for every email. Apple has its own detector, NLLanguageRecognizer, and I keep it as a fallback in case fastText is not loaded or does not work for some reason. I check the first 8,000 significant characters of every email, because in my experience the detection can fail on the headers, links and URLs that come at the beginning. I also ask fastText for the top 5 languages, not just one, and choose the best one from the languages the user turned on.

For translation I'm lucky that Apple's amazing Translation framework already exists, built into macOS. The huge benefit is that the translation happens locally on your machine. You need to download the languages, and the operating system provides a UI for it. The Translation framework appeared in macOS 15, but only since macOS 26 can you just call `TranslationSession(installedSource:target:)` without a SwiftUI view.

All of this does not hurt the speed: a common email opens in half a second.

<aside class="quirks">
  <p>A few Mail quirks that I found on the way are worth mentioning. If you ever build something on the security handler, you will meet them too.</p>
  <ol>
    <li>Mail.app downloads emails with attachments again on every open if any extension with a security handler is enabled. It downloads the whole message from the server again, every time you open it. For big attachments it can take seconds. With the extension turned off the same email opens instantly.</li>
    <li>Any extension update silently disconnects the extension. It still seems connected but just stops working. In my case I ask the users to restart Mail after every update.</li>
    <li>The banner that an extension shows above the email can crash the whole Mail.app on macOS 26. So Mailkin draws its own top banner inside the email (I'm inserting a piece of HTML), and uses Mail's banner only on macOS 27.</li>
  </ol>
</aside>

I submitted my app for App Store review, honestly without much hope that it would be approved. The security handler was made with encrypted email in mind, and I use it for translation. I thought the only way to distribute my product would be to sell it from my site. But I was very surprised to be wrong! The app was approved, and some bugfix updates have already been approved as well. I haven't found another Mail extension that translates emails this way, maybe just nobody has tried it before. I'm happy that Apple's reviewers recognised my uncommon approach, because I believe it can help many people struggling with copy-paste juggling just to understand their email.

Try it. Mailkin is available at <a href="/download" data-track="download" data-placement="blog_post">mailkin.app</a> and on the Mac App Store. The first 30 translated emails are free, then it's a one-time €14.99.
