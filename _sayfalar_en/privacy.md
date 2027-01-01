---
baslik: Privacy Policy
menu_adi: Privacy
aciklama: Privacy policy of the Eloran Mini app and the mini.eloran.app website.
menude: false
altbilgide: true
sira: 10
guncelleme: 1 January 2027
korumali: true
karsilik: /gizlilik/
---
{% assign a = site.data.ayarlar %}
This policy explains what information the **{{ a.magaza_basligi_en }}** mobile app ("the app", listed as "{{ a.magaza_basligi }}" in Turkish) and the **mini.eloran.app** website handle, and how. The app is developed and published by **{{ a.gelistirici_adi | default: "Eloran" }}**.

## In short

- The customers, appointments, payments and photos you enter are kept only **on your phone**. They are not sent to us. On iPhone they may be included in your own iCloud backup.
- You do not need an account. The app has no server of ours and no ads.
- The Google component that reads text from photos may send Google **technical usage information** only. Your photos and the text in them are not sent.

## Data stored on your device

If you enter it, the following is stored only on your device, in the app's own records:

- Your business name, working hours, services, prices, IBAN and meeting link
- Your customers' names, phone numbers, addresses, birthdays (day and month), promotional message consent, notes and photos
- A parent or guardian's name and phone number, for example for students
- Appointments, payments, deposits, packages, expenses and the waiting list
- If you use them, the consent forms your customers sign: the form text, the signature and the date it was signed

We cannot access this data. Android's cloud backup is turned off for this app.

On iPhone, your records may be included in your own iCloud backup if it is turned on. Appointments you write to the phone's calendar may also sync with your iCloud calendar. We cannot access this data.

## Contacts

The Android app does not ask for the contacts permission. "Pick from contacts" opens your phone's own contacts screen, and the app only receives the name and number of the person you choose. It cannot see the rest of your contacts.

The iPhone app does not ask for it either; the iOS contact picker opens and the app only receives the name and number of the person you choose.

## Signed consent forms (optional)

If you turn on consent forms, your customer reads the text you wrote on your phone and signs it with a finger. The form and the signature are stored on your phone with the customer's record and are not sent to us. The signature is kept only as a drawing and is not used to verify identity. If you save a backup file, the forms and signatures are included in it.

## Camera and photos

We use the camera permission only when you choose to take a photo:

- **Customer photo:** A photo you add is stored on your device. If you save a backup file, photos are included in it.
- **Import from a photo (Android only):** A photo of your appointment book or price list, or a PDF file, is read on your device and is not added to the app's records. Only the customers, appointments and services you confirm are saved.

## Google ML Kit (reading text from photos)

This section applies to the Android app only. Text in photos and PDFs is read on your device by Google's ML Kit component. According to Google, the images and the text read from them are not sent to Google. For diagnostics and usage analytics, ML Kit may send Google the following: the phone's manufacturer, model and Android version; the app's name and version; processing time, data size and error codes; and an identifier specific to the installation that is not used to identify a person. This information is encrypted in transit. We do not receive it and cannot see it. Details: [ML Kit terms and privacy](https://developers.google.com/ml-kit/terms).

## Voice booking

On Android, when you use "Voice booking", your phone's own speech recognition app (for example Google's or Samsung's) opens and turns your speech into text. Our app has no microphone permission and only receives the resulting sentence. The speech recognition app handles your voice under its own privacy policy and may use the internet.

On iPhone you type the sentence or say it with the keyboard's microphone. The iPhone's own dictation turns your speech into text, and the app only receives the resulting sentence.

## Notifications and app lock

Reminder notifications are scheduled locally on your device. No notification server is used. The app lock uses your phone's own fingerprint or face recognition, and the app has no access to your biometric data.

## WhatsApp messages

When you tap "Remind" or "Message", the app passes the message it prepared and the phone number of the customer (or of the parent or guardian, if there is one) to the WhatsApp app on your device. The message is only sent when you tap send in WhatsApp. The app never sends messages on its own. How WhatsApp handles data is subject to WhatsApp's own privacy policy.

## WhatsApp question helper (optional)

This feature is off by default and only works if you grant Android's "Notification access" permission. With this permission Android passes every notification on the phone to the app. The app skips all notifications that are not from WhatsApp without processing them. In a WhatsApp notification it looks only at the sender's name and the message text, and if the text asks about an appointment it suggests your free times.

If a customer who has an appointment writes that they are coming or cannot come, the app shows you a notification; the appointment is marked only when you tap.

Messages are not written to the app's records and are not sent off the device. If you tap a suggested time, the reply goes from your WhatsApp, and the sender's name and the time you chose are stored on your device as a draft appointment. You can turn the permission off in Android settings at any time.

## Backups

"Back up now" saves your data to a file. You choose where that file goes (for example Google Drive, email or WhatsApp), and the backup file is under your control.

On Android, if you turn on "Automatic nightly backup" (Pro), the app writes a backup every night to the folder you chose and keeps the last 7 files. If a cloud app syncs that folder, the file also goes to that service. Backup files are not encrypted. They contain customer information, so keep them somewhere safe.

The app also keeps a copy inside its own space on your phone, before updates and once a day. These copies never leave the phone and are deleted with the app.

## Purchases

Pro is bought through Google Play or the App Store. Your payment details are not shared with us. The app only learns from the store whether the purchase was made and whether a new version is available. On iPhone, if you start the free trial, it also learns the trial's start date from the App Store.

## Your customers' data

The business that enters customer information into the app is responsible for that data. Under the EU and UK GDPR it is the **data controller**, and under the Turkish Personal Data Protection Law No. 6698 (KVKK) it is the "veri sorumlusu". Other countries may have similar rules. We recommend that you record your customers' information only for appointments and delete it when they ask. When you delete a customer in the app, their appointments, packages, photos and signed forms are deleted too. If you record information about people under 18, such as students, you need the consent of their parent or guardian.

## How long data is kept, and deletion

Records stay on your device until you delete them or uninstall the app. Because your data is only on your device, you delete it yourself. Details: [Deleting your data]({{ '/en/delete-data/' | relative_url }}).

## This website

mini.eloran.app uses no cookies, analytics, ads or trackers. It has no forms and collects no information from you. The site is hosted on GitHub Pages. When you visit it, GitHub may process technical information such as your IP address in its own server logs for security and to run the service, under the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Security

Records are kept in the app's own storage area, which is closed to other apps. You can also turn on the app lock.

## Children

The app is designed for businesses and is not directed at people under 18.

## Changes

If we update this policy, we publish the new version on this page and change the date at the top.

## Contact

For questions: {% include eposta.html %}
