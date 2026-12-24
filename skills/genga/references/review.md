# Reviewing a draft

Watch the draft for what it is: a cheap way to find faults. It will have some.

## How to look

If you can run ffmpeg, take two stills for every second and look at them in order:

```
ffmpeg -i draft.mp4 -vf "fps=2,scale=320:-2,tile=6x5" sheet_%02d.png
```

Then look closer at the hits, four times denser: `-ss 19 -t 2 -vf "fps=8,..."`. If you can't open
video, ask the person for screenshots at the seconds you name. A still doesn't show
rhythm or sound: the person has to judge those, so ask them two precise questions, for
example "does the silence at 16 feel long enough?".

## What to look for

| Look at | Typical fault |
|---|---|
| Characters | Legs or arms appear, the object changes hand, a face turns generic |
| Wounds and damage | They vanish after the cut |
| Place | Landmark moves, lamps come back on |
| Cuts | A shot missing, two merged, an action shown twice |
| The key moment | Too small, too far, or over before you see it |
| Hits | No wind-up, no reaction, bodies pass through each other |
| Look | It turns 3D: soft shading, texture, gliding movement. Redo the pictures flatter first, then the LOOK block |
| Pace | Shots go on after the action is over |
| Edges | The reference picture itself on screen, writing, a stray logo |
| Originality | Someone famous crept in |

Watch for things that tell the wrong story, too: a shadow or a hat in the wrong place can make
people believe someone else is there.

## Report

Seconds, fault, how much it hurts (1 a detail, 2 a viewer notices, 3 it breaks the scene).
Then **one** recommendation:

- **Keep.** Only 1s. The final may keep small faults: say which ones.
- **Fix in the edit, for free.** Cut a bad half second, repeat a good frame, hide a jump
  under a sound or an impact frame. Cut the tail of every shot: ours went from 30.7 to 24.2
  seconds and got faster. Shake the picture on the hits. Try this before paying.
- **Splice.** You already have two takes: use the good part of each, joined on a cut or a hit.
  At 1080p you pay to finish every take you use, so put that on the price card.
- **Make only what's missing.** The take is good but a moment is weak or absent: draft that
  moment alone, 8 to 10 seconds, and cut it into the good take. We added a special attack and
  spoken lines this way, for 10 credits a take instead of 30. A new clip tends to drift from
  the look of the film: our first try came out softer and more painted. What fixed it: a sheet
  with four real frames of the good take as the first picture, and in the prompt "these shots
  are cut into the finished film: match those frames".
- **Redo.** At least one 3. Change only what caused it, one or two shots at a time. If you
  rewrite everything you won't know what helped. New price card.

After two redos with the same fault, stop redoing. The shot is asking for something the
model doesn't do: make it simpler, or show it from another side.
