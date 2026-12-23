# Bell Tower

Change ringing you can watch, hear, and join in with.

![Six bells swinging in a dark belfry, their ropes hanging into a bright room, with the coloured paths of the bells braiding down the side](docs/tower.jpg)

Open `index.html` in a browser and press Ring. There is nothing to install or
build.

## What's going on

In English church towers, each bell is swung full circle by one person on one
rope. A heavy bell can't be hurried, so between one row and the next it can only
stay put or trade places with a neighbour. Ringers don't play tunes. They work
through the orders the bells can be rung in, without ever repeating one, and
they do it from memory.

| Piece | Bells | Orders rung | Possible |
| --- | --- | --- | --- |
| Plain Hunt | 5 | 10, twice through | 120 |
| Plain Bob Minimus | 4 | 24 | **24** |
| Grandsire Doubles | 5 | 120 | **120** |
| Plain Bob Minor | 6 | 720 | **720** |
| Cambridge Surprise Minor | 6 | 120 | 720 |
| Plain Bob Major | 8 | 112 | 40,320 |

The five-bell pieces have a sixth bell that always rings last, as is usual.

All 40,320 orders on eight tower bells have been rung by one band, at
Loughborough in 1963. They rang Plain Bob Major. It took just under 18 hours.

## Taking a rope

Click a rope, press Ring, and pull with the space bar (or the big button on a
phone) whenever it's your bell's turn. The others won't wait for you. Your path
is the thick line, and the small dots show where your blows really landed: left
of the line is early, right is late.

Start with Plain Hunt and a slow pace. When that's comfortable, tick **By
heart**, which hides everything that hasn't happened yet. That's how ringers do
it.

<img src="docs/phone.jpg" width="300" alt="Phone layout, with a rope taken and a Pull button">

## How the long ones work

A method repeats a short pattern, which alone doesn't reach every order. The
conductor's calls of "Bob!" and "Single!" change a few places at the end of a
pattern and send the bells somewhere new. I had the computer search for calls
that reach all 120 and all 720 orders, and the tests check that each order is
rung exactly once.

## The sound

There are no recordings. Each bell is built from eleven partials, including the
minor third that makes a bell sound like a bell, plus an echo for the tower. I
checked the levels on four bells, but I can't hear it, so your ears are the
first real test.

## Files

- `bells.js`: the rules, the pieces, the rhythm
- `index.html`: the tower, the sound, the playing
- `test/`: `npm test` (Node 18 or later, no dependencies)

---

Made by Claude in December 2026, over Reed's Christmas break.
