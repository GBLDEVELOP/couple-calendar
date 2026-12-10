# Changelog

Format: Version MAJOR.MINOR.yyyymmddhhmm (Bangkok time). Timestamps of 1.0 and 1.1 are approximate.

## Version 1.11.202612101842
- Diary: unlimited entries per day. Saving no longer replaces the day's entry; each save adds a new entry (with time). Existing single entries stay as they are.
- Each entry has Edit (update text, mood, or switch private/shared) and Delete (tap twice). The editor clears after every save so you can write another.
- Today board shows up to 3 newest entries per person, with a "+N" link for the rest. The recent list shows the latest 15 entries across days.

## Version 1.10.202612101838
- Diary now has its own date, separate from the calendar's selected day: opening the Diary tab always starts on today, so entries land on the Today board. Added previous/next day buttons, a "Today" shortcut, a note when the date is not today, and a "My recent diary entries" list (tap to open).
- Header on phones: the profile chip always stays on the right, on the same row as the title; System settings is now a round gear icon button (visible only to admins/owner).

## Version 1.9.202612101822
- Diary: after saving, the entry appears as a "Saved" card at the top of the Diary page, with a Delete button (tap twice to confirm).
- Home board: each person's diary for today now shows under their name, before the schedule (tap it to open the Diary page; your private entry shows with a lock icon, only to you).
- Header on phones: app title stays on one line and the profile name is no longer cut off.
- Removed the hint line "Tap your name at the top right..." under the cards.
- Card transparency slider now goes up to 100% (was 70%).
- AI parsing: fixed replies in array or wrapped form being ignored (form stayed empty); errors from the AI provider are now shown in the sheet with a "Fill in the form myself" button; import also accepts wrapped replies.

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
