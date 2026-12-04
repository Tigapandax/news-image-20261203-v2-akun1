# Sum up 3 December's world news in one image

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/Tigapandax/news-image-20261203-v2-akun1/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/Tigapandax/news-image-20261203-v2-akun1/reward.svg)](https://make.fun/bounty/news-image-20261203)

Entry for the [make.fun bounty "Sum up 3 December's world news in one image"](https://make.fun/bounty/news-image-20261203) (competition `news-image-20261203`).

## The image

One broadsheet front page — **THE WORLD IN ONE DAY, Thursday 3 December 2026** — carrying 31 sourced stories:

- **Three leads:** a Russian missile hits Kyiv's Obolon shopping mall on the third straight day of daylight strikes (4 killed); November becomes the first month more than 2°C above pre-industrial levels as El Niño builds to its strongest since 1950; Kim Jong Un ends his three-day Beijing state visit as Xi Jinping pledges closer ties.
- **Ten more illustrated panels:** the Mauritania boat disaster (224 feared dead), Nvidia's Jensen Huang telling the Senate some chips were smuggled to China, Iran's claimed tanker mine strikes in Hormuz, Nepal declaring 3,915 flood missing dead, Gaza's tent camps flooding in a winter storm, India's parliament voting to grow from 550 to 850 seats, NASA's Europa Clipper Earth flyby, the UN's Sudan hunger warning, the Pope condemning attacks on West Bank churches, and a magnitude 5.3 quake off Queensland.
- **Around them:** a "Thursday in numbers" strip, a world map with 13 numbered pins, 18 one-line briefs, and a footer that date-checks the day's edges and defines the CONFIRMED / OFFICIAL / REPORTED / CLAIM labels used on every panel.

The four largest scenes are AI-generated flat-vector editorial illustrations made for this page; the nine smaller scenes and the map are drawn in code, and all type is set programmatically. The composed page is stored as `entry.png` (1024×1024, about 390 KB).

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` to `(MAKEFUN_OUTPUT_DIR ?? '/output') + '/entry.png'` and mirrors the gate's size checks on stderr. No network; repeated runs write byte-identical output.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
