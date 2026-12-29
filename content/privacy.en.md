# Privacy Policy

Effective Date: 2026-12-29 · Version 1.7

This Privacy Policy ("Policy") explains how Oleh Herasymenko ("we", "us", "our") collects, uses and protects your personal information when you use the mobile application Eduvia (the "App").

We wrote this Policy in plain language on purpose. Many of our users read it through a translator, and a privacy policy is only useful if you can understand it.

This Policy complies with the EU General Data Protection Regulation (GDPR).

**Data Controller**

Oleh Herasymenko
Röntgenstraße 5
88048 Friedrichshafen
Deutschland
Email: <thevaltorna@gmail.com>
Website: <https://geteduvia.com>

## The short version

- Eduvia is a speaking practice app with an AI voice tutor. To work, it must process your voice and remember what you talk about.
- **We never store your voice.** So that the tutor can understand you, your speech is turned into text during the conversation. In the new version of the App, our server sends the audio for this through the service OpenRouter to ElevenLabs' speech recognition; both are US companies, and under their contractual commitments neither keeps the audio or the text once the request has been answered, with the exceptions named in Section 4. In older versions of the App, and whenever this conversion fails for an utterance, the audio goes to Google's Gemini AI in the EU as before; there it may sit in a cache for up to 24 hours (Section 4). We ourselves never keep audio, neither in files nor in our database; only in the set-phrase (Redemittel) exercise does your spoken answer lie briefly in a temporary file, and it is deleted afterwards (Section 4). Only text transcripts are saved.
- **Conversations are saved as text** for as long as your account exists. In the App you cannot currently delete a single conversation yourself. Write to us and we will delete a specific conversation or a Tutor Memory entry for you, usually within a few days and within one month at the latest. You can delete your whole account yourself in the App at any time.
- **The tutor remembers you.** After the placement conversation and after each free conversation, the AI saves short personal facts you shared (for example, about your job or family) so the next conversation can continue naturally.
- **Your conversations and learning data live in Frankfurt, Germany (EU).** Google's Gemini model, which generates the tutor's replies, runs in the EU too, and Google does not train models on it. Processed outside the EU are: turning your speech into text in the new version of the App (OpenRouter and ElevenLabs, Section 4), your sign-in (Firebase Authentication), crash reports, analytics (only with your consent), push delivery and subscription management (RevenueCat); the safeguards are listed in Section 5.
- **We record how you use the App only if you say yes.** The newest version of the App counts basic steps without conversation content, and crash reports are on; you can switch both off in your profile (Section 7).
- **The website uses the Meta Pixel only if you agree** in its cookie banner, to measure our ads. The App does not use it.
- **Reminders are scheduled on your phone.** If you allow notifications, our server also stores your device's push token so that we can send you notifications (Section 6).
- We **do not sell** your data and **do not share it** with examination organizations or language schools. We hand data to an authority only where a law or a court order obliges us to in an individual case; we do not report anything to immigration offices, the Jobcenter or BAMF on our own initiative.
- You can **export your data** as a JSON file and **delete your account** directly in the App.

## 1. The words we use

- **Personal Data**: any information relating to an identified or identifiable person.
- **Processing**: anything done with personal data: collecting, storing, using, disclosing or deleting it.
- **Controller**: Oleh Herasymenko, who decides why and how personal data is processed.
- **You, User**: any person who uses the App.
- **App**: the mobile application Eduvia, available on the App Store and on Google Play.
- **AI Tutor ("Thorsten")**: the automated voice tutor in the App. It runs conversation practice in German and generates feedback using Google's Gemini models; in the new version of the App, your speech is turned into text for this by ElevenLabs' speech recognition, which we use through OpenRouter (Section 4). Thorsten is software, not a human.
- **Practice Session**: a spoken exercise with the AI Tutor: a free conversation, the placement conversation, one of the role-play scenarios, a conversation about a picture or a short question round.
- **Voice Data**: the audio of your speech captured during a Practice Session.
- **Transcript**: the text record of a Practice Session: your utterances as recognized by the AI, the tutor's replies, and the corrections, hints and translations shown to you.
- **Tutor Memory**: short personal facts that the AI automatically extracts from your conversations so the tutor can remember you between sessions.
- **Learning Profile**: your native language, interface language, self-assessed level, interests and learning goal.

## 2. What Eduvia is

Eduvia is an app for practicing spoken German with an AI voice tutor. It offers free conversation, more than 200 role-play scenarios from A1 to C1, live corrections, an analysis after each session in your own language, a long-term tutor memory, a vocabulary trainer with spaced repetition, progress statistics, translation of any tutor phrase and, depending on the version of the App, short reading texts. The new version of the App also offers a daily plan, conversations about pictures that we provide (you do not upload pictures of your own), short question rounds, a trainer for set phrases (Redemittel), word collections with exercises and a word test, and a review of your mistakes after the conversation. The interface and content are available in ten languages.

