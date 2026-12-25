<p align="center"><img src="assets/banner.svg" alt="Genga. From an idea to your own anime scene." width="100%"></p>

# Genga

**[In italiano](README.it.md)**

A skill that takes you from an idea to a finished anime scene, with characters that are yours.
You direct. Your AI assistant does the preparing: story, characters, place, storyboard, the
prompt second by second, the draft, the review, the final and the sound.

*Genga (原画) are the key drawings of an anime: the few that decide all the others.*

## What you need

- An AI assistant: Claude, ChatGPT, Cursor or another one that can read files.
- A [Higgsfield](https://higgsfield.ai) account with credits. The video is drawn there, by Kling 4.5.

You can connect Higgsfield to the assistant or do the clicking yourself on their website: the
skill works both ways.

## Start

**Claude Code and other tools that read skills**

```bash
git clone https://github.com/effe-exe/genga
mkdir -p ~/.claude/skills && cp -r genga/skills/genga ~/.claude/skills/
```

Then type `/genga` and say your idea.

**Claude app**: add [genga.zip](dist/genga.zip) to your skills in the settings.

**ChatGPT and everything else**: download [genga-one-file.md](dist/genga-one-file.md), attach it to a
new chat and write: *use this to make my anime*.

You can write in your own language.

## What happens

| | You get | Costs |
|---|---|---|
| 1 | An idea with something at stake | nothing |
| 2-3 | Characters and a place, checked against famous ones | nothing |
| 4 | Two to four pictures that fix the look | credits, after your yes |
| 5-6 | A storyboard and a video prompt, checked for mistakes | nothing |
| 7-8 | A 480p draft and an honest list of its faults | credits, after your yes |
| 9 | The 1080p final | credits, after your yes |
| 10-11 | The sound, a cover, and what you really spent | depends on the sounds |

**It never spends without asking.** Before each paid step you see the price and what you have
left. That is an instruction to the assistant, not a lock: if you want to be sure, keep your
assistant's own confirmations switched on for Higgsfield.

On 24 December 2026, 15 seconds with three pictures came to about 60 credits: 5 for the
pictures, 15 for the draft and about 40 for the final. Each extra draft adds 15.

## An example

[La cava](examples/la-cava) is the scene we built it on: two beasts, two handlers and a caged
cub, with the pictures, the prompts, the draft we threw away and the real cost.

<a href="examples/la-cava"><img src="examples/la-cava/final-1-gramigna.jpg" alt="A six-legged beast with bone-white plates breaks the floor" width="32%"> <img src="examples/la-cava/after-punch.jpg" alt="A woman punches a bald man with a chained fist, a key flies up" width="32%"> <img src="examples/la-cava/final-3-bite.jpg" alt="The beast bites the neck of a black bird with one violet eye" width="32%"></a>

## Check a prompt before paying

It works on its own too. It finds holes between shots, a wrong length, pictures attached and
never named, and brackets left empty. No installation, only Node.

```bash
node skills/genga/scripts/check.mjs prompt.txt --seconds 15 --images 3
```

## What it won't do

- Copy characters, creatures or styles that belong to someone. It helps you find what you love
  in them and build your own.
- Promise a perfect take. Video models still add legs and lose wounds. That's what the draft
  is for.

## Changing it

The skill is in `skills/genga`. After a change run `node scripts/build.mjs` to rebuild the
single file and the zip, then `node --test test/*.test.mjs`.

## Credits

Made by Federico Vietti ([effe.exe](https://effedotexe.com), [@effe-exe](https://github.com/effe-exe)),
written up with Claude.

The pictures and video are made with the person's own tools: Higgsfield's connector, Anime Studio and
[Kling](https://kling.ai). Their Anime Studio workflow showed us what an assistant can do in this field, and
some facts about limits come from their guides. The advice on the camera side,
several opponents, silent acting, crowds, spoken lines and joining takes comes from their
[ITOKIRI tutorial](https://www.youtube.com/watch?v=_pCSCiFnKPg). The text and the code here are ours. Genga is
independent, and not affiliated with Higgsfield, Kling, Anthropic or OpenAI.

## License

[CC BY 4.0](LICENSE): use it, change it and share it, also for paid work, as long as you credit
it. What you make with it is yours; check the terms of the tools you make it with.
