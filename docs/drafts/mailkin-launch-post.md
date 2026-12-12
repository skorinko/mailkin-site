# I taught Apple Mail to translate emails, using the hook made for decryption

Apple Mail on the Mac can't translate an email, only a piece of text you select. I made an extension that translates the whole email automatically, right in the reading pane and on your Mac. To do it I used the only MailKit hook that can change what you see: the one made for decrypting messages. This is the story and how it works inside.

![A German email in Apple Mail turns into English](https://mailkin.app/assets/press/mailkin-demo-loop.gif)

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

The raw MIME must be parsed with a MIME parser ->  
The needed MIME part must be found ->  
This MIME part must be decoded from Base64 or quoted-printable encoding ->  
The HTML from the MIME part must be parsed ->  
All the visible significant text should be extracted with its exact place in the HTML ->  
Based on this extracted text, you need to detect the language of the message ->  
If you can detect the language and can translate it, you do it and insert the translated texts back into the HTML ->  
Then you assemble this matryoshka back to HTML, back to a MIME part and back to raw MIME.

It took me a few months to test this wrapping-unwrapping on my corpus of 10,000+ emails to achieve a result that I can really shape into a product for other users. I called it Mailkin.

I started by testing all the available open-source MIME parsers and ended up writing my own in C.

For language detection I use fastText's lid.176 model. It's the compressed version, less than 1 MB, so it ships right inside the extension. It knows 176 languages and gives the answer in less than a millisecond, so I can run it on every email without thinking about it. Apple has its own detector, NLLanguageRecognizer, and I keep it as a fallback in case the fastText model can't be loaded.

The model was the easy part. What to feed it and what to do with the answer took much more time. First I was taking the first 2,000 significant characters of the message. Then I found a Spanish newsletter detected as English, because its first 2,000 characters were a menu, a header and a bunch of links. Now I take up to 8,000 characters of the visible text only: no quoted replies, no URLs, no HTML entities, no invisible padding that marketing emails love to put at the top.

Then the answer. I don't take just the top language, I ask fastText for the top 5 candidates with their scores and choose the best one from the languages the user turned on. If the score is lower than 0.5, I don't translate automatically. Usually that's an email with mixed languages or with almost no text, so I only show a banner where the user can choose the language. And there is one more case I didn't expect: an email in Catalan. Apple can't translate Catalan, the closest language it has is Spanish, and if you translate Catalan as Spanish you get nonsense. So when a language outside the user's list beats the best language from the list by two times or more, I leave the email alone.

```swift
let candidates = detector.candidates(for: sample, k: 5)   // "es" 0.91, "ca" 0.05, "pt" 0.02…
let top = candidates[0]
let bestListed = candidates.first { userLanguages.contains($0.code) }

if !userLanguages.contains(top.code), top.score > 2.0 * (bestListed?.score ?? 0) {
    return .other(top.code)        // Catalan clearly won: don't touch the email
}
guard let chosen = bestListed else { return .unknown }
return .listed(chosen.code, lowConfidence: chosen.score < 0.5)
```

For translation I use Apple's Translation framework, which is built into macOS. You download the languages you need right into your system, and the translation happens locally on your machine, nothing is sent anywhere. The framework appeared in macOS 15, but there you could get a translation session only from a SwiftUI view, and a Mail extension has no view at the moment the email is decoded. macOS 26 added `TranslationSession(installedSource:target:)`, which works without any UI, and this one initializer is the reason Mailkin requires macOS 26.

It works only with the language pairs that are already downloaded. The download needs UI, so it happens in the Mailkin app during the setup and never while you are reading your email. Since macOS 26.4 there are two sets of models, low latency and high fidelity. I prefer the low latency ones, because Mail is waiting for me, and use the high fidelity ones only if they are the only ones installed.

Mail is waiting for me literally: the security handler is synchronous and the Translation framework is async. So I start the translation in a detached task and block the handler on a semaphore with a time budget of 3 seconds. If the translation is done in time, the email opens already translated. If not, I return the original with a "Translating…" banner, the work continues in the background, and the result goes to the cache and the email reloads. Emails longer than 20,000 characters are not translated automatically at all, they wait for a click.

```swift
let done = DispatchSemaphore(value: 0)

let task = Task.detached(priority: .userInitiated) {
    let session = TranslationSession(installedSource: german, target: english)
    let requests = sentences.enumerated().map {
        TranslationSession.Request(sourceText: $0.element, clientIdentifier: String($0.offset))
    }
    let responses = try await session.translations(from: requests)
    // put every response back by its clientIdentifier
    done.signal()
}

if done.wait(timeout: .now() + budget) == .timedOut {
    task.cancel()   // Mail gets the original now, a background job finishes the translation
}
```

The last problem is that Apple translates text, not HTML, and all the links and bold text live inside the sentences. If I translate every piece of text separately, the sentences fall apart and the translation is bad. So I collect the whole sentence, replace every inline tag with a numbered marker like `<x1>…</x1>`, and send all the sentences of the email in one batch. Apple's translator keeps these markers in place, and after the translation I put the original tags back. Sometimes it breaks the markers, and then I translate this sentence piece by piece, so no tag is lost.

```
HTML:        Bitte <b>bis Freitag</b> über <a href="https://…">das Portal</a> bezahlen.
Sent:        Bitte <x1>bis Freitag</x1> über <x2>das Portal</x2> bezahlen.
Received:    Please pay via <x2>the portal</x2> <x1>by Friday</x1>.
Back in:     Please pay via <a href="https://…">the portal</a> <b>by Friday</b>.
```

In the end the latency is good. Everything except the translation itself (parsing, detection, assembling it all back) takes 1–30 ms, even for a 1.5 MB email. The translation costs about 0.3–0.7 ms per character on my Mac: a usual email of 1,500 characters takes about half a second, and the first email after a pause about a second, because the model has to be loaded. And when you open the same email again, it comes from the cache instantly.

There are also a few Mail quirks that I found on the way. If you ever build something on the security handler, you will meet them too.

Mail downloads emails with attachments again on every open. Mail stores a received email with attachments split: the text in one file, each attachment separately. When any extension with a security handler is enabled, Mail doesn't assemble the email from these pieces, it downloads the whole message from the server again, every time you open it. On my 3.8 MB test email with a PDF, Mailkin's own work was 13–22 ms, and the open took 6–8 seconds, all of it was Mail downloading. With the extension turned off the same email opens instantly. Emails without attachments are not affected. I can't fix it from my side, MailKit has no call for that.

An update silently disconnects the extension. If the app is updated while Mail is running, macOS removes the running instances of the extension. Mail still shows it as enabled in Settings, nothing looks wrong, but it never calls the extension again until you restart Mail. Now Mailkin detects this and asks you to restart Mail.

The banner can crash Mail. Mail can show a banner above the email with a button, and on macOS 26 a click on this button could crash Mail.app. So on macOS 26 Mailkin draws its own banner inside the email, and uses Mail's banner only on macOS 27.

I submitted my app for App Store review, honestly without much hope that it would be approved. The security handler was made with encrypted email in mind, and I use it for translation. I don't hide anything: the app is called a Mail translator and says exactly what it does, it uses only the public MailKit API, it never changes the email stored in your mailbox, and it doesn't touch signed or encrypted emails at all. Still, I thought the only way to distribute my product would be to sell it from my site. But I was very surprised to be wrong! The app was approved, and some bugfix updates have already been approved as well. I haven't found another Mail extension that translates emails this way, so maybe just nobody has tried it before. I'm really happy that Apple's reviewers recognised my uncommon approach and approved my app. I truly believe it can help many people struggling with copy-paste juggling just to understand their email.

Try it. Mailkin is available at mailkin.app and on the Mac App Store. The first 30 translated emails are free, then it's a one-time €14.99. I'm happy to go deeper on any of this in the comments.
