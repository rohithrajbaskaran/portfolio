# Rohithraj Baskaran, SOC analyst portfolio

Live at https://rohithrajbaskaran.github.io/portfolio/

The page is one 12-hour night shift. It starts at 19:00, the clock moves as you scroll, and it ends at sunrise.

| Time | Section | What you can do |
|---|---|---|
| 19:00 | Start | Close the alert about yourself |
| 20:00 | About me | Flip the ID badge for a 20-second summary |
| 21:30 | Experience | Open each job and result, laid out as a process tree |
| 23:00 | Skills | Pick a skill to see where it was used |
| 01:00 | Projects | Move through each case from first clue to lesson |
| 03:00 | Alert game | Judge six alerts, with or without a timer |
| 05:00 | Blog | Filter and read posts |
| 07:00 | Contact | Fill in a ticket that opens in your email app |

Press `/` anywhere for the command bar.

## Edit the content

Everything the page says is in one block near the top of `index.html`, marked **EDIT YOUR CONTENT HERE**. Change the words between the quote marks and save.

Search for `[PLACEHOLDER` to find what still needs filling in.

- **Résumé:** replace `assets/Rohithraj_Baskaran_Resume.pdf` and keep the file name.
- **Add a job, project or post:** copy an existing one in the block and change it. Give it a new `id`.
- **Add a blog post:** put its text in `body`. Until then, set `status` (for example "Being written") and leave `body` empty.
- **Contact form:** it opens the visitor's email app. To receive messages directly, make a form with a service such as Formspree and paste its address into `formEndpoint`.

## Files

```
index.html    The whole site: content, styles, fonts and code
assets/       Résumé, link-preview image, icon for the games
blog/         Forwards old blog links to the new page
drive/        Earlier 3D driving version of the portfolio
quest/        Earlier platform-game version
```

## Run it locally

Double-click `index.html`. The two games need a local server instead:

```bash
python3 -m http.server 8000
```

## Privacy

`index.html` sets no cookies, has no trackers and loads nothing from other sites. (The two older games load fonts and a 3D library from public CDNs.) The visitor alert is read in the browser and never stored or sent. All sample logs and alerts are simulated and use reserved documentation addresses.

Fonts: Schibsted Grotesk and Martian Mono, both under the SIL Open Font License.
