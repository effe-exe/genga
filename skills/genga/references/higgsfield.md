# Using Higgsfield

Checked on **24 December 2026**. Names, limits and prices change: look them up again
before you promise anything. Genga is independent and not affiliated with Higgsfield or
Kling.

## Connecting it

From [Higgsfield's help page](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent):

| Assistant | How |
|---|---|
| Claude, web and desktop | Settings, Connectors, add a custom connector with `https://mcp.higgsfield.ai/mcp`, then sign in |
| ChatGPT | The official Higgsfield plugin. Their page says audio isn't available there |
| Cursor | Customize, Marketplace, Higgsfield |
| Claude Code and similar | Higgsfield's own CLI: follow the page above |
| Others | If it accepts MCP servers, try the same address. If not, work by hand |

An active paid plan is needed. **Everything made through an assistant uses credits, on any plan.**
Unlimited and free generations work only on their website. If the person has them, the
by-hand route can be cheaper: tell them.

Never ask for a password or a key in chat. The sign-in happens on Higgsfield's page.

## Connected route

Tool names as we saw them; yours may carry a prefix.

1. `balance`: what they have.
2. `models_explore` with `action: "get"` for the model you want to use: read its limits
   today.
3. `estimate_image_cost`, `estimate_video_cost`, `estimate_audio_cost`: free, and they give
   the number for the price card. Quote with exactly the length, resolution and quantity
   you'll use.
4. After the yes: `generate_image` or `generate_video`, then `jobs_wait`.
5. The person's own pictures: `media_upload`, send the file, `media_confirm`; for a web
   address `media_import_url`. The prompt then uses the id you get back.

If a call times out, look for the job (`show_generations`) before anything else. Sending
it again may pay twice.

## Which model

| For | Use | Good to know |
|---|---|---|
| Characters, places, objects | Anime Cast `animation_studio_image`, Anime Locations `animation_studio_location`, Anime Props `animation_studio_prop` | Wide 16:9 sheets in a shared drawing style, which you must choose from their list. Up to five reference pictures |
| The same, in any style | Any good image model, inside or outside Higgsfield | Ours came from another service. Pictures the person draws are best of all |
| Vertical scene with several pictures | Kling 4.5 `kling_4_5_preview`, pictures as `image_references` | 3 to 45 seconds, up to 10 pictures. This is what we used |
| Horizontal scene, less to decide | Anime Studio `animation_studio_video` | Drawn by Kling 4.5 too. With several pictures its clip is 16:9; for vertical it needs a vertical first frame |

The connector's Kling 4.5 can't mix a first or last frame with reference pictures: choose one.

Two tricks from Higgsfield's own [ITOKIRI tutorial](https://www.youtube.com/watch?v=_pCSCiFnKPg), which we haven't tried yet:

- **More than ten pictures.** Put them all on one sheet, number each one, and use the numbers in the
  prompt. In the film the sheet is the first frame (`start_image`), so the clip may open on
  it: cut those frames.
- **A new angle that must match the next shot.** Make a short clip with a first frame and, as last
  frame (`end_image`), the opening still of the shot that follows.

Higgsfield also has its own guided workflow: `/anime-studio` inside the connector. It is
good for episodes and saved casts. If the person prefers it, load it and follow it: rule 1
of this skill still applies.

## Draft, then final

- Draft: `resolution: "480p"`, `draft: true`, plus the length, `aspect_ratio` and
  `prompt_mode`. We used `director` with a prompt already split into shots.
- Final: a new `generate_video` on the same model with only `draft_job_id`. It finishes that
  take at 1080p instead of rolling the dice again. Quote it first.

## By-hand route

1. On higgsfield.ai pick the image tool, paste your prompt, choose the shape and read the
   price on the button. Do it once for each picture.
2. In video choose Kling 4.5, reference mode, and upload the pictures **in the order of the
   prompt**: the first is `@image1`.
3. Set length, shape and 480p draft. Read the price before pressing.
4. Send the assistant the clip, or screenshots at the seconds it asks for.

Labels on the site move around. If one isn't there, ask the person for a screenshot instead of
guessing.

## What it cost on 24 December 2026

Quotes from the connector, in credits:

| | Credits |
|---|---|
| One Anime Cast or Anime Locations sheet | 1.75 |
| One sound effect | 0.4 |
| Video, 480p draft | 1 for each second |
| Video, 1080p | 2.5 for each second |

Finishing a draft costs slightly more than a fresh 1080p quote of the same length: our drafts were
quoted at 77.5 for 30 seconds, 27.5 for 10 and 22.5 for 8, always about one second more. Quote the final with `draft_job_id` before asking for the yes.

So a first scene of 15 seconds with three pictures is about 5 + 15 + 40 = **60 credits** if the
first draft is good, and 15 more for every other draft. Say it like that: people should know
the cost of a second try before the first one.
