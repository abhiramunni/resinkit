# ResinKit — Pour Right, Cure Calm, Demould Clean

A free, single-page resin art companion. Work out exactly how much resin and hardener a mould needs, plan pigment and layers, price each piece, and track the cure on a project shelf.

**Live:** https://abhiramunni.github.io/resinkit/

## Features
- Pour calculator for 6 mould shapes (round/square coaster, tray, heart keychain, bangle, tabletop)
- Resin : hardener split for 2:1, 3:1 and 1:1 ratios, with a visual mixing cup
- Pigment planner with an over-6% soft-cure warning
- Layer planner based on resin type (craft 1 cm, tabletop 2.5 cm, deep pour 5 cm)
- Material cost per pour and per piece from your kit price and size
- Project shelf with cure clocks (gel, demould-ready, fully cured) saved in localStorage
- Colour recipes, 7-item safety checklist, troubleshooting table, 6-question quiz, studio guides
- Cinematic intro (tap to skip, quick on return), 3-step onboarding coach
- Warm editorial design (ivory, espresso, amber, terracotta), Fraunces + Inter, Ken Burns photography

## Tech
One `index.html` plus two WebP photos. No backend, no signup, no tracking. Data lives only in your browser's localStorage (`resinkit_v1`).

## Safety note
Always follow the ratio, depth and safety instructions on your own resin label — they override any estimate here. Wear nitrile gloves and ventilate.

## QA
`node qa-test.js` — 59 headless jsdom assertions, hand-verified maths (default pour 276 ml = 184 ml resin + 92 ml hardener).
