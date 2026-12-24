# The video prompt

One prompt makes the whole scene, cuts included. The storyboard gives the content, this
gives the form. Keep it under 5,000 characters and spend most of them on the shots.

## Template

```
LOOK
Hand-drawn 2D cel animation from the first frame to the last. [Line: clean on still poses,
rough on fast moves.] Flat fills, one hard shadow, large solid blacks. Not 3D, no gradients, no
texture, no lens blur.

MOTION
SMEAR: [limbs stretch into long brush shapes]. HIT STOP: [contact freezes for three drawings,
then everything flies]. IMPACT FRAME: [two rough drawings, black on white]. Wind-up before each
blow; dust, cloth and hair keep moving after it.

[N]-second original hand-drawn anime, [vertical 9:16], [NUMBER] shots.
[ONE SENTENCE: who wants what, what stands in the way, how it ends.]

PICTURES
[IMAGE 1] is [NAME]: [3 marks that must never change].
[IMAGE 2] is [NAME]: [3 marks].
[IMAGE 3] is the only place: [place, landmark, time of day].
They show the design. Don't put the pictures themselves on screen.
Only these [NUMBER] characters exist. Damage stays once it is made.

COLOURS
[2-3]. [BRIGHT COLOUR] only on [NAME].
[Light: one source, until which shot.]

CAMERA SIDE
The camera stays on the same side in every shot: [LANDMARK] is always on the [LEFT/RIGHT].

SHOTS
1 (0-1.5s) [framing, camera movement]: [one action, one detail].
2 (1.5-3.2s) ...

SOUND
[One sound for each character.] [Ambience.] Complete silence from [X] to [Y].
[No music. / No one speaks. / Who says what.]

LEAVE OUT
Writing, subtitles, logos, extra characters, extra limbs[, music].
```

**The look comes first.** Our first prompt spent one line on it, and the draft looked like 3D. The
second opened with LOOK, then explained each trick once in MOTION, so a shot only has to say
"HIT STOP" or "SMEAR". Keep the MOTION words your scene uses and delete the rest. If you attach
key frames, say it under PICTURES: "[IMAGE 5] shows only how fast shots are drawn".

How to name the pictures depends on where the prompt goes:
- on the Higgsfield website: `@image1`, `@image2`, in upload order;
- through the connector with `kling_4_5_preview`: `<<<image_1>>>`, `<<<image_2>>>`.

Name every picture you attach, and never one you didn't.

## Writing the shots

- Times run from 0 to the end with no hole and no overlap. Decimals are fine.
- Start with the framing, then the camera, then the action: *Close, moving in: she winds
  the chain once more around her fist. Her hand shakes.*
- If someone speaks, put how before what: *out of breath, laughing inside the words: "You're
  back!"* Plain words work, no acting terms needed. We tried it in
  Italian: the words were clear and the lips moved with them.
- Use verbs you can film. Not "a desperate struggle" but "she grabs the hand that holds the
  key".
- Give a speed to what must be fast: "in half a second".
- One event for each shot. In a fight, 1 to 2 seconds each; then one long hold, so it lands.
- One camera movement for each shot, with a place where it stops.
- For the key moment add seconds inside the shot: `19-21s they collide in mid-air; two black
  and white drawings; a ring of dust puts out the lamps`.
- Say the mark again when a character comes back after a few shots: "limping", "ink on the
  shoulder".
- Small numbers. "Three quills shatter, the fourth goes in" is about the limit.

## Blood and violence

Higgsfield's own guide says red blood makes the job stop. We wrote ours as black ink in
flat splashes from the start. Keep wounds out of close-ups, no severed parts, and never use
other words to slip something past a refusal: change the scene.

## Before you pay

`node scripts/check.mjs prompt.txt --seconds 30 --images 4` checks length, times,
pictures, brackets left empty and a few phrases that cause trouble. By eye, check:
1. Can someone who never saw the storyboard tell the story back?
2. Is every character in the shots also in PICTURES?
3. Is there one thing in the scene you'd tell a friend about?
