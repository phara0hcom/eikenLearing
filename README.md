# Dino English

A picture-heavy English course for a young child getting ready for the Eiken Grade 5 test (英検5級).

- **Learning plan:** five lessons in ten short days, dated on the weekdays you choose. A missed day moves the plan.
- **Words:** 8 picture words per lesson, then a listening game.
- **Choose:** 5 fill-in-the-blank questions per lesson, in the style of the test.
- **Read:** 3 short sections per lesson with 4 questions. The picture opens after the answer.
- **Listen:** one longer dinosaur story per lesson with 5 questions, then the words to read together.
- **Grown-ups page:** first-try scores, strong and weak points by skill, missed questions, and tips.
- **Report:** "Copy report" gives a text summary to plan the next lessons from.

Made for phones and iPads, upright or sideways. It can be added to the Home Screen.

Only the sign-in page shows until a grown-up signs in with an allowed Google account. Progress is saved online and shared between devices. If the internet drops while it is open, answers are kept on the device and sent later.

## Put it online

It runs on Vercel with a Neon database and Google sign-in. Follow [SETUP.md](SETUP.md).

To try the lessons without any of that, open `public/index.html`.

## What is where

- `public/` the app itself: plain HTML, CSS and JavaScript, no build step
- `api/` two Vercel functions: Google sign-in, and saving progress
- `lib/`, `drizzle/` database tables and settings
- `tools/` makes the voices and pictures

## Change the lessons

All text is in `public/js/content.js`. In each question the first choice is the right one; the app shuffles them.
Give each question a skill (`s:`) from the `SKILLS` list, so that the report can count it.
After changing text, record the new clips (steps are at the top of `tools/make_audio.py`).
After adding a picture name, run `tools/build-icons.js`.

## Credits

- Stories, questions and dinosaur characters: original to this project.
- Small pictures: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT).
- Voices: made with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0).
- Fonts: Andika and Baloo 2 (SIL Open Font License, in `public/fonts/`).

This is unofficial practice material, not made or approved by the Eiken Foundation of Japan.
