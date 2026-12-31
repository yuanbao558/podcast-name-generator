# Podcast Name Generator

A free, browser-based podcast name generator. Enter your show topic, pick a style, and get 18 name ideas at a time — each with a character count, ready to copy or shortlist. No sign-up, no backend, everything runs locally in your browser.

**Live site:** https://yuanbao558.github.io/podcast-name-generator/

## Features

- 18 name ideas per generation, with character counts
- Styles: funny, professional, clever, true crime, business, comedy, tech, history, sports
- Dedicated generator pages by podcast type (funny, business, comedy, history, sports, tech, true crime)
- A podcast name ideas list and a guide on how to name a podcast
- Copy / shortlist workflow for comparing candidates
- Pure HTML/CSS/JS — no build step, no dependencies, no tracking of your inputs

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Main generator |
| `funny-podcast-name-generator.html` | Funny podcast names |
| `history-podcast-name-generator.html` | History podcast names |
| `business-podcast-name-generator.html` | Business podcast names |
| `comedy-podcast-name-generator.html` | Comedy podcast names |
| `tech-podcast-name-generator.html` | Tech podcast names |
| `true-crime-podcast-name-generator.html` | True crime podcast names |
| `sports-podcast-name-generator.html` | Sports podcast names |
| `podcast-name-ideas.html` | Name ideas list |
| `how-to-name-a-podcast.html` | Naming guide |

## Run locally

No build step. Clone the repo and open `index.html`, or serve the folder:

```bash
git clone https://github.com/yuanbao558/podcast-name-generator.git
cd podcast-name-generator
python3 -m http.server 8000
# open http://localhost:8000
```

## Contributing

Issues and pull requests are welcome — new name patterns, style ideas, accessibility fixes, and copy improvements especially. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
