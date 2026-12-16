# Topic bot

Finds what people search for around editing talking videos and turns it into guide drafts.

1. `scripts/run-topic-bot.mjs` asks Google Suggest (per market in `seeds.json`: en, es, vi) and YouTube search,
   sorts each suggestion into an intent (filler, silence, stumble, jumpcut, captions, audio, talking)
   and a tool (CapCut, Premiere, TikTok, free…), scores the combination by how often it comes up,
   and writes `drafts/DATE.json` + `drafts/DATE.md`. Topics already in `data/topics.json` are skipped.
2. `scripts/publish-topic-drafts.mjs` adds the best drafts to `data/topics.json` and rebuilds the site.
3. `scripts/commit-topic-publish.mjs` commits and pushes; `scripts/submit-sitemap.mjs` pings Google
   Search Console.

`scripts/topic-bot-cron.sh` runs all of it from launchd (`com.talktrim.topic-bot`, 10:00 / 15:00 / 20:00).
Settings live in `~/.bubu/talktrim-topic-bot.env`.
