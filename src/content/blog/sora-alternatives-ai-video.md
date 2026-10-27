---
title: "Sora Is Gone: The AI Video Tools We Use Now"
description: "Sora's app closed in April 2026 and its API in September. The Sora alternative we use for client ads, the stack behind three Tagus films, and dated tool facts."
date: "2026-10-27"
category: "social-and-video"
tags: ["ai-video", "sora", "sora-alternative", "ai-video-tools", "higgsfield", "kling", "veo"]
keyword: "sora alternative"
author: "althameem-ali"
cover: { from: "#0e1a2b", to: "#ff6b4a", motif: "prism" }
services: ["ai-video-production", "video-production"]
---

> **Quick answer:** OpenAI closed the Sora app and website on 26 April 2026 and removed Sora 2 and its Videos API on 24 September 2026, without naming a replacement. For client ads we now work on Higgsfield, one platform that runs many models: Nano Banana Pro for keyframes made from reference stills, Kling 4.0 to animate them, and separate tools for voice, music and sound. Google's own routes are Gemini Omni Flash in the Gemini API and Veo 3.1 on Google Cloud.

A disclosure first: we sell AI films. Our [AI video production](/services/ai-video-production) team in Calicut makes them for brands in Kerala, across India and in the Gulf, and we pay for every tool named here like any other customer. No vendor paid for a mention and there are no affiliate links. Where we say why we picked a tool, that is about our own work, not a ranking.

Every tool fact below was read on 27 October 2026 on the maker's own page. Where we couldn't check a figure there, we don't print it.

## What happened to Sora, and when?

OpenAI shut Sora down in two stages. Its help article on the discontinuation says the Sora web and app experiences ended on 26 April 2026 and that the Sora API would end on 24 September 2026 ([OpenAI Help Center](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation), read 27 October 2026).

The developer side is on OpenAI's API deprecations page. OpenAI notified developers on 24 March 2026, and on 24 September 2026 it removed the Videos API, the `sora-2` and `sora-2-pro` models and their dated snapshots. The column for a recommended replacement is empty on every line ([OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations), read 27 October 2026).

If you had an account, the help article says you can export your videos from sora.chatgpt.com/sunset, that Sora data will be permanently deleted after the discontinuation and any final export window, and that ChatGPT or Sora credits you bought can still be spent on Codex.

