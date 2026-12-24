# Sound

Half of a hit is heard. Kling 4.5 makes a sound track with the picture: treat it as a
guide, keep the moments that work and cover the ones that don't.

## Plan

One line for each moment: second, main sound, what's under it.

- **Silence first.** Cut everything for up to a second before the biggest hit. It costs
  nothing and does more than any effect.
- **One big sound at a time.** Two together become noise.
- **Build a hit in layers:** something low, something that cracks, and debris that falls
  after. A low boom alone disappears on a phone.
- **Give each character one sound** and never lend it to others. In our scene the calm
  beast never roars: only dry clicks. It is scarier than the loud one.
- **Pain sounds higher than anger.**
- **The place breathes:** wind, a lamp, water, at a level you notice only when it stops.
- **On the frame, never before.** An effect that's early looks like a mistake; a few
  hundredths late looks heavy.
- Music only if it comes from a source with a licence for where it will be posted.

## Making it

- Higgsfield's connector has a `/sfx` workflow that puts effects on an existing video and
  mixes them. Load it and follow it. Generated sounds cost credits: price card.
- Any sound library or generator with a licence works too. Ask for one isolated sound at a
  time: `heavy marble slab cracking, close, dry, no music, no voice, 2 seconds`.
- To put them together with ffmpeg, delay each sound to its second (`adelay`), mix (`amix`
  with `normalize=0`) and even the level out (`loudnorm=I=-14:TP=-1`), a common target for
  social video.

## Check

The person listens twice: on a phone speaker, then with headphones. You probably can't hear
it. Say so, and give them the seconds where you want their ear.
