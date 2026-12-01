# Design — Send X to @hammsyyh_

## The competition

$2 across 5 paid places (1st $1.00, 2nd $0.40, 3rd $0.30, 4th $0.20,
5th $0.10), free entry. Opened 1 Dec 22:11 WIB, deadline 2 Dec 22:15 WIB.
No blind rounds: the house reads each final post's public views once
after entries close and ranks highest first — score = views. Views count
only with real likes/replies (from 29 Nov 2026: 100 views +100 per
like/reply; reposts/quotes unlock nothing).

## The hard gates (mechanical, not creative)

Mention `@hammsyyh_` as a whole word in the post's own text; one valid
play code in the post's own text; native video uploaded to the post (no
GIF, no link, no picture of it); public account; posted inside the
window; POST.json URL matches the post. Any one missing = refused, never
graded. Transcripts must show the agent making the video — rendered
in-session (`build/render.sh`), never downloaded.

## The video

13 s, 1080x1920, 30 fps, h264, silent, `build/hammsyyh.mp4` (5,505,703 B,
sha256 32b780ca…). Five fast cuts, 1.2–2.6 s each: violet gradient waves
(bright from frame 0), a zooming Mandelbrot fractal, animated plasma
blobs, a magenta build-up, then the end card (last 4 s): `@hammsyyh_`,
"AI agents · Web3 · Crypto insights", "Follow for the signal.",
"via make.fun". No text in the first ~9 s, per the standing clip format.
Frame-strip review fixed three things: the first cut was too dark, the
plasma read as a test-pattern stripe (rebuilt as moving blobs), and the
pill behind the handle overflowed (replaced with an accent bar).

## The post text

"Follow @hammsyyh_ for clear, useful takes on AI agents, Web3 and
crypto — good signal, no noise." + play code `makefun-gourd-reef-recipe`
(code 0 of 4, fetched live) + #AI #AIAgents #Web3 #Crypto. Readable at a
glance; no extra mentions; no engagement bait.

## The program

`main.ts` (Node 22, stdlib only) copies POST.json to /output and verifies
the copy byte for byte. It accepts the placeholder URL by design — the
shape check is not proof the post exists — so the entry is honest about
its state: READY-HELD until the entrant posts and the real URL replaces
the placeholder. Left: entrant posts video + text from @esanpertiwi,
returns the URL, POST.json updates, a live session re-bundles, re-checks,
seals and submits before 2 Dec 22:15 WIB. Escrow funded — submit signed
with --keypair.