Sora wasn't the only shutdown this autumn. Google's Gemini API documentation says the Veo 3.1 preview models in that API were shut down on 22 October 2026, and it sends users to Gemini Omni Flash or to the generally available Veo models on Google Cloud ([Gemini API video docs](https://ai.google.dev/gemini-api/docs/video), last updated 22 October 2026, read 27 October 2026). Two endpoints gone within a month is the real lesson: choose a way of working that survives the next one.

## What should you use instead of Sora?

That depends on what you used Sora for.

- **One-off clips from a text prompt.** Most current models do this. Choose on the price of the seconds you keep, your formats and the terms of use.
- **An app built on the Sora API.** You need another API with documented limits. Google's two are set out below; other makers sell API access directly or through platforms that host many models.
- **Ads that must keep the same people, product and logo from shot to shot.** Here the method matters more than the model: reference stills first, every shot approved as a still, then animation. That is how we make client films now.

## Which AI video tools are there now?

The six we get asked about, in alphabetical order, with what we checked on the maker's own pages and how we have used each one. It isn't a ranking.

| Tool | Made by | Checked on 27 October 2026 | How we've used it |
|---|---|---|---|
| Gemini Omni Flash | Google | Limits and price on Google's pages (below) | Not yet on a client film |
| Higgsfield | Higgsfield | A platform that runs other makers' image, video and audio models on one credit balance. Plans are on [its pricing page](https://higgsfield.ai/pricing); we couldn't confirm today's figures, so we don't print them | Our platform for every Tagus Global film, October 2026 |
| Kling 4.0 | Kling AI | Not checked on [Kling's own site](https://klingai.com) for this post | Image to video, five-second clips, for every Tagus shot |
| Runway | Runway | Its own video models and editing tools, sold on plans listed at [runwayml.com](https://runwayml.com); not checked for this post | Not used on a client film |
| Seedance 2.5 | ByteDance | Offered on Higgsfield; limits not checked on ByteDance's pages for this post | Not used on the Tagus films |
| Veo 3.1 | Google | Limits on Google Cloud's pages (below) | Not yet on a client film |

*What each maker publishes changes often, so check the limits and prices on the maker's page on the day you choose.*

### What do Google's pages say about Veo 3.1 and Gemini Omni Flash?

**Veo 3.1** now lives on Google Cloud's Gemini Enterprise Agent Platform. There, `veo-3.1-generate-001` has been generally available since 17 November 2025. It makes clips of 4, 6 or 8 seconds (8 only when it starts from reference images), in 9:16 or 16:9, at 720p, 1080p or 4K, with generated sound, and up to four videos per prompt. Veo 3.1 Fast is also generally available, at up to 1080p. Veo 3.1 Lite, released on 2 April 2026, is still in preview and takes no reference images ([Google Cloud's Veo 3.1 page](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/veo/3-1-generate), last updated 26 October 2026, read 27 October 2026).

**Gemini Omni Flash** (`gemini-omni-1.1-flash`) is the model Google's Gemini API now points video users to. It works from text prompts, reference images (including a first and a last frame) and uploaded video, which it can edit or extend. Output is 16:9 or 9:16, at 720p by default (360p, and upscaled 1080p and 4K, are options), with sound. Each extension adds 3 to 10 seconds, up to 40 seconds in all ([Gemini Omni docs](https://ai.google.dev/gemini-api/docs/omni), read 27 October 2026). Google prices it per token and estimates the effect at about $0.10 a second at 720p on standard pricing ([Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing), last updated 27 October 2026, read 27 October 2026).

## What did we use for Tagus Global's three films?

Tagus Global is a freight and logistics group in Saudi Arabia whose relocation team moves homes, pets, vehicles and offices abroad. In October 2026 we made three films for it: a 46-second vertical reel that follows a family from one enquiry to a new home, a 46-second cinematic version in 16:9, and a 24-second reel from the client's own storyboard about why stronger boxes matter. This is the stack from the credits we delivered with them.

| Job | Tool | Why we used it |
|---|---|---|
| Platform | Higgsfield | One account and one credit balance for keyframes, animation, voice, music and sound, so the cast's reference stills and every take sit in one place |
| Keyframes | Nano Banana Pro, from reference stills | Every shot was generated from stills of one Saudi family, one Saudi crew and the Tagus uniform, so faces, clothes and logos carry from shot to shot |
| Exact counts | GPT Image 2.5 | The 3-ply and 5-ply board close-ups had to show the right number of layers, so we drew them to the real construction |
| Animation | Kling 4.0, image to video | Each approved still became a five-second clip with one written camera move: a slow push in, a crane down, a lateral slide |
| Voice | ElevenLabs Eleven v4, on Higgsfield | Preset voices: "Miles" on the first reel, "Brooks" on the film and the packing reel |
| Music | Sonilo, on Higgsfield | Composed for each film: a stomp-and-clap track for the reel, an orchestral score for the film |
| Sound effects | Mirelo text-to-audio, on Higgsfield, plus our own kit | The crush and the bubble wrap in the packing reel came from Mirelo; the ticks and swishes are our own synthesised sounds |
| Edit | Our own edit | Cuts on the beat and the spoken word, titles, captions, and the client's exact vector logo on every end card |

The main reason for one platform is the switch cost. When a model is retired or a better one arrives, changing it is a choice in the same account, and the reference stills, the approved keyframes and the credit balance stay where they are. For a client reviewing from Saudi Arabia, that meant nothing about the approved look depended on one model staying online.

On cartons, uniforms and the truck, the logo was drawn into each scene from the client's own artwork and then checked against the vector logo; on the end card it is the vector artwork itself. All three films play in full on our [AI videos page](/ai-videos).

## Why do we start from still images instead of a text prompt?

Because a still is cheap to redo and a moving clip isn't. In our credit log for the packing reel, a Nano Banana Pro keyframe at 2K cost 2 Higgsfield credits and a five-second Kling 4.0 clip at 1080p cost 10. A mistake caught at the still stage costs a fifth of one caught after animation. The whole log, retries included, is in our post on [what an AI video costs](/blog/ai-video-cost).

Stills are also where the judgement happens. The first board images showed the wrong number of layers, and the first truck shot loaded green cartons when every other shot had brown kraft boxes. Both were fixed as stills, before a camera move could make them worse. Text-to-video from a fresh prompt gives you a new face, a new uniform and a new logo every time, which is the one thing a brand film can't have.

## How do you choose a Sora alternative for ads?

Run any tool you're considering through the same eight questions.

1. **Does it work from your references?** Reference images, or a first and last frame, keep a cast and a product the same across shots.
2. **Does it make your formats?** 9:16 for Reels and Shorts, 16:9 for YouTube and the website. Our guide to [short-form video formats for the Gulf](/blog/short-form-video-formats-gulf) covers which cuts each platform rewards.
3. **Is the clip length enough?** Ads are cut from short shots: our 24-second packing reel used nine five-second clips.
4. **Do you want its sound?** Generated sound suits atmosphere. A brand voice and music you'll reuse are better made separately and mixed in the edit.
5. **What does a kept second cost?** You pay for every take you generate, not only the ones in the cut.
6. **What do the terms allow?** Read the commercial-use terms for your plan before an ad goes out.
7. **Can you take everything with you?** Full-quality downloads of every still and clip.
8. **Will you label it?** Realistic AI footage needs a label in India and on the big platforms. Our guide to [AI video ads and a real shoot](/blog/ai-video-ads-vs-shoot) sets out the rules and when filming is the better call.

## How do you avoid being stranded by the next shutdown?

Keep everything that isn't the model. For every film we keep the script, the storyboard, the reference stills, every approved keyframe, the prompts and the edit project. The keyframes carry the look, and any image-to-video model can animate them again, so if a model disappears tomorrow, a re-cut means animating approved stills with another one, not starting over.

Two habits help. Have clients approve stills, not clips: a signed-off keyframe is a signed-off look, whatever animates it. And keep the model a setting you can change, on a platform with many models or in your own code, rather than building on one endpoint.

## FAQ

### Is Sora still available?

No. OpenAI discontinued the Sora web and app experiences on 26 April 2026 and removed the Sora 2 models and the Videos API from its API on 24 September 2026, according to its help centre and its API deprecations page (both read 27 October 2026).

### Can I still download my Sora videos?

OpenAI's help article says you can export your content from sora.chatgpt.com/sunset and will get an email when the export is ready. It also says Sora data will be permanently deleted after the discontinuation and any final export window, so export as soon as you can.

### Did OpenAI name a replacement for the Sora API?

No. On OpenAI's deprecations page, the replacement column is empty for the Videos API and for every Sora 2 model and snapshot.

### Is Veo 3.1 still available?

Not in the Gemini API, where the preview models were shut down on 22 October 2026. On Google Cloud's Gemini Enterprise Agent Platform, Veo 3.1 and Veo 3.1 Fast are generally available and Veo 3.1 Lite is in preview (Google's documentation, read 27 October 2026).

### Can an AI video tool keep the same person in every shot?

Yes, if every shot starts from the same reference images instead of a fresh prompt. Generate each keyframe from one set of reference stills, check faces and hands at the start, middle and end of each clip, and regenerate anything that drifts.

## Watch the films, then send us a brief

The Tagus Global films are our answer to "what do you use now?": watch them whole, with sound, on our [AI videos page](/ai-videos), and read how they were made in our [AI video production process](/blog/ai-video-production-process). For AI across your marketing, not only in video, see our [AI marketing work](/ai-marketing-agency). Or [send us the brief](/contact): we'll come back with a script, style frames and an honest call on what to generate and what to film.
