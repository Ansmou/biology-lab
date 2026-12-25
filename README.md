# Biology

Biology is a set of story lessons for children aged 8 to 12. At Dr Idris's Glasshouse in Chinar Hill Garden, children solve cases about living things, cells, plants, animal groups, life cycles, flowers, seeds, genes, how the body works, food chains, slow change over time and looking after nature. It is a first look that builds ideas children meet later at IGCSE and O Level.

Part of Learn with Famza: https://ansmou.github.io/learnwithfamza/

## Good to know

- It is a set of plain web pages. There is no server, no account and no tracking.
- Progress is saved only in the browser on the device (localStorage).
- It gives a first grounding in the ideas. It does not cover a full syllabus.
- Home activities use plants, water, food and safe kitchen things, and are meant to be done with a grown-up.
- Some numbers in the toys are pretend, and the screen says so.
- Chapters about food, germs and medicines give general knowledge, not medical advice.
- Human reproduction and puberty are not in the app: they are left for families.
- Evolution is told with plants and animals. Human origins are left for families.

## Run it on your own computer

From the folder above this one:

    python -m http.server 8000

Then open http://localhost:8000/biology-lab/ in a browser.

## Build and check

The tools live in the Story Lab `tools` folder.

    node sync-engine.js --check <path to this folder>
    python build.py <path to this folder>

`build.py` stamps a new version, writes `index.html`, `manifest.webmanifest` and `sw.js`, then runs the checker.
Edit `lab.json` for the title and description. Do not edit the generated files by hand.

## Copyright

See [NOTICE.md](NOTICE.md).