Eduvia is an independent practice tool. It is not connected to any examination provider. Some exercises train in the format of typical exam tasks (for example the DTZ picture description); they are training, not an official exam, and their scores are practice estimates with no official meaning. Details are in the [Terms of Use](https://geteduvia.com/terms).

## 3. What data we collect

### 3.1 Account, profile and settings

- Your Firebase user ID, your email address, the name you enter in the App (pre-filled from your Apple or Google profile), and your profile photo URL; also when you finished onboarding and the placement conversation.
- A "pronounceable name": a simplified version of your name that the German voice can pronounce, for example transliterated from Cyrillic to Latin letters.
- Your interface language, time zone, tutor voice, daily learning goal in minutes, and the adaptive learning pause setting.
- Your reminder settings: whether reminders are on, the daily reminder with its hour and minute, streak reminders, weekly progress, words due for review, and quiet hours; also your word-trainer settings (new words and reviews per day, the size of a round, and the hour your learning day starts).
- Your tutor settings: speech speed, automatic audio for word cards, and microphone mode (hands-free or push-to-talk); in the new version of the App also your conversation settings: how corrections are shown, whether hints and automatic translations are on, volume, turn sound and noise suppression.
- Your privacy decisions with their dates: App usage, helping to improve (in older versions: analytics) and crash reports, each on or off (Section 7).
- In the newest version of the App, while you have not finished onboarding: your answers so far (name, level, interests, daily time) and how far you got, so that you can continue there, also on another device.
- Your acknowledgement of the voice processing notice that the new version of the App shows before you first speak: the version of the notice, the time (our server's time), the language it was shown in, and the app version. We store the first acknowledgement of each version of the notice as proof that we informed you (Sections 4 and 9).
- Your interests. They shape the topics of your conversations.
- Your learning goal: the type of goal you pursue (everyday life, work, exam, or maintaining the language); if you add a description or an exam name, they are stored too. The exam name only guides conversation topics; exercises in exam format are training, not an official exam (Section 2).
- An internal customer identifier for RevenueCat (rcAppUserId) that we create. It is not your name or email.

### 3.2 Tutor Memory: what the tutor remembers about you

After the placement conversation and after each free-conversation session, the AI automatically extracts stable personal facts from what you said and saves them. This is what lets the tutor ask next time "How did the move go?" or "How is your daughter doing at school?".

Each memory entry contains:

- a topic, such as home, work, family, hobby or plans; if you raise them yourself, notes can also touch sensitive areas such as your health or residence status (Section 3.5),
- a short note in your native language.

The AI also keeps "open topics" (things worth asking about in the next conversation) and topics you did not want to talk about, so that the tutor does not raise them again.

These facts are sent back to Google Gemini at the start of each following session, so the conversation can continue where it left off.

Important things to know:

- Tutor Memory is created **automatically from your conversation**, not from a form you fill in.
- It is deleted **together with your account**. In the App you cannot currently delete an individual memory entry or an individual conversation yourself. If you want the tutor to forget something, write to us and we will delete the entry or the conversation for you (Section 11); you can delete your whole account yourself at any time and export your data first.
- Practical advice: **do not tell the tutor things you do not want stored.**

### 3.3 Practice sessions and learning data

- The full text Transcript of every conversation: each utterance with its time, plus hints, translations, corrections, rewritten phrases and the rating of each utterance.
- Session details: mode, scenario, duration, when it happened, the number of utterances, how the session ended, and how often you used the helpers (suggested reply, word explanation).
- The notes of our own grammar checker on each of your utterances: which part of the sentence is affected, the kind of mistake and a suggested correction. They are stored with the utterance and used for the post-session analysis.
- The post-session analysis: a summary in your native language, mistakes grouped by category, an accuracy percentage, how much you and the tutor each spoke, new words, a CEFR level estimate, sub-scores for vocabulary, structure, fluency and comprehension, your strengths, the topics covered, and which scenario goals you completed.
- The "frozen" session prompt: the exact context that was sent to the AI model for that session.
- A short summary of older conversation turns, which the AI writes during the session so the context stays short (Section 4).
- The decision whether we may ask you for a rating on the App Store or Google Play after this session: whether the session qualified, the reasons for or against, the kind of session (placement conversation or regular session), whether you had a subscription at that moment, and the time.
- Your recurring weak spots: mistake categories, how often they occur, in which sessions, the trend, and how many times we showed them to you.
- Your vocabulary: each saved word with its translation, status, part of speech, gender and article, pronunciation, the first sentence you met it in with its translation, the session it came from, and the spaced repetition data (repetitions, ease, interval, lapses, and the next review date).
- Your progress: CEFR level and its history, session counters, streaks, statistics per scenario, and an estimate of the time to your next level.
- Your practice outside conversations in the new version of the App: your word collections (including ones you create yourself, with their title and words) and their order, your daily plan, your progress with the set phrases (Redemittel: repetition data per phrase and whether your spoken answer was understood, never its wording), sentences from your conversations in which you used a saved word or a set phrase, your results in exercises (in typing exercises also the answer you typed), your best result in the word test, on which days you completed a practice round (for your streak), and which usage tips the App has already shown you.
- Which app version and platform (iOS or Android) a session was held with.

### 3.4 Technical and service data

- AI usage records: the number of AI calls, tokens, and the estimated cost per session, per month and in total, and for speech recognition the number of calls and their cost. We use them only to protect the service from abuse and to control our own costs. They are internal service records and are not part of your data export.
- Subscription records: your subscription state and whether it will renew, the start of the current usage window, the time of the last check with RevenueCat, the usage counter for the window, and related technical details reported by RevenueCat (such as the store and environment of the purchase); also a short technical trace of the last requests we refused because no active subscription was found (which function, when), to investigate subscription pages shown by mistake, and, where set, an individual usage limit.
- Server logs: see Section 3.6.
- Push tokens: if you allow notifications, we store per device the push token that Apple (APNs) or Google (Firebase Cloud Messaging) issues for the App on that device, an installation identifier that the App itself creates, the platform (iOS or Android), and when the device was registered and last seen (Section 6).

### 3.5 Sensitive information in free conversation (Art. 9 GDPR)

We do not ask you for sensitive data, and the App has no fields for it. But Eduvia is free conversation: **you decide what to talk about**. Some exercises ask everyday questions about you (where you come from, your daily life, a visit to the doctor); you can always answer briefly, invent an answer or skip the question, and nothing depends on the answer being true. If you tell the tutor about your health, your origin, your religion, your residence status or other sensitive matters, that information becomes part of the text Transcript and may become part of Tutor Memory. In the new version of the App, what you say also goes as audio through OpenRouter to ElevenLabs to be turned into text, and as text to Google Gemini (Section 4); all three process it only for that.

We process such information to hold the conversation, to teach you the language and, within the narrow limits of Section 13, to investigate errors and improve the tutor. Not for advertising. Not to assess or classify you, except for your own learning. We pass it to no one other than the service providers named in Sections 4 and 5, who process it only on our behalf.

The legal basis is your explicit consent under Art. 9(2)(a) GDPR. You give it when you sign in: the App's sign-in screen shows the sentence "By continuing you agree to our Terms of Use and Privacy Policy" with links to both texts, and by continuing you thereby also agree to the processing described in this section. We do not ask you for this information and the App has no field for it. We tell you plainly, here, that anything you choose to say becomes part of the stored Transcript and may become part of Tutor Memory, and you decide what you say. You can withdraw your consent at any time: write to us and we will delete the conversations and memory entries concerned, or delete your account, which erases every conversation with it; you can export your data first. Withdrawal takes effect for the future; processing up to that point remains lawful.

We recommend that you do not disclose in conversations any information you do not wish to share. If you would rather not rely on the above, the practical control is in your hands and costs you nothing: do not raise these topics. The tutor works exactly the same without them. Tutor Memory is used solely to personalise your conversations, in particular to allow the tutor to continue from earlier conversations; it is not used for any other purpose.

You can get a copy of all your data at any time, and you can delete your account, which erases all conversations with it. Transcripts are stored for as long as your account exists. In the App you cannot currently delete a single conversation yourself; if you want to remove something you said, write to us and we will delete the conversation or memory entry concerned for you.

Practical advice: do not say things you do not want stored.

### 3.6 Server logs and IP addresses

Our servers keep technical logs so we can find errors and protect the service. Besides the time of a request, the type of operation, error codes, your user ID, session identifiers and technical usage figures, the logs may contain **short excerpts of your conversation with the tutor**. We do not use logs to study you or build a profile of you: they exist only for diagnostics. Logs are deleted automatically within 7 days, including after account deletion.

Our own servers neither store nor log IP addresses. The load balancer run by our hosting provider Hetzner in front of our servers may process IP addresses in its technical logs for a short time under its default settings. Legal basis: our legitimate interest in security and diagnostics (Art. 6(1)(f) GDPR).

### 3.7 Processing on your device

- Voice activity detection runs entirely on your phone. A small neural model (Silero VAD) only decides when you start and stop speaking. It does not recognize words and sends nothing anywhere. On iOS it runs through the FluidAudio library, on Android through ONNX Runtime; in both cases it stays on the device.
- Reminders are scheduled locally on your phone (Section 6).
- The App stores your settings and a few technical markers on your phone, some of them under your user ID: for example your privacy decisions, that you acknowledged the voice processing notice, which usage tips were shown, the identifiers of your latest sessions for the store-rating question, an interim copy of your subscription state, and the details for your reminders (streak, study minutes, sample words due for review). They contain no conversation content.
- So that audio plays without delay and pictures appear quickly, the App keeps temporary copies on your phone: the tutor's spoken sentences and words you listened to (on iOS in the App's cache, where an entry is reused for at most 24 hours; on Android only the most recent sentence and the most recent word, until the next one replaces it) and the pictures of the picture descriptions. In the set-phrase (Redemittel) exercise, your spoken answer lies briefly on the phone as a temporary file (Section 4). The export file (Section 10) is also created on your phone.
- When you sign out or delete your account, the App deletes the temporary copies of audio, the export file, the interim copy of your subscription state and the markers tied to your account. Settings that belong to the device and contain nothing about your conversations may stay until you delete the App: your conversation settings, the app language, when the store-rating question was last asked, the pictures of the picture descriptions and, on Android, the volume calibration. Everything disappears when you delete the App. On Android, backup of the App's data to your Google account (Auto Backup and transfer to a new device) is switched off.
- On Android, the phone's own noise suppression, echo cancellation and gain control may process the microphone signal before it leaves the device, and the App remembers a volume calibration for each microphone or headset (identified by the device's name). This stays on your phone.

