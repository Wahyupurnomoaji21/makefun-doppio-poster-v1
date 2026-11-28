# Doppio poster — build notes

Entry for make.fun's "Make a Doppio poster, post it on X, win $2" bounty.
The post itself is the entry: places go by the post's likes + reposts + quotes.

## What was made, in this session

- `poster.png` — 1024×1024 photorealistic poster, generated in-session:
  a steaming doppio espresso with golden crema on a dark café table,
  notebook and laptop blurred behind. The official Doppio logo is rendered
  pixel-faithful from the RULES.txt SVG (light variant for the dark photo),
  plus the hook "Never take notes again." and only the brief's facts.
- `main.ts` — copies `POST.json` to the output directory; that is all
  the program does. The gate reads the post itself from X.
- `POST.json` — holds the X post's address once the poster is posted.

## Posting

Post `poster.png` on X from a public account with this exact caption
(own words may go before it), plus one play code:

AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio
makefun-puppet-mascot-sketch

Then put the post's address in `POST.json` and submit.
