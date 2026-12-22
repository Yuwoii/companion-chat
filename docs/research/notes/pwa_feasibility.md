# PWA feasibility for a messenger-style companion chat on iPhone and Android

All sources accessed 2026-12-22 unless stated. Current versions on that date: Safari 27.3 / iOS 27.3 (released 14 Dec 2026), with 27.4 in beta — [Safari 27.3 notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes), [Safari 27.4 beta notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_4-release-notes). No device testing was done; this is desk research.

Evidence labels: **[Official]** platform vendor, spec or policy text. **[Compat data]** MDN browser-compat data. **[Bug report]** a developer's reproduction in WebKit Bugzilla, often one device; an Apple radar number means it was imported, not that it was confirmed. **[Anecdotal]** forum or blog. **[Vendor]** marketing source. The "Inferences" sections are this researcher's reasoning.

## Can a PWA deliver a convincing messenger experience? (feasibility table and recommendation)

### Takeaway
Yes on Android Chrome. On iPhone yes for the open-app chat, but only conditionally for "she texts you first": push needs a manual Home Screen install, and iOS 27 still has open bugs in notification taps, keyboard layout and microphone permission. Launch as a PWA, treat iOS push as a bonus rather than the only re-engagement channel, and set a measured trigger for going native.

### Cited Findings

Ratings: Good / Workable (needs a workaround) / Weak / No. Row-level sources are in the sections below.

| Capability | iPhone/iPad: Safari tab | iPhone/iPad: Home Screen web app (iOS 27) | Android: Chrome tab | Android: installed PWA (Chrome) | Workaround |
|---|---|---|---|---|---|
| Install | n/a | Weak: manual Share > Add to Home Screen, no prompt API | n/a | Good: `beforeinstallprompt` | iOS picture guide, shown after a good chat, not on arrival |
| Web push | No | Workable (16.4+) | Good | Good; exempt from Chrome's automatic revocation | Declarative push on iOS; email fallback |
| Tap opens the right chat | n/a | Weak: open bugs on 27.x | Good | Good | On foreground, app fetches and shows newest unread |
| Replace earlier alert (`tag`) | n/a | No | Good | Good | Send one alert per burst; `Topic` for undelivered ones |
| Numeric app badge | No | Good (16.4+) | No | No (`setAppBadge` unsupported) | In-app unread count |
| Silent/background push | No | No | No (`userVisibleOnly` required) | No | Sync on open |
| Voice playback after a tap | Good | Good | Good | Good | Tap-to-play voice bubbles |
| Audible autoplay | No | No (treat as) | Restricted | Allowed once on home screen | One "sound on" tap; never rely on it |
| Voice-note recording | Good | Workable: permission asked again on each launch | Good | Good | Hold-to-record; explain prompt; text fallback |
| Background audio | Workable | Workable: media element, not Web Audio | Not verified | Not verified | Use `<audio>`, short clips |
| Chat keyboard/viewport | Workable | Weak-Workable: several open bugs | Good (108+) | Good | See keyboard section |
| Offline history | Weak: 7-day deletion | Good, best effort | Good | Good | Server is source of truth; `persist()` |
| Background Sync / Fetch | No | No | Good | Good | Resend queue on reopen |

### Inferences
- Recommendation: **PWA first, for both platforms**. The first milestone described in project memory (SFW demo with waitlist) needs no store app and no push. Collect email at signup, because on iOS it is the only channel that works without install.
- Build order: (1) in-tab chat that works with no install; (2) install coaching after a satisfying session; (3) push opt-in inside the installed app, after an explicit "Want me to message you later?"; (4) email fallback for people who do neither.
- Hide the seams: do not promise "she'll text you" to an iPhone user who has not installed. Offer it at the moment of install.
- Suggested trigger for a native iOS app (a judgement, not a sourced threshold): the product depends on proactive messages AND measured iOS install-to-push conversion is too low AND the content fits store rules. If content is explicit, native is not an escape route (see last section).
- Must test on real devices before committing: tap-to-open after overnight backgrounding, keyboard open/close/rotate, microphone after relaunch, and 14 days of daily push on iOS 26.x and 27.x and on Samsung and Xiaomi phones.

