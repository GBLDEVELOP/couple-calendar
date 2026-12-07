# Changelog

Format: Version MAJOR.MINOR.yyyymmddhhmm (Bangkok time). Timestamps of 1.0 and 1.1 are approximate.

## Version 1.8.202612072009
- Fixed date and time fields overflowing the screen on iPhone/iPad Safari (new-entry form and import form).

## Version 1.7.202612072003
- Default Gemini model is now gemini-3.5-flash-lite (the model name can still be overridden per device in My AI key).

## Version 1.6.202612071958
- App logo can be uploaded in System settings (crop and zoom). It shows next to the app title and is used for the browser tab icon and the iPhone/iPad home-screen icon.
- Download buttons export the logo as icon-192.png and icon-512.png so the owner can replace the files in the GitHub icons folder (needed for the installed icon on Android and desktop).

## Version 1.5.202612071950
- Cleaner schedule cards: the "Background" button is replaced by a three-dot menu (top right of your own card) with Change background, My profile and View as someone else; the city chip is now plain dim text.

## Version 1.4.202612071947
- Voice dictation language is now its own setting (Profile > Voice language, default Thai) instead of following the UI language, which is English by default.

## Version 1.3.202612071923
- AI key test and all AI calls now time out after 30 seconds instead of hanging on "Testing...".
- An invalid Gemini key is now reported as "key invalid" instead of a generic error.
- Default Gemini model changed to gemini-3.8-flash (still editable per person).

## Version 1.2.202612071905
- Default UI language is now English; each person can switch language in their own profile.
- Save button in Profile and System settings is now pinned to the bottom of the dialog.
- "View as someone else" moved from the header into Profile.
- Fixed a load-time crash caused by the English default.
- Added a version label at the bottom of the Profile dialog.

## Version 1.1.202612071845
- Added a master admin mode: the owner account only manages system settings and invites, with no schedule or diary and no access to other people's data (enforced in the Firestore rules).
- Added a list of people who have signed in (email and name) on the master admin page.

## Version 1.0.202612071729
- First GitHub Pages + Firebase port of the Artifact version.
- Firebase sign-in (Google or email/password), invite-by-email with roles (member, viewer, admin).
- Bring-your-own AI key (Gemini, Claude, OpenAI) stored only in the local browser; AI is off by default; token warnings reworded.
- PWA install files, offline cache, Thai README.
