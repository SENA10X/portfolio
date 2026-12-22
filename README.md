# sena10x.github.io

SĒNAの道具を並べるページ。 https://sena10x.github.io/

## 作品の足し方

1. `works.json` に1件足す。新しい日付のものから順に並ぶ。
2. 絵を `art/<name>.svg` に置く。なければ名前が大きく出る。
3. `node build.mjs` で `index.html` を作る。

配布ページへ案内する作品は `"action": "download"` を付ける。
`index.html` は自動で作られるので、直接は直さない。見た目は `template.html` で直す。