### 3.8 Children

Eduvia is intended for users aged 16 and older. We do not knowingly collect data from children under 16. If we learn that we have, we will delete it promptly.

### 3.9 The geteduvia.com website

This website (with the Privacy Policy, the Terms of Use, the Impressum, the deletion form and the contact form) is hosted on GitHub Pages, a service of GitHub, Inc. in the USA. When you visit the website, GitHub logs your IP address for security reasons. We use GitHub to deliver the website; GitHub keeps the access logs under its own rules. The [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) applies, and GitHub is certified under the EU-US Data Privacy Framework. Our own legal basis for hosting the website with GitHub is our legitimate interest in reliable, secure hosting (Art. 6(1)(f) GDPR); the website holds no account data, and visiting it does not require you to provide any data.

The website loads no external fonts. Without your consent it sets no cookies and contains no analytics or tracking tools; the only analytics tool, the Meta Pixel, runs only if you agree in the cookie banner (Section 3.11). When you submit the deletion form or the contact form, data goes to our own server (Sections 10 and 3.10). The App Store and Google Play buttons carry a campaign label (the name of the ad that brought you to the website, otherwise the website language), so that Apple and Google can tell us how many installs came from the website or from an ad; the label names a campaign, not you, and nothing is stored on your device for it.

### 3.10 Contact form