### Gaps
- No independent, controlled comparison of PWA and native delivery rates was found.

## Web push: requirements, install, permission, reliability, badges, silent push, EU, rates

### Takeaway
iOS web push works in all regions checked, including the EU, but only for Home Screen web apps, only after a tap, and never silently. Android Chrome has no install requirement. No credible published iOS PWA install rate exists.

### Cited Findings

**iOS/iPadOS requirements**
- [Official, iOS 16.4+] A web app added to the Home Screen can request push permission only in response to direct user interaction. Notifications appear on the Lock Screen, in Notification Center and on a paired Apple Watch, and are managed per app in Settings — [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- [Official] Apple lists web push support as Home Screen web apps on iOS 16.4+ and webpages in Safari 16 on macOS 13+. No Apple Developer Program membership needed — [Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)
- [Official] Third-party iOS browsers can offer Add to Home Screen since 16.4, and the result opens as a web app whichever browser added it — [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- [Official, iOS 26+] Every site added to the Home Screen opens as a web app by default, with "zero requirements" for installability; users can switch off "Open as Web App" — [WebKit, Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- [Official docs; undated page] There is no browser install prompt on iOS; the user must use the Share menu. Each install has isolated storage, so the same PWA can be installed several times — [web.dev](https://web.dev/learn/pwa/installation). (That page also says iOS PWAs lack badging, which is out of date.)
- [Official, iOS 18.4+] Declarative Web Push shows a notification from standard JSON with no service worker needed. `navigate` sets the tap target and `app_badge` the badge — [WebKit](https://webkit.org/blog/16535/meet-declarative-web-push/)

**Silent push**
- [Official, all iOS versions with push] "Safari doesn't support invisible push notifications." If a push is not shown immediately, Safari revokes the site's push permission — [Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)
- [Official, 18.4+] Declarative messages carry no such penalty, because the declared notification is the fallback if the service worker fails — [WebKit](https://webkit.org/blog/16535/meet-declarative-web-push/)
- [Official docs, Chrome] `userVisibleOnly: true` is mandatory; subscribing without it returns an error — [web.dev](https://web.dev/articles/push-notifications-subscribing-a-user)

**Badges**
- [Official, iOS 16.4+] `setAppBadge`/`clearAppBadge` work in Home Screen web apps, in the foreground or while handling a push; the badge displays once notifications are allowed — [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- [Compat data] Chrome for Android does not support `setAppBadge` — [MDN compat data](https://github.com/mdn/browser-compat-data/blob/main/api/Navigator.json). web.dev says WebAPKs "can have" badging, which conflicts or refers to a different mechanism — [web.dev](https://web.dev/learn/pwa/installation)

**Android Chrome**
- [Official docs] Install promotion and `beforeinstallprompt` need HTTPS, a manifest with name, 192px and 512px icons, start_url and display mode, at least one tap, and at least 30 seconds of viewing — [web.dev](https://web.dev/articles/install-criteria)
- [Official docs] Chrome installs as a WebAPK on phones with Google services, appearing in the launcher and Settings > Apps. Firefox, Edge, Brave and Opera create shortcuts — [web.dev](https://web.dev/learn/pwa/installation)
- [Official, announced Oct 2025] Chrome automatically removes notification permission where engagement is very low and volume high, but not for installed web apps. Less than 1% of notifications get any interaction — [Google](https://blog.google/chromium/automatic-notification-permission/)
- [Official, from Jan 2026] Push API rate limits for sites sending many notifications with little engagement: no lower than 1,000 messages/minute, HTTP 429 above that. Inputs are messages and prompts per time on site, plus site engagement — [Chrome](https://developer.chrome.com/blog/web-push-rate-limits)
- [Official docs] FCM high-priority messages are attempted immediately even in Doze; normal priority can wait — [Firebase](https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-priority)

**iOS reliability (bug reports; mostly single reporters)**
- [Bug report, open; iOS 26.6.2 and 27.2.1] If the app was opened from its icon and is in the background, tapping a notification only brings it forward; `notificationclick` does not fire — [WebKit 268797](https://bugs.webkit.org/show_bug.cgi?id=268797). Independent similar report on 27.0.1 — [WebKit 282935](https://bugs.webkit.org/show_bug.cgi?id=282935)
- [Bug report, 9 Dec 2026, iOS 27.2.1] Declarative push opens the right page in most cases, but after hours in the background the tap surfaced the old page (seen twice in a week). That reporter's workaround: on foreground, offer the newest unread item — [WebKit 268797](https://bugs.webkit.org/show_bug.cgi?id=268797)
- [Bug report, open, Dec 2026, iOS 27.2.1] Declarative push with `mutable: true` was not delivered and crashed the web app — [WebKit 334618](https://bugs.webkit.org/show_bug.cgi?id=334618)
- [Bug report, open, Jul 2026, iOS 18.7] Apple's push service returned 201 but the message never reached the device — [WebKit 319865](https://bugs.webkit.org/show_bug.cgi?id=319865)
- [Bug report, open, Jul 2026] `tag` does not replace an earlier notification on iOS; alerts stack — [WebKit 319860](https://bugs.webkit.org/show_bug.cgi?id=319860); [compat data](https://github.com/mdn/browser-compat-data/blob/main/api/Notification.json) agrees `tag` is unsupported on Safari iOS, as are action buttons and images
- [Bug report, open, Jul 2026] After a user turns notifications off in Settings, `Notification.permission` reads "default" rather than "denied" — [WebKit 320551](https://bugs.webkit.org/show_bug.cgi?id=320551)
- [Bug report, 2024, iOS 17.4-17.6] Subscriptions vanished for a few users. A WebKit engineer said `pushsubscriptionchange` is not fired, and that several iOS web push bugs were fixed around 17.5 — [WebKit 273063](https://bugs.webkit.org/show_bug.cgi?id=273063)
- [Anecdotal, 2023 onward] Pushes stop after a handful, or endpoints expire after a week or two — [Apple forum](https://developer.apple.com/forums/thread/728796) (read via search excerpt only; page was behind a bot check)
- [Anecdotal, May 2026] On first launch after install the service worker does not yet control the page, so a naive support check fails and no subscription is saved although the user accepted — [Discourse Meta](https://meta.discourse.org/t/push-notification-subscription-in-ios-pwa-silently-failing-because-of-sw-not-controlling-the-app/402645)

**EU**
- Apple removed Home Screen web apps for EU users in the iOS 17.4 beta, then announced on 1 Mar 2024 that it would keep them; iOS 17.4 shipped with them intact, powered by WebKit — [Synthetixis, Aug 2026](https://synthetixis.com/writing/pwa-ios-2026) (secondary); [TechCrunch](https://techcrunch.com/?p=2673309) (search excerpt)
- [Advocacy group, late 2026] Browser vendors still cannot run installed web apps on their own engines on iOS, even in the EU; the group is asking the Commission to open formal enforcement — [Open Web Advocacy](https://open-web-advocacy.org/blog/1000-days-past-the-dma-deadline-why-are-we-still-waiting-for-browser-competition/). **Conflict:** Oct 2024 press said iOS 18.2 would allow this in the EU — [MacRumors](https://macrumors.com/2024/10/24/ios-18-2-eu-third-party-browser-web-apps). Either way, WebKit behaviour is the realistic target today.

**Published rates**
- [Research, 2021, Chrome telemetry] Notification prompt grant rate 23% on Android and 12% on desktop — [USENIX Security 2021](https://www.usenix.org/conference/usenixsecurity21/presentation/bilogrevic). Google's own listing of the same paper gives 21% and 10% — [Google Research](https://research.google/pubs/shhhbe-quiet-reducing-the-unwanted-interruptions-of-notification-permission-prompts-on-chrome/)
- [Official, Jan 2020] Google News reached an 82.3% accept rate, i.e. context matters. Chrome's docs say a chat app could expect quite high accept rates — [Chrome CrUX](https://developer.chrome.com/blog/notification-permission-data-in-crux)
- [Vendor, undated] Web push opt-in 10%, native iOS 43.9% — [OneSignal](https://onesignal.com/blog/increase-opt-in-rates-for-push-notifications/)

### Inferences
- The iOS funnel multiplies: opens Share sheet × finds Add to Home Screen × reopens from the icon × signs in again (isolated storage) × taps "allow". Expect a steep drop; measure each step.
- Pass a one-time sign-in link or code into the installed app, or the user can land logged out.
- Prefer non-mutable declarative payloads on iOS. Re-check the subscription on every launch, delete endpoints on 404/410, and do not trust HTTP 201 as delivery; record "seen" from the app instead.
- Wait for `navigator.serviceWorker.ready`, not `controller`, before subscribing.
- A warm, user-requested opt-in should beat the web averages above, but there is no companion-app benchmark to prove it.

### Gaps
- No credible published iOS PWA install rate or iOS web push opt-in rate was found. Any number offered should be treated as a guess.
- No quantified web push delivery rate for iOS or for Samsung/Xiaomi battery savers. Native push help pages blame maker-specific battery optimisation for delays, but nothing specific to web push was found.
- Not verified in a primary Apple document dated 2026 that EU web apps behave identically; no 2026 report of an EU-specific push difference was found.

## Audio, voice notes, background behaviour, storage, keyboard and offline

### Takeaway
Tap-to-play voice messages are safe everywhere. The iPhone weak spots are the microphone prompt returning on every launch and the keyboard leaving the layout broken. Installed iOS apps escape the 7-day storage deletion.

### Cited Findings

**Playback and autoplay**
- [Official, iOS 10+] Media with sound needs `play()` called directly from a tap, click or key handler; muted video may autoplay, and un-muting without a gesture pauses it — [WebKit](https://webkit.org/blog/6784/new-video-policies-for-ios/). Old post; no newer policy was found.
- [Bug tracker, 2021 maintainer comment] Active microphone capture or a user gesture is needed to start audio on iOS — [WebKit 183333](https://lists.webkit.org/pipermail/webkit-unassigned/2021-September/994492.html) (search excerpt)
- [Official docs, Chrome] Autoplay with sound is allowed after interaction, or if the user has added the site to the home screen on mobile. An AudioContext made before a gesture starts suspended — [Chrome](https://developer.chrome.com/blog/autoplay)
- [Official, Safari 26.2] Fixed audio failing to play when reopening a Home Screen web app — [release notes](https://developer.apple.com/documentation/safari-release-notes/safari-26_2-release-notes)
- [Official, Safari 27.2] Fixed `decodeAudioData()` failing on valid AAC/M4A — [release notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_2-release-notes)

**Background audio**
- [Bug tracker, fixed in iOS 15.4] Media-element audio keeps playing when a Home Screen app is backgrounded, confirmed by a WebKit engineer. Web Audio is treated as "ambient" and stops by design — [WebKit 198277](https://bugs.webkit.org/show_bug.cgi?id=198277)

**Voice-note recording**
- [Compat data] MediaRecorder: Safari iOS 14+, Chrome 47+ — [MDN compat data](https://github.com/mdn/browser-compat-data/blob/main/api/MediaRecorder.json). [Official] Safari 18.4 added WebM output — [release notes](https://developer.apple.com/documentation/safari-release-notes/safari-18_4-release-notes)
- [Bug report, open, updated 21 Dec 2026; iOS 26/27] Home Screen web apps ask for camera/microphone again on **every launch**, with no per-app "always allow". A Safari tab can remember it — [WebKit 327237](https://bugs.webkit.org/show_bug.cgi?id=327237). A WebKit engineer acknowledged the request as separate from an older bug — [WebKit 215884](https://bugs.webkit.org/show_bug.cgi?id=215884)
- [Bug tracker, 2020-2026] Changing the URL hash could also reset the permission; that bug is now closed as "configuration changed", but a developer still reported prompts after hash or pushState changes in Oct 2026 — [WebKit 215884](https://bugs.webkit.org/show_bug.cgi?id=215884)
- [Official, Safari 27.2] Fixed microphone requests failing permanently after a system audio reset — [release notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_2-release-notes)

**Storage and offline**
- [Official] Safari deletes script-writable storage after 7 days without interaction, but the first-party domain of a Home Screen web app is **exempt**, and its data is isolated from Safari — [WebKit](https://webkit.org/tracking-prevention/)
- [Official, Safari 17+] Origin quota up to 60% of disk, same when installed. Data can still be evicted under storage pressure unless persistent; WebKit grants `navigator.storage.persist()` on heuristics such as being a Home Screen app — [WebKit](https://webkit.org/blog/14403/updates-to-storage-policy/)
- [Reference docs] Chrome: also up to 60% of disk per origin; regularly used sites are very rarely evicted — [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
- [Compat data] Background Sync and Background Fetch: Chrome yes, Safari no — [SyncManager](https://github.com/mdn/browser-compat-data/blob/main/api/SyncManager.json), [BackgroundFetchManager](https://github.com/mdn/browser-compat-data/blob/main/api/BackgroundFetchManager.json)
- [Official, Safari 26.5 / 27] Fixes for IndexedDB connections breaking until reload (26.5) and transactions blocked by a suspended page (27) — [26.5](https://developer.apple.com/documentation/safari-release-notes/safari-26_5-release-notes), [27](https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes)

**Keyboard and viewport**
- [Official, Chrome 108+] Android Chrome resizes only the visual viewport by default; `interactive-widget=resizes-content` restores full resizing — [Chrome](https://developer.chrome.com/blog/viewport-resize-behavior)
- [Official, **Safari 27.3, 14 Dec 2026**] iOS now supports `interactive-widget` (`resizes-visual`, `resizes-content`, `overlays-content`) — [release notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes). Older articles saying Safari ignores it are now out of date for 27.3+.
- [Official, Safari 27] Scroll anchoring enabled, preventing jumps when content is added above — [release notes](https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes)
- [Bug reports, open] In Home Screen apps the viewport stays about 50-68px short after the keyboard closes — [WebKit 329518](https://bugs.webkit.org/show_bug.cgi?id=329518) (iOS 27.2, also 26.6.2), [WebKit 322900](https://bugs.webkit.org/show_bug.cgi?id=322900) (Aug 2026)
- [Bug reports, open, **iOS 27.3**] After rotating to landscape and back, or on some landscape launches, the page gets no keyboard signal and the input can be covered — [WebKit 336381](https://bugs.webkit.org/show_bug.cgi?id=336381), [WebKit 336511](https://bugs.webkit.org/show_bug.cgi?id=336511)
- [Anecdotal, Jul 2026] One developer's workaround for the stuck viewport is toggling `display` off and on for a full-height element after the keyboard closes — [DEV Community](https://dev.to/cederhook/fixing-the-ios-standalone-pwa-keyboard-bug-that-shrinks-your-viewport-for-good-63d)

### Inferences
- Layout: one full-height column, inner scrolling message list, composer as last flex item rather than `position: fixed`; set `interactive-widget=resizes-content`; keep a `visualViewport` fallback for iOS below 27.3; add a "heal" step on blur. Verify whether 27.3 `resizes-content` works in standalone mode; that was not documented.
- Declare portrait orientation in the manifest, but test it: iOS support for that was not checked.
- Record with `isTypeSupported()` and convert on the server to one playback format such as AAC/M4A. Decode problems on iOS before 27.2 favour `<audio>` over Web Audio for bubbles.
- Do not auto-request the microphone at launch. Ask only when the user holds the record button.
- Unsent messages on iOS must wait in a local queue until reopening. Long AI generation must run on the server so that locking the phone does not lose the reply.

### Gaps
- Chrome Android's behaviour for playback and recording while backgrounded was not verified.
- Whether audible autoplay is looser in iOS Home Screen apps is undocumented; treat as not allowed.

## Server-sent delayed messages: payload, expiry, urgency, encryption, lock screen

### Takeaway
Well suited to "she texts you later": the server schedules, and push carries a small encrypted alert. The push companies cannot read the text, but anyone looking at the lock screen may, so default to discreet wording.

### Cited Findings
- [Spec] Services need not support bodies above 4,096 bytes, leaving at most **3,993 bytes** of plaintext — [RFC 8291](https://www.rfc-editor.org/rfc/rfc8291.txt). [Official] Apple returns `PayloadTooLarge` above 4 KB — [Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)
- [Spec] `TTL` in seconds is mandatory; after it elapses the service must not deliver. TTL 0 means deliver now or drop — [RFC 8030](https://www.rfc-editor.org/rfc/rfc8030.txt). [Official] Apple stores for 30 days or fewer, and limits how many it holds for an offline device — [Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)
- [Spec] `Urgency`: very-low, low, normal, high. `Topic` replaces a pending undelivered message with the same topic — [RFC 8030](https://www.rfc-editor.org/rfc/rfc8030.txt). [Official] Apple: use `high` to attempt immediate delivery; `Topic` max 32 characters — [Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)
- [Official] Apple's other limits: VAPID token no more than 1 day ahead and refreshed no more than hourly; 410 means expired; 429 means too many to one device — [Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)
- [Spec] The payload is encrypted between your server and the browser, so the push service cannot read it. Message length can leak unless padded — [RFC 8291](https://www.rfc-editor.org/rfc/rfc8291.txt)
- [Official, iOS 27 guide] Users choose when previews show (Show Previews), globally or per app — [Apple Support](https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/27/ios/27). [Official] Web app notifications are managed in Settings like any other app — [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- [Official] Apple's guideline for store apps: push should not be used to send sensitive personal or confidential information — [App Review Guidelines 4.5.4](https://developer.apple.com/app-store/review/guidelines/). It binds store apps, not PWAs, but is a sound norm.

### Inferences
- The web standards used here offer no "deliver at 21:00" field. Hold the schedule in your own job queue, send when due, and cancel if the user returns first.
- Suggested settings: `high` urgency for a conversational message; TTL of 1-4 hours so "good morning" does not arrive at night; same `Topic` per chat; one push per burst; user-local quiet hours.
- Default alert: neutral app name and "New message". Offer an in-app choice of discreet, name only, or full text. Keep explicit content off the lock screen regardless of setting. The app name and icon also show, so choose them with care.
- Your server composes the text, so this is not end-to-end encrypted chat. Do not market it as such.
- Too many unprompted pushes risk Chrome's limits (non-installed) and mute-by-user on both platforms.

### Gaps
- Not verified on a device: whether an iOS web app shows its own Show Previews control, and what exact sender/app label a declarative notification displays.

## When a store app or Telegram bot is materially better

### Takeaway
Native is better for reliable proactive messaging, persistent microphone permission and install conversion, but brings store content limits and store billing. Telegram gives messenger feel and delivery immediately, but digital sales must use Stars and chats are not private from Telegram. Neither rescues explicit content.

### Cited Findings

**Apple App Store**
- 1.1.4 bans "overtly sexual or pornographic material"; 1.2 requires filtering, reporting, blocking and contact details for user-generated content, and explicitly names AI content creation apps — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- 4.2: an app must go beyond "a repackaged website". 4.7 allows chatbots not embedded in the binary, but the developer is responsible for them, with filtering and age limits — [same](https://developer.apple.com/app-store/review/guidelines/)
- 5.1.2(i): disclose and get explicit permission before sharing personal data with third-party AI — [same](https://developer.apple.com/app-store/review/guidelines/)
- 3.1.1: digital unlocks need in-app purchase. US storefront apps may include external purchase links without the entitlement — [same](https://developer.apple.com/app-store/review/guidelines/). 3.1.3(b): web-bought features may be used in the app if also sold in-app — [same](https://developer.apple.com/app-store/review/guidelines/)
- EU, from 1 Oct 2026: alternative payments and out-of-app offers are allowed alongside in-app purchase; a 5% Core Technology Commission applies to digital sales in apps distributed outside the App Store, replacing the per-install fee — [Apple](https://developer.apple.com/support/apps-in-the-eu)
- EU alternative distribution is reviewed for accuracy, functionality, safety, security and privacy; App Store apps additionally face content and commerce policies — [Apple](https://developer.apple.com/support/apps-in-the-eu)

**Google Play**
- No apps with pornography or content "intended to be sexually gratifying", including sexual text — [Play policy](https://support.google.com/googleplay/android-developer/answer/9878810)
- AI chatbot apps must prevent restricted content and include in-app reporting — [Play AI policy](https://support.google.com/googleplay/android-developer/answer/13985936)
- Play billing is required for in-app digital goods, subject to regional programmes — [Play payments](https://support.google.com/googleplay/android-developer/answer/9858738). In the US, external links are allowed under a programme with reporting and fees — [Play US changes](https://support.google.com/googleplay/android-developer/answer/15582165)

**Telegram bots**
- Digital goods must be sold **exclusively in Telegram Stars**; other payment methods can get a bot hidden from store versions or terminated — [Bot Developer Terms 6.2](https://telegram.org/tos/bot-developers)
- Developer reward is **$0.013 per Star**, with up to a 21-day hold; Stars are not your property and expire after 3 years; payouts run through Fragment, which may not serve every country — [same, 6.2.2-6.2.7](https://telegram.org/tos/bot-developers)
- Turning on topics in private chats adds a 15% fee on Stars purchases — [same, 6.2.6](https://telegram.org/tos/bot-developers)
- Bots must follow Telegram's ToS, must not spam with unsolicited messages, and must have a privacy policy. Broad ban on "illegal... regulated or questionable goods and services" is at Telegram's discretion — [same, 4 and 5.2](https://telegram.org/tos/bot-developers)
- ToS bans *illegal* pornographic content on public bots; EU users must be 18+ to sign up — [Telegram EU ToS](https://telegram.org/tos/eu?setln=en). It does not expressly approve legal adult content.
- Free sending is about 1 message/second per chat and 30/second in bulk — [Bot FAQ](https://core.telegram.org/bots/faq). Voice notes: OGG up to 1 MB (larger go as files) — [Bot API](https://core.telegram.org/bots/api)
- End-to-end encryption covers Secret Chats and calls; bots receive user messages and public profile data — [Telegram Privacy Policy](https://telegram.org/privacy)

| Need | PWA | Native store app | Telegram bot |
|---|---|---|---|
| No-install trial | Best | Worst | Good if user has Telegram |
| Proactive messages on iPhone | Weak-Workable | Best | Good (inherits Telegram's notifications) |
| Voice notes | Workable on iOS | Best | Good |
| Own brand, UI and data | Best | Good | Weak |
| Payment freedom | Best (card processor's rules still apply) | Limited, varies by region | Stars only |
| Explicit content | Not subject to store review (law and processor rules apply) | No | Uncertain, discretionary |
| Platform removal risk | Lowest | High | High |

### Inferences
- Build native if: iOS users are the majority, proactive messaging drives retention, and content stays store-safe. A thin wrapper is risky under 4.2; use native push, audio and a real chat UI.
- On Android there is little to gain technically from a store app; its value is discovery and trust.
- Use Telegram as a cheap experiment to test whether proactive messages keep people coming back, in SFW form. Do not route Telegram users to a card checkout for the same digital service without legal review of 6.2.
- The payout, not the user price, is what matters in Telegram: 1,000 Stars returns about $13 before tax and any Fragment costs.

### Gaps
- Exact user price per Star was not retrievable (varies by region and store), so Telegram's effective take rate is not stated.
- No primary source was found on Telegram enforcement against consenting-adult AI companion bots. Press coverage found concerned non-consensual deepfake bots, a different issue.
- Current Apple and Google standard commission percentages were not verified here.
- Payment processors' adult/AI companion rules and age-verification law are outside this scope.
