# Article content

One Markdown file per page. Run `node scripts/build-content.mjs` after editing; it checks every
file and writes `src/data/content.generated.json`, which the site reads.

- `content/articles/<slug>.md`: a page at `/songs/<slug>` or `/stories/<slug>`
- `content/videos/<video-slug>.md`: extra content for the page at `/video/<video-slug>`

Each file starts with a JSON frontmatter block between `---` lines, then the Markdown body.

## New article

```
---
{
  "section": "songs",
  "kind": "song",
  "batch": 1,
  "title": "Max 46 characters",
  "description": "110 to 155 characters",
  "h1": "Page heading",
  "ageRange": "2-5",
  "updated": "2026-12-25",
  "lyricsRights": "protected",
  "videos": [{ "id": "YOUTUBE_ID", "label": "Full song, HeyKids channel" }],
  "related": ["/songs/another-slug", "/video/a-video-slug"],
  "check": ["Things a human must verify by watching the video. Never shown on the site."]
}
---
A quick answer of 40 to 60 words. It is always the first paragraph.

## A heading
...
## Questions parents ask
### A question?
An answer.
## Sources
- [Page title](https://...)
```

`section` is `songs` or `stories`. `kind` is `song`, `story` or `hub`.
Body length: song 500-900 words, story 700-1,000, hub 550-900.
The page itself shows the videos and the related links, so the body does not repeat them.

## Video page content

```
---
{
  "batch": 3,
  "seoTitle": "Max 46 characters",
  "description": "120 to 600 characters. Shown as the intro; the first sentences become the meta description.",
  "ageRange": "2-5",
  "language": "en",
  "learningPoints": ["three short points"],
  "parentTips": "One paragraph with something to do after watching.",
  "tags": ["three", "short", "tags"],
  "lyricsRights": "protected",
  "check": []
}
---
## ...
```

The body is what comes after the intro: batch 3 needs 380-800 words, batch 5 170-420 words, batch 7 170-450 words, batch 8 110-450 words (Shorts, live streams and other thin videos: a short page is better than a padded one).
Sources are required whenever the body states a fact about history or science.
The old lyrics box of a page is hidden once it has a file here, so any lyrics belong in the body.

## Markdown the site understands

Headings `##` and `###`, paragraphs, `-` and `1.` lists, tables, `>` quotes, `**bold**`, `*italic*`,
`[links](url)`, and a fenced block with three backticks for verses. Nothing else, no HTML.

## Rules

1. **Invent nothing.** Every claim about origin, history, authorship or science needs a source you
   actually saw in a search result or page, linked under `## Sources`. If you cannot confirm it,
   leave it out or say plainly that it is uncertain.
2. **Lyrics.** `public-domain`: the full traditional text may be printed (in a fenced block), from a
   source you name. `protected` or `unclear`: never print lyrics. Summarise in your own words and
   quote at most one short line (under 10 words). No fenced blocks.
3. **You cannot watch the videos.** Do not describe scenes, characters, order of verses or actions as
   fact unless a source says so. Put anything that needs watching in `check`. Activities and
   actions you suggest yourself are fine when worded as suggestions.
4. **No medical advice.** No promises about development ("boosts IQ"). WHO advises no screen time
   under age 2, so never recommend screen viewing for under-2s.
5. **Write for a parent or teacher** reading on a phone: plain English, short paragraphs, concrete
   things to do and say. No filler openings ("In today's digital world"), no repeating the title,
   no stock phrases, and do not give every article the same skeleton sentences.
6. Do not claim the site made the video or is affiliated with the channel.
7. Never mention Search Console figures, traffic or SEO in any file under `content/`.