On the [Contact](https://geteduvia.com/contact) page you can send us a message, as a second way to reach us next to email. What that form stores, and nothing else: your name if you give one, your email address, your message and the time you sent it. We use these only to answer your request. The legal basis is Art. 6(1)(b) GDPR where your request concerns your account, your subscription or another contract with us, and otherwise our legitimate interest in answering requests sent to us (Art. 6(1)(f) GDPR).

The message is kept in our database in Frankfurt (Section 9) and is **deleted automatically after 60 days**, whether or not we have answered it. **Our server does not store your IP address for it.** It holds the address only in memory, to turn away too many messages from the same source, and forgets it at the latest about one hour after you last submitted the form. What you type is not written to our server logs. Technically, though, there is no way around IP addresses entirely: the load balancer of our hosting provider processes IP addresses in its technical logs (Section 3.6), and GitHub Pages, where this website and the form are hosted, logs IP addresses under its own rules (Section 3.9). The form sets no cookies and contains no tracking. A field invisible to people keeps automated spam out; a submission with that field filled in is not stored.

**Email.** If you write to us, we process your address and message in order to reply (Art. 6(1)(b) or (f) GDPR). Our mailbox is hosted by Google. We delete the correspondence no later than 12 months after the request is closed, unless a statutory retention duty applies.

### 3.11 Meta Pixel on the website (only with your consent)

With your consent, this website uses the Meta Pixel, a service of Meta Platforms Ireland Limited, Block J, Serpentine Avenue, Dublin 4, Ireland ("Meta"). We use it to measure how well our advertising on Facebook and Instagram works. **Without your consent the pixel is not loaded at all**: when you open the website, a banner asks first, and nothing from Meta runs until you choose "Accept all" or switch "Marketing (Meta Pixel)" on in the cookie settings.

If you consent, the pixel may collect your IP address, information about your browser and device, the pages of this website you visit, the page you came from, the time of your visit, and two events we define: that a page was viewed, and that you tapped the App Store or Google Play button (and which of the two). For this, the pixel stores a cookie (_fbp) on your device for up to 90 days; if you arrived through a link in one of our Meta ads, it also stores the click identifier from that link in a cookie (_fbc) for up to 90 days. If you are logged in to Facebook or Instagram, Meta can link this data to your account.

What the pixel does not receive: the pixel is never loaded on the pages with a form (the contact form and the account-deletion form), so nothing you type there reaches Meta. We do not use Meta's automatic event detection or automatic advanced matching, so no form contents, email addresses or phone numbers are sent to Meta. The pixel is used only on this website, never in the App.

**Legal basis.** Your consent (Art. 6(1)(a) GDPR, §25(1) TDDDG). You can withdraw it at any time with effect for the future through the "Cookies" link at the bottom of every page of this website. When you withdraw it, we stop loading the pixel and delete the _fbp and _fbc cookies from your browser.

**Joint controllership.** For collecting the data on this website and transmitting it to Meta, we and Meta are joint controllers under Art. 26 GDPR. The essential content of the agreement is available at <https://www.facebook.com/legal/controller_addendum>. You can exercise your rights against us or against Meta; under that agreement, Meta is responsible for answering requests about the data it holds after the transmission, and you can always write to us as well. Meta is solely responsible for any further processing of the data after it has been transmitted; this is described in Meta's privacy policy at <https://www.facebook.com/privacy/policy>.

**Transfer to third countries.** Meta may transfer the data to Meta Platforms, Inc. in the USA. Meta Platforms, Inc. is certified under the EU-US Data Privacy Framework, which the European Commission has recognised as providing adequate protection (Art. 45 GDPR).

To remember your choice, the website stores your consent decision (with its date) in your browser's local storage. This is necessary to respect your decision (§25(2) No. 2 TDDDG); it stays until you clear your browser data and is never sent to us or to anyone else.

## 4. What we send to Google Gemini, OpenRouter and ElevenLabs

The AI Tutor is powered by Google's Gemini models. For each Practice Session, the request to Gemini contains:

- your name, so the tutor can address you,
- your CEFR level and your native language,
- your interests and your learning goal, including its free-text part and the exam name if you set one,
- recent context: how many days since your last conversation, what you talked about, and the personal facts from Tutor Memory,
- open topics to ask about, and topics you turned down,
- your recurring grammar weak spots, so the tutor can weave practice into the conversation,
- the scenario context: the tutor's role, the situation, and your goals,
- **what you say**: in the new version of the App, the text of each utterance as speech recognition recognized it (see "Speech recognition through OpenRouter and ElevenLabs" below), together with our own grammar checker's notes on that utterance, and only if recognition fails for an utterance, the audio of that utterance instead; in older versions of the App, and as long as you have not acknowledged the voice processing notice, **the audio of each utterance you speak**; if you type a message instead of speaking, the typed text,
- your recent utterances in the session.

When a conversation gets longer, a separate Gemini call condenses the older turns into a short summary so the context stays short. This request contains the older turns of the conversation as text; the summary is stored with the session (Section 3.3).

Outside of a live session, we also use Gemini for:

- text you ask the App to translate,
- the helpers you tap during a conversation: for a suggested reply, the last six lines of the conversation (yours and the tutor's), your level, your app language and the topic; for a word explanation, the tapped word with its sentence (this can be a sentence of your own),
- in the set-phrase (Redemittel) exercise, the audio of your spoken answer, so that Gemini turns it into text and we can compare it with the phrase; the recording lies only briefly in a temporary file and is deleted afterwards (see "What happens to your voice" below),
- generating Reader texts (the request contains your level and, if you choose one, a topic),
- the post-session analysis: the full session Transcript, together with your stored facts, your recurring weak spots and the scenario goals,
- your saved words: to complete word cards, we send batches of your saved words together with the sentence each word came from,
- your name: to create the "pronounceable name" (Section 3.1), we send the name from your profile once at onboarding and when you change it,
- a short request that turns a level change into one sentence of feedback (it contains only the two levels and your app language).

**What we do NOT send to Gemini:** your email address, your Firebase user ID, device identifiers, payment information, or subscription data.

### Where this processing happens

Your account data is stored in Google Cloud Firestore in the Frankfurt region (Germany, EU). Our API and voice synthesis run on Hetzner servers in Germany. During the conversation, our own grammar checker reviews the text of your German utterances so that the analysis finds your mistakes more reliably. It is a model we trained ourselves, runs on Hetzner servers in Germany and in Helsinki (Finland, EU), is reachable only through our internal network, and neither stores nor logs your sentences; its notes are stored with your Transcript in Frankfurt (Section 3.3). In the new version of the App, your speech is turned into text by ElevenLabs through OpenRouter (see below). For generating the tutor's replies, and for understanding speech wherever this speech recognition is not used or fails, we use Google's Gemini model via Vertex AI. Since 22 September 2026, all requests to Gemini (the live conversation as well as the analysis and the other calls listed above) are processed in Google Cloud's EU region. This is governed by the Google Cloud Data Processing Addendum, under which Google acts as our processor. Google does not use your data to train its models.

### What Google does with the requests

Google does not store the content of a request permanently, but it does hold it for a short time. This is what you should know:

- **Cache for up to 24 hours.** Google holds request data for up to 24 hours in an in-memory cache that belongs to our project only and is kept separate from other Google customers. This makes the tutor's replies faster and cheaper.
- **Abuse monitoring for up to 90 days.** If Google's automated safety filters flag a request as possible abuse, Google may log that request for up to 90 days to review the abuse, also in the EU region.
- **Never for training.** Neither the cache nor these logs are used to train models.

### Speech recognition through OpenRouter and ElevenLabs

This section applies to the new version of the App, and only after you have acknowledged the voice processing notice it shows before you first speak. While you speak, our server sends the audio of your utterance, in pieces that it cuts at pauses in your speech, to OpenRouter, Inc. (New York, USA); a short piece may be sent again together with the next one so that no word is cut in half. OpenRouter is a routing service for AI models and forwards each request to ElevenLabs' speech recognition model "Scribe v2" (Eleven Labs Inc., New York, USA). What comes back is the recognized text; this text is your line in the Transcript, and it is what the tutor receives.

- **What OpenRouter and ElevenLabs receive:** only the audio of the pieces of your utterance and technical details of the request (the model, the language German, the audio format and our routing requirements). The request comes from our server, not from your phone: they receive **neither your name nor your email address, your user ID, a session ID, your IP address or a device identifier**.
- **Nothing is kept.** We have every request routed only to providers that, according to OpenRouter, store no data ("Zero Data Retention"). OpenRouter does not keep audio or text after the response, apart from brief technical buffering needed for the transmission; ElevenLabs is listed at OpenRouter as a provider without data retention for this model. The only exceptions are cases where a law requires retention or where OpenRouter's automated screening classifies content as possible child sexual abuse material.
- **Never for training.** Under their contractual commitments, neither OpenRouter nor ElevenLabs uses your recordings to train models; we have ruled this out in our OpenRouter account and in every request. Nobody creates a voice clone or a voiceprint from them.
- **What OpenRouter records:** technical details of each request (time, our server's IP address, model, provider, audio duration) for billing and operations. These details contain none of the content of your utterance and nothing that OpenRouter could link to you as a person. OpenRouter keeps them for as long as reasonably necessary; OpenRouter states no fixed period.
- **Location and safeguards.** Speech recognition may take place in the USA or in the United Kingdom; neither OpenRouter nor ElevenLabs commits to an exact location, and processing in the EU is not available for this model. OpenRouter is our processor (Art. 28 GDPR) under its Data Processing Agreement, and ElevenLabs is a sub-processor of OpenRouter. The transfer to OpenRouter in the USA relies on the European Commission's Standard Contractual Clauses (Module 2), which are part of that Data Processing Agreement (Art. 46(2)(c) GDPR). Eleven Labs Inc. is, by its own account, certified under the EU-US Data Privacy Framework (Art. 45 GDPR); for the United Kingdom an adequacy decision of the European Commission applies (Art. 45 GDPR).
- **If recognition fails.** If speech recognition does not answer in time for an utterance, or answers with an error, the audio of that one utterance goes to Gemini in the EU. If it hears only noise and no word, the audio is not sent to Gemini; the tutor then asks you to repeat.
- **Before you speak for the first time**, the App shows a short notice that ElevenLabs, through OpenRouter, turns your speech into text; we store your acknowledgement (Section 3.1). As long as you have not acknowledged it, we send nothing to OpenRouter or ElevenLabs; your speech then goes to Gemini in the EU, as in older versions of the App.

### What happens to your voice

In the new version of the App, your audio travels through OpenRouter to ElevenLabs, is turned into text there and is not kept afterwards (see above). In older versions of the App, as long as you have not acknowledged the voice processing notice, when the conversion fails for an utterance, and in the set-phrase (Redemittel) exercise, the audio travels to Gemini as part of the request; at Google, it is treated like any other request: it may sit in the cache for up to 24 hours and, if the safety filters are triggered, may be logged for abuse monitoring for up to 90 days; never for training. We ourselves never keep your audio, neither in files nor in our database. During a conversation it is held only in memory. The only exception is the set-phrase (Redemittel) exercise: there the App holds your spoken answer (about 15 seconds at most) as a temporary file on your phone, so that you can listen to it and send it again if something fails, and deletes it when you move to the next card or close the exercise; our server holds the recording in a temporary file for a moment during the check, to measure whether anything was said, and deletes it immediately. The only thing we store is the text Transcript.

Neither we nor OpenRouter, ElevenLabs or Google create voiceprints, and nobody uses your voice to identify you. Your voice is processed only to understand what you said.

## 5. Who else receives data

We use the following providers to run the App.

| Provider | Role | What it receives | Location and safeguards |
| --- | --- | --- | --- |
| Google: Firebase Authentication and Google Sign-In | Sign-in, on both platforms | User ID, email, sign-in method and time | Global (US) infrastructure; Google Cloud DPA, SCCs, EU-US Data Privacy Framework |
| Google: Cloud Firestore | Main database | All account and learning data | Frankfurt (europe-west3), EU |
| Google: Vertex AI (Gemini) | Tutor replies, session analysis; speech understanding wherever speech recognition through OpenRouter is not used or fails (Section 4) | Text of your utterances or, in the cases named in Section 4, their audio, plus the context listed in Section 4 | EU region; Google Cloud DPA; no model training; cache up to 24 hours, abuse log up to 90 days only if the safety filters are triggered (Section 4) |
| OpenRouter, Inc. | Routing of speech recognition in the new version of the App: forwards the audio of your utterances to ElevenLabs and the text back (Section 4) | Only the audio of your utterances, without name, email address, user ID, session ID, IP address or device identifier | USA; Data Processing Agreement (Art. 28 GDPR) with Standard Contractual Clauses (Module 2); Zero Data Retention: nothing kept after the response; no model training |
| Eleven Labs Inc. (ElevenLabs), sub-processor of OpenRouter | Speech recognition: turning your speech into text (Section 4) | The audio forwarded by OpenRouter, without account or device identifiers | USA or United Kingdom, exact location not committed; listed at OpenRouter as a provider without data retention; no model training; EU-US Data Privacy Framework (certified by its own account), adequacy decision for the United Kingdom |
| Google Cloud: BigQuery (Frankfurt) | Storage for our own usage statistics | Steps in the App with a random identifier, without name, email address or conversation content (Section 7) | DPA, stored in the EU, SCCs, DPF |
| Google: Firebase Analytics | Product analytics in older versions of the App | App events, only if you consent (Section 7) | DPA, SCCs, DPF |
| Google: Firebase Cloud Messaging (Android) and Apple: push service APNs (iOS) | Delivery of push notifications, only if you allow notifications (Section 6) | Your device's push token and the content of the notification | Google: DPA, SCC, DPF; Apple: USA, under Apple's own terms |
| Google: Firebase Crashlytics | Crash reports | Crash and non-fatal error reports: stack traces, device model, OS and App version, the state of the device at that moment, breadcrumb events (the latest screens and App events) and technical context keys including user and session IDs (Section 7); plus, at each App launch, a Firebase installation identifier that the Firebase SDKs create to identify this installation. Turning crash reports off stops the reports; the installation identifier may still be created by the Firebase SDKs | DPA, SCCs, DPF |
| Hetzner Online GmbH | Hosting of our API, voice synthesis and our grammar checker | Traffic in transit (including IP addresses at the load balancer), plus our servers' technical logs of Section 3.6 (no IP addresses; possibly short conversation excerpts), kept 7 days; no database of your data | Germany and Finland, EU; data processing agreement (AV-Vertrag) |
| RevenueCat, Inc. | Subscription management (legal basis: Art. 6(1)(b) GDPR, providing purchase and restore; the device access needed for this is strictly necessary, §25(2) no. 2 TDDDG) | From the first start of the App, before you sign in, an anonymous identifier that RevenueCat's SDK creates for this installation; after sign-in, the internal customer ID we create (rcAppUserId), the purchase and renewal history reported by the store you bought from, and standard technical data its SDK sends with each request (device model, store country, app version, IP address, and on iOS the vendor identifier (IDFV)). No advertising identifier is sent on either platform (Section 7) | USA; SCCs |
| Apple Inc. | Sign in with Apple, on both platforms (on Android it opens Apple's sign-in page in a browser tab through Google's Firebase Authentication; Apple and Google then also receive what a browser sends when it opens a page, such as IP address and browser details); App Store and In-App Purchase, for purchases made on iOS | For sign-in: that you authenticated and when, your Apple ID, and the email address or Apple relay address you choose to release to us. For purchases: payment data (we never see it) | USA; under Apple's own terms |
| Google (Google Play) | Google Play Store and Google Play Billing, for purchases made on Android; the rating sheet that Google Play may show inside the App | Payment data (we never see it); what you enter in the rating sheet goes to Google, not to us | Under Google's own terms |
| Google (Gmail) | Our email mailbox (Section 3.10) | Your email address and the content of the correspondence, if you write to us | Global (US) infrastructure; EU-US Data Privacy Framework |
| GitHub, Inc. (GitHub Pages) | Hosting of this website, as an independent controller (Section 3.9) | IP addresses of website visitors | USA; GitHub Privacy Statement, EU-US Data Privacy Framework |
| Meta Platforms Ireland Limited | Measuring our advertising on Facebook and Instagram, through the Meta Pixel on this website, only with your consent; joint controller with us (Section 3.11) | IP address, browser and device information, pages visited, page views and taps on the store buttons, cookies _fbp and _fbc | Ireland, EU; onward transfer to Meta Platforms, Inc. in the USA under the EU-US Data Privacy Framework |

Transfers outside the EU and EEA rely on the European Commission's Standard Contractual Clauses and, where applicable, our providers' certification under the EU-US Data Privacy Framework. You can obtain a copy of the safeguards that apply to a given transfer by writing to <thevaltorna@gmail.com>.

We do not sell your personal data and do not share it with examination organizations or language schools. We hand data to an authority only where a law or a court order obliges us to in an individual case; we do not report anything to immigration offices, the Jobcenter or BAMF on our own initiative.

## 6. Reminders and push notifications

All reminders (the daily reminder, streaks, weekly progress, words due for review, and the reminder two days before a free trial ends) are scheduled **on your phone** by the App, using your phone's own notification system. These reminders work even offline. In addition, from this version on, if you allow notifications, the App registers your device's push token with our server so that we can send you notifications from our server: notifications about the service and your learning. We do not send promotional notifications; for those we would need your separate consent. They are delivered on iOS through Apple's push service (APNs) and on Android through Google's Firebase Cloud Messaging; for this, both receive the token and the content of the notification. The legal basis is your permission for notifications (Art. 6(1)(a) GDPR, §25(1) TDDDG), which you can withdraw at any time in your phone's settings; you then receive no more notifications. The token already registered stays stored on our server until you delete your account; if you write to us, we delete it earlier. The token is deleted together with your account.

You control the notification permission at any time in your phone's settings: on iOS in Settings → Eduvia → Notifications, on Android in Settings → Apps → Eduvia → Notifications.

## 7. Analytics and crash reports

These are different things with different rules.

### App usage: our own statistics

This section applies from the App version that asks you during onboarding "Will you help make Eduvia better?" or shows you these statistics after the update. Before that, we count nothing in this way. There are two separate parts, both without the content of your conversations, your name, your email address or advertising.

**1. Basic steps: on, and you can turn them off.**

- Our server counts which steps are reached: pages of the onboarding and the introduction, the start and end of a conversation (with its type and number of turns), exercises, opened reviews, the subscription page, and the start, renewal and end of a subscription. It uses requests that the App sends anyway in order to work.
- With them we store the time, platform, App version, App language, level, days since sign-up and the test group (see below).
- Purpose: to find weak spots of the App and compare improvements. Legal basis: our legitimate interest in this (Art. 6(1)(f) GDPR).
- **You can object at any time**, without giving reasons: with the "App usage" switch in your profile. If you said no to analytics earlier, we count nothing until you turn the switch on yourself.

**2. How you use the App: off until you say yes.**

- Only if you say yes during onboarding or in your profile ("Help improve Eduvia") does the App also send which screens you open, what you tap and how long you stay there, together with a random identifier of the installation.
- Legal basis: your consent (Art. 6(1)(a) GDPR and §25(1) TDDDG). You can withdraw it in your profile at any time. A no ends only this part; the basic steps are turned off with the "App usage" switch.

**For both parts:**

- Entries carry a random identifier instead of your user ID. The link between them exists only in your account; we need it for the switch, the test group and deletion. We look only at totals and do not build profiles of individual people.
- Entries are stored in Google Cloud BigQuery in Frankfurt (Germany, EU) and deleted after 90 days. Daily totals without an identifier may stay longer. If you delete your account, we delete your entries too.
- All features and your subscription are independent of these switches.

### Comparing two versions (A/B tests)

Sometimes we show two versions of a screen, for example the subscription page, to see which one is easier to understand. Your account is assigned to a group at random; we store the group and the time in your account and compare only totals of the groups, including purchases. Prices and what you get are the same in both groups. Legal basis: our legitimate interest in improving the App (Art. 6(1)(f) GDPR); you can object by writing to us (Section 17).

### Firebase Analytics: only in older versions of the App

The newest version of the App no longer sends anything to Firebase Analytics. In older versions the following still applies:

- **Off by default.** Firebase Analytics collects nothing until you actively agree.
- You decide during onboarding, and you can change your mind at any time with the switch in your Profile.
- Legal basis: your consent (Art. 6(1)(a) GDPR and §25(1) TDDDG).
- If you agree, Firebase Analytics collects:
  - which screens you open and how often,
  - when a session starts and finishes,
  - what you do in the App, for example starting a session, saving a word or opening the subscription page,
  - never your conversations, voice or name,
  - and, automatically, the technical data that every Firebase Analytics installation sends: an app-instance identifier, your device model, operating system and App version, the App language, and the approximate country Google derives from your IP address.
- If you agree, analytics events are linked to your user ID, so your usage counts once across your devices; withdrawing consent stops this.
- Your decision is stored with its date and synced to your account, so it survives reinstalling the App.
- Advertising signals are disabled: no advertising identifiers (the IDFA on iOS, the Advertising ID on Android), no ad personalization, no cross-app tracking, and no tracking prompts. On Android the App actively removes the advertising-identifier permissions that its third-party libraries would otherwise add, so the identifier is not available to the App at all. We do not track you.
- Analytics retention at Google is set to 2 months.

### Firebase Crashlytics: on by default, and you can turn it off

- Purpose: keeping the service working. A crash report tells us what broke.
- **On by default.** The legal basis for the reports is our legitimate interest in a stable and secure service (Art. 6(1)(f) GDPR); you can object at any time, without giving reasons, with the switch below. For storing and reading the information needed for this on your device we rely on §25(2) no. 2 TDDDG: we consider it strictly necessary in order to provide the App you want to use in a stable and secure way. We know that not every supervisory authority shares this classification; that is why the switch exists, and why we describe below exactly what a report contains.
- **You can object at any time**: switch crash reports off under Profile → Privacy.
- A report contains the crash stack trace, your device model, the OS and App versions, the state of the device at that moment (free memory and storage, screen orientation, whether the device is rooted), breadcrumb events, and technical context keys such as the active screen and tab, the session mode and session ID, the app language, the state of permissions and of the microphone, and your current level estimate. Breadcrumb events are a short technical trail of what the App did before the error: which screens and tabs were opened, and App events such as a session starting or ending (with its mode, scenario identifier and session ID), a word being saved, or the subscription page being opened. This trail is part of a report even if analytics is switched off; it never contains what you or the tutor said, and never your name. The App also reports non-fatal errors with the same technical context; for a failed request the report names the kind of request and the error code, never its content. Reports are linked to your user ID so we can investigate problems you tell us about.
- Your decision is stored with its date and synced to your account.
- Crash reports are kept by Google for 90 days (the standard Firebase retention).

## 8. Legal bases at a glance

- **Contract (Art. 6(1)(b) GDPR)**: everything needed to provide the service you asked for: Practice Sessions including the processing of your Voice Data (also turning it into text through OpenRouter and ElevenLabs), Transcripts, Tutor Memory, feedback and analysis, vocabulary and progress, personalization, subscription management, and the in-app export and deletion. Voice processing is technically necessary for a voice tutor, and every recording happens inside a session you started.
- **Consent (Art. 6(1)(a) GDPR, §25(1) TDDDG)**: how you use the App (in older versions Firebase Analytics), which is a separate decision you make on its own screen; the Meta Pixel on this website, which you decide on in the cookie banner (Section 3.11). **Explicit consent (Art. 9(2)(a) GDPR)**: sensitive information you choose to share in conversation; you give the consent when you sign in, by agreeing to this Policy, and Section 3.5 tells you exactly what happens (you decide what to say).
- **Legitimate interests (Art. 6(1)(f) GDPR)**: crash reports and the basic steps of our usage statistics (both with a switch to object), the comparison of two versions of the App (Section 7), security and abuse protection, server logs, and internal AI usage records for cost control, the proof that we informed you about voice processing before you first spoke (Section 3.1), and the analysis of how the App is used and, where needed, of individual conversations, to improve Eduvia and to understand why people end their subscription (Section 13).
- **Legal obligation (Art. 6(1)(c) GDPR)**: where the law requires processing.

How to withdraw or object: App usage, helping to improve and analytics in older versions with the switches in your Profile; the Meta Pixel through the "Cookies" link at the bottom of every page of this website; crash reports under Profile → Privacy; notifications and the microphone in your phone's settings (without the microphone, voice features stop working and everything else keeps working); sensitive topics by not raising them, by asking us to delete individual conversations, or by deleting your account. Withdrawal takes effect for the future; processing up to that point remains lawful.

You are under no statutory or contractual obligation to give us data. Without signing in (Apple or Google) and without the microphone, however, we cannot provide the service. Everything else, such as analytics, notifications, interests or personal topics in conversation, is voluntary.

## 9. Where your data lives and for how long

Your account data is stored in Google Cloud Firestore in Frankfurt, Germany (EU). Our own servers hold no database of your data. The only personal data resting on them is the technical logs described in Section 3.6, which delete themselves within 7 days. Requests to Google's Gemini model are processed in Google Cloud's EU region. Turning your speech into text in the new version of the App takes place at OpenRouter and ElevenLabs outside the EU, with nothing kept after the response (Section 4).

| Data | How long |
| --- | --- |
| Account, profile, Transcripts, Tutor Memory, vocabulary, progress | While your account exists; deleted immediately when you delete the account |
| Database backups (point-in-time recovery and daily snapshots) | Up to 7 days; we do not restore deleted accounts from backups |
| Server logs (technical events, user and session IDs, possibly short conversation excerpts; no IP addresses) | 7 days, including after account deletion |
| Technical deletion marker after account deletion | 48 hours (the automatic cleanup can take up to one more day) |
| A deletion request sent through the web form (the address, your note, the time, and whether we have handled it) | 60 days, then deleted automatically (the automatic cleanup can take up to one more day) |
| A message sent through the contact form (name if given, email address, message, time) | 60 days, then deleted automatically (the automatic cleanup can take up to one more day) |
| AI usage records (internal cost control) | While your account exists; deleted with the account |
| Subscription records | While your account exists; your RevenueCat record is deleted when you delete the account |
| Your device's push token (only if you allow notifications) | While your account exists; deleted with the account |
| Requests to Gemini in Google's cache | Up to 24 hours |
| Requests to Gemini that Google's safety filters flag as possible abuse | Up to 90 days at Google |
| Audio and recognized text at OpenRouter and ElevenLabs | Nothing kept after the response (Zero Data Retention), with the exceptions named in Section 4 |
| Technical details of each request at OpenRouter (time, our server's IP address, model, provider, duration; no content) | For as long as reasonably necessary; OpenRouter states no fixed period |
| Your acknowledgement of the voice processing notice (Section 3.1) | While your account exists; deleted with the account |
| Our own usage statistics (Section 7) | 90 days in BigQuery; daily totals without an identifier may stay longer |
| Firebase Analytics data from older versions (only if you consented) | 2 months at Google |
| Crash reports | 90 days at Google |
| Meta Pixel cookies _fbp and _fbc in your browser (only if you consented) | Up to 90 days, or until you withdraw consent or clear them |
| Your cookie consent decision, in your browser's local storage | Until you clear your browser data |
| Data received by Meta through the pixel | Under Meta's own rules (Section 3.11) |

## 10. Deleting your account and taking your data with you

### Deleting your account

You can delete your account directly in the App: in the new version of the App under **Profile → Privacy and data → Delete account**; in older versions, open your **Profile** and scroll to the **Danger zone** section at the bottom.

You can also request deletion **without the App**, for example if you have already uninstalled it: write to <thevaltorna@gmail.com> from the email address your account uses. The full instructions, and a form, are on a page of their own: [Deleting your Eduvia account](https://geteduvia.com/delete-account). We complete such a request within 30 days and confirm it by email; the same data is erased as when you delete the account in the App.

What that form stores, and nothing else: the address you type, the note you optionally add, the time, and whether we have handled the request, so that we can reply to you and find the account. **Our server does not store your IP address for it.** It holds the address only in memory, to turn away too many requests from the same source. Technically, though, there is no way around IP addresses entirely: the load balancer of our hosting provider processes IP addresses in its technical logs (Section 3.6), and GitHub Pages, where this website is hosted, logs IP addresses under its own rules (Section 3.9). The form never tells anyone whether an address has an account here, because a deletion form that answered that question would be a way to find out who uses Eduvia. A request is kept for at most 60 days and is deleted after that whether or not it was acted on. **Submitting the form does not delete anything by itself**: we confirm with you first, because anyone can type someone else's address into a public form.

What happens, in this order:

1. Your sign-in record is deleted first. Access to the account stops immediately.
2. All your data is deleted from the database.
3. We ask RevenueCat to delete your customer record there.

If a step fails, the App shows an error and asks you to try again. Partial deletion is never shown as success. Your data with us is deleted first in any case: even if RevenueCat is temporarily unreachable, your data on our side is already gone when you see the error.

Honest details you should know:

- **Your subscription is not cancelled automatically.** Cancel it separately in the store you bought it from, otherwise billing continues: on iOS in Settings → your name → Subscriptions, on Android in the Google Play app → Payments and subscriptions → Subscriptions.
- **A technical marker remains for 48 hours** after deletion. It contains your user ID, your RevenueCat customer ID, and a flag whether the RevenueCat deletion still has to complete. It exists so that a request still in flight cannot recreate data of a deleted account, and so a retry can finish the RevenueCat deletion. After 48 hours it stops working.
- **Backups clear within 7 days.** When you delete your account, your data disappears from the live systems immediately. Copies in technical database backups disappear automatically within 7 days. We do not restore deleted accounts from backups.
- **Log excerpts clear within 7 days** too (Section 3.6).
- **Analytics and crash data at Google expire.** Data already sent to Firebase Analytics or Firebase Crashlytics is not deleted individually; it disappears when its retention period ends: analytics data after 2 months, crash reports after 90 days (Section 7).

After deletion you can create a new account, and an active subscription can be restored with Restore Purchases. Deleted learning data cannot be recovered.

### Exporting your data

You can download your stored data directly in the App, from your Profile (in the new version of the App under Profile → Privacy and data). The file is created on your phone; where you save or send it is your decision, and that copy is then outside our control. The export is a JSON file: a structured copy of your stored data, plus your sign-in record (email, name, avatar, sign-in providers, and the dates your account was created and last signed in).

The export does not include, and the App tells you this when you export:

- audio: it is never stored, so there is nothing to export,
- copies being processed by our processors (Google; in the new version of the App also OpenRouter and ElevenLabs, which keep nothing after the response),
- messages you sent through the website's contact form or deletion form: they are not linked to your account, are therefore not deleted with the account either, and expire after 60 days; write to us for a copy or earlier deletion,
- server logs,
- copies of your push token at Apple or Google (the token stored with us is included in the export),
- copies held by RevenueCat,
- the internal customer identifier we create for RevenueCat,
- internal service records about usage and costs.

The last two items are still your personal data. If you want them, write to us and we will send them to you: your right of access under Art. 15 GDPR covers them, even though they are not part of the in-app export file.

## 11. Your rights

**Your right to object (Art. 21 GDPR).** Where we process your data on the basis of legitimate interests (Art. 6(1)(f) GDPR: crash reports, server logs, internal usage records, analysis of usage and of individual conversations), you may object at any time on grounds relating to your particular situation. We then stop processing the data unless we can demonstrate compelling legitimate grounds. You can switch off crash reports yourself under Profile → Privacy; for everything else an email to <thevaltorna@gmail.com> is enough.

- **Access**: use the in-app export, or write to us.
- **Rectification**: change your profile and settings in the App; for anything else, write to us.
- **Erasure**: delete your account in the App (Section 10). We delete individual conversations or memory entries on request by email.
- **Data portability**: the in-app export gives you a machine-readable JSON copy.
- **Restriction of processing**: write to us.
- **Objection**: see the paragraph at the beginning of this section.
- **Withdrawing consent**: analytics with the switch in your Profile; the Meta Pixel through the "Cookies" link at the bottom of every page of this website; for sensitive topics, by not raising them further and asking us to delete the conversations concerned, or by deleting your account. Withdrawal takes effect for the future.
- **Complaint**: you can complain to a data protection supervisory authority, in particular in the country where you live. The authority responsible for us is Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart, Germany, <https://www.baden-wuerttemberg.datenschutz.de>.

We reply within one month. Contact: <thevaltorna@gmail.com>.

## 12. Automated processing and AI transparency

You are talking to an artificial intelligence system (transparency under Article 50 of the EU AI Act, Regulation (EU) 2024/1689). Thorsten is software, not a human, and the App presents it as such.

The App uses AI to recognize your speech, correct you, analyze sessions and estimate your CEFR level. These estimates are approximate study aids. No decision with legal or similarly significant effects is made about you by automated means (Art. 22 GDPR): your estimates are never sent to any examination body, have no effect on any official result, and you can ignore or repeat them at any time.

## 13. Security

- All traffic between the App and our servers is encrypted (TLS).
- The connection from our server to OpenRouter is encrypted too (TLS). In every request our server specifies that only ElevenLabs, and only an endpoint without data retention, may handle it; if OpenRouter cannot meet that, it rejects the request, by its own account, rather than routing it elsewhere.
- The App has no direct access to the database. The database rejects all client requests; everything goes through our API, and every request is checked against your Firebase sign-in token.
- Data access is isolated per user.
- Our servers run in ISO 27001 certified Hetzner data centers in Germany and Finland; the database runs in Google Cloud's Frankfurt region.
- Access to production systems is restricted.
- Server logs are kept minimal and delete themselves after 7 days.

### Who sees your conversations

We analyse how the App is used and, where needed, individual conversations, to improve Eduvia and to understand why people end their subscription; the legal basis is our legitimate interest (Art. 6(1)(f) GDPR), and you can object by writing to us. No human reads your conversations as a matter of routine. Only the Controller, a single person, can look at Transcripts, and only when it is needed for that, or to handle a support request from you, to investigate an error, or to check the quality of the tutor. A conversation is then normally opened by its session identifier; where needed, we find an account by its email address. We give no one else access to your conversations; for our providers' checks in cases of suspected abuse see Section 4.

To develop the App we use development tools, including AI coding assistants. They receive the App's source code, but not the content of your conversations and not server logs containing personal data; for error analysis they receive at most anonymised excerpts without identifiers.

## 14. Data breaches

If a personal data breach is likely to put your rights and freedoms at risk, we will notify the supervisory authority within 72 hours of becoming aware of it. If the risk to you is high, we will also inform you directly and without undue delay: by email to your account address or with a clear notice in the App.

## 15. Language versions

This Policy is available in English and German. Both versions inform you about the same thing. The App interface exists in ten languages; this Policy exists in English and German.

## 16. Changes to this Policy

We may update this Policy. For material changes, for example a new category of data or a new legal basis, we will tell you in the App in advance, so you can review the changes before they take effect; if you do not agree, you can export your data and delete your account. For minor changes, such as clarifications and editorial fixes, we publish the updated version with a new Effective Date.

## 17. Contact

Oleh Herasymenko
Röntgenstraße 5
88048 Friedrichshafen
Deutschland
Email: <thevaltorna@gmail.com>
Website: <https://geteduvia.com>

## 18. Changelog

**Version 1.7 (2026-12-29)**: New version of the App: Firebase Analytics is gone there. Our own statistics in Google Cloud BigQuery in Frankfurt take its place: basic steps based on our legitimate interest, with a switch to object, and how you use the App only with your consent (Sections 5, 7 and 8). Also newly described: comparing two versions of a screen (Section 7), and that we store your answers from an onboarding you have not finished yet, so that you can continue there (Section 3.1).

**Version 1.6 (2026-12-23)**: Our own grammar checker now runs on two Hetzner servers, one in Helsinki (Finland) and one in Germany, instead of only in Helsinki (Section 4). What it processes does not change: it still neither stores nor logs your sentences.

**Version 1.5 (2026-12-19)**: New version of the App. There, your speech is turned into text during the conversation by ElevenLabs' speech recognition, which we use through OpenRouter (both USA); Google's Gemini model then receives the recognized text instead of the audio and receives audio only when this conversion fails for an utterance, as long as you have not acknowledged the voice processing notice, and in the set-phrase (Redemittel) exercise. Nothing changes in older versions of the App: there, audio still goes to Gemini in the EU. OpenRouter is a new processor with a transfer to the USA (Standard Contractual Clauses), and ElevenLabs is its sub-processor; neither keeps audio or text after the response or uses them for training (Sections 4, 5, 8, 9 and 13). Also newly described: the voice processing notice before you first speak and your stored acknowledgement (Sections 3.1 and 9), the practice data of the new version of the App and the app version per session (Section 3.3), and the in-conversation helpers and the spoken answer in the set-phrase (Redemittel) exercise, which go to Gemini (Section 4). Section 2 now names the features of the new version of the App, and Section 3.1 its conversation settings. After a check of this Policy against the code of the server and both apps, the following is also described more precisely or corrected: the temporary file with your spoken answer in the set-phrase (Redemittel) exercise (Sections 3.7 and 4), what a suggested reply sends to Gemini (Section 4), Tutor Memory also from the placement conversation and topics you turned down (Sections 3.2 and 4), further stored settings, session and subscription details (Sections 3.1, 3.3 and 3.4), what is stored on your phone (Section 3.7), what a crash report contains (Sections 5 and 7), RevenueCat before sign-in, Sign in with Apple on Android and Google Play's rating sheet (Section 5), the reminder before a trial ends (Section 6), that our server logs contain no IP addresses (Sections 5 and 9), the path to account deletion and export in the new version, and that form messages are not part of the export (Section 10). New from this version: if you allow notifications, our server stores your device's push token so that we can send you push notifications through Apple (APNs) or Google (Firebase Cloud Messaging); the earlier statement that there are no push tokens is removed (Sections 3.4, 5, 6 and 9). The statement that the App contains no exam simulations is replaced: some exercises train in exam format and are not an official exam (Sections 2 and 3.1). Section 13 now says explicitly that we analyse how the App is used and, where needed, individual conversations, to improve Eduvia and to understand why people end their subscription, on the basis of our legitimate interest (Section 8). After a further independent review, the following is also stated more clearly: what is processed outside the EU (The short version); that we hand data to authorities only under a legal or court obligation (Section 5); that we delete individual conversations and memory entries at your request (Sections 3.2, 3.5 and 11); what we process sensitive information for and that you give consent to it when you sign in, by agreeing to this Policy (Sections 3.5 and 8); your right to object as a paragraph of its own (Section 11); email correspondence with us (Sections 3.10 and 5); that the push token stays stored after you withdraw the permission until the account is deleted (Section 6); the legal classification of crash reports (Section 7); that providing data is voluntary (Section 8); and which local data is deleted when you sign out (Section 3.7). The announcement of a separate consent step for sensitive topics in App update 1.0.3 is removed: Section 3.5 describes how this works without such a step. No legal basis has changed.

**Version 1.4 (2026-10-16)**: The website geteduvia.com now asks for consent in a cookie banner and, only if you agree, uses the Meta Pixel to measure our advertising on Facebook and Instagram. Meta is a new recipient and joint controller for this (Sections 3.9, 3.11, 5, 8 and 9). The pixel is never loaded on the pages with a form and is not used in the App. Nothing changes for data processed in the App.

**Version 1.3 (2026-10-13)**: The analysis now also uses our own grammar checker. It reviews the text of your German utterances during the conversation on a Hetzner server in Helsinki (Finland, EU), stores nothing there, and its notes are stored with your Transcript (Sections 3.3, 4 and 5). No new recipient: Hetzner was already our processor. No legal basis has changed.

**Version 1.2 (2026-10-03)**: Update following our data protection impact assessment. Google's Gemini model has run in the EU region since 22 September 2026; the statements about possible processing outside the EU are removed. The Policy now says exactly what Google does with requests (cache up to 24 hours, abuse log up to 90 days only if the safety filters are triggered, never training) instead of saying that Google keeps nothing. Also newly described: the summary of older conversation turns made by a separate Gemini call, the stored decision whether we may ask you for a store rating, who can look at your conversations, the website on GitHub Pages, IP addresses around the deletion form, the expiry of analytics and crash data after account deletion, and the consent step for sensitive topics that App update 1.0.3 introduces. This processing already existed; it is now fully described. No legal basis has changed. New is the contact form at geteduvia.com/contact, the Impressum's second contact channel next to email (Section 3.10).

**Version 1.1 (2026-09-10)**: Android release. The Policy now describes both platforms: Google is named as the recipient of payment data for purchases made on Google Play, the RevenueCat row states what its SDK sends on each platform, the on-device voice activity detection names the library used on each platform, notifications and permission paths are described for both, and the section on advertising identifiers states that the Android build removes them. No new category of data is collected and no legal basis has changed.

**Version 1.0 (2026-08-26)**: Initial release.

© 2026 Oleh Herasymenko. All rights reserved.
