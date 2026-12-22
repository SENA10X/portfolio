# portfolio

Small tools by SĒNA, each made to remove one annoyance.

<https://sena10x.github.io/portfolio/>

English by default, with a button for Japanese.

## Add a work

1. Add an entry to `works.json`. Works are sorted by date, newest first.
2. Put a drawing at `art/<name>.svg`. Without one, the name is shown large instead.
3. Run `node build.mjs` to build `index.html`.

Set `"action": "download"` on a work whose link leads to a download page.
`index.html` is generated, so edit `template.html` to change the look.
