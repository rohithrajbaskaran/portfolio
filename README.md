# Rohithraj Baskaran, SOC analyst portfolio

Live at https://rohithrajbaskaran.github.io/portfolio/

The page has these sections. As you scroll, the background moves from evening to sunrise.

- **About me:** a card you can flip for a short summary
- **Experience:** open each job and result to read more
- **Skills:** click a skill to see where it was used
- **Projects:** open a project to see how it was built
- **Alert game:** judge six security alerts
- **Blog:** filter and read articles
- **Contact:** a form that opens in your email app

Press `/` anywhere for the command bar.

## Edit the content

Everything the page says is in one block near the top of `index.html`, marked **EDIT YOUR CONTENT HERE**. Change the words between the quote marks and save.

Search for `[PLACEHOLDER` to find what still needs filling in.

- **Resume:** replace `assets/Rohithraj_Baskaran_Resume.pdf` and keep the file name.
- **Add a job, project or post:** copy an existing one in the block and change it. Give it a new `id`.
- **Add a blog post:** put its text in `body`. Until then, set `status` (for example "Being written") and leave `body` empty.
- **Contact form:** it opens the visitor's email app. To receive messages directly, make a form with a service such as Formspree and paste its address into `formEndpoint`.

## Files

```
index.html    The whole site: content, styles, fonts and code
assets/       Resume, link-preview image, icon for the games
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
