# media — quick reference

Filter: `ref-media <word …>` · `[e]` = example · rmpc = music TUI (mpd client)

## rmpc — music transport

| keys    | does                                    |
|---------|-----------------------------------------|
| p · s   | play/pause · stop                       |
| Enter   | play the selected track                 |
| > · <   | next / previous track                   |
| f · b   | seek forward / back                     |
| . · ,   | volume up / down                        |
| z x c v | repeat · random · consume · single      |
| C-u     | update library (C-U full rescan)        |
| q       | quit                                    |

## rmpc — nav

| keys        | does                                        |
|-------------|---------------------------------------------|
| 1–7         | tabs: Queue·Dirs·Artists·Albums·Search |
| Tab · S-Tab | next / previous tab                         |
| ? · :       | help / command mode                         |

----
doc: docs/documentation/06-media-av/08-terminal-music.md

## image — convert · crop · resize

| keys                         | does                             |
|------------------------------|----------------------------------|
| **## convert**               | any format in, sRGB jpg/png out  |
| img-convert.sh               | jpg png tif heic psd pdf → jpg/png |
| img-from-psd.sh              | PSD composite → jpg/png          |
| img-from-video.sh            | one frame out of a video (-t)    |
|                              |                                  |
| **## crop resize**           | fixed frames, cover + center-crop |
| img-canvas.sh                | fit a social preset (-a 4:5)     |
| img-resize-1080.sh           | exactly 1920x1080, cropped       |
| img-crop-2000x2500.sh        | hard 2000x2500 crop, no scaling  |
| img-crop-2000x2500-resize.sh | scale % FIRST, then that crop    |
|                              |                                  |
| **## web**                   | slugged names, jpeg quality 80   |
| img-web.sh                   | one jpeg at a target width       |
| img-web-batch.sh             | every image in cwd → web_optimized/ |
| img-web-aspect.sh            | 1600/1200/800/400, aspect kept   |
| img-web-thumb.sh             | same widths, cropped to 2:1      |

flags: `-a` aspect · `-s` 1\|2 (@1x/@2x) · `-r` resize geometry ·
`-f` jpg\|png · `-t` frame or timestamp · `-o` outdir · `-F` overwrite

[e] from `~/dev/shots`, a folder of sources:

```sh
img-convert.sh -f jpg -r 2000x2000 some-file.tif
img-canvas.sh -a 4:5 -s 2 some-file.jpg
img-canvas.sh -a 9:16 -o ./out some-file.png
img-crop-2000x2500.sh some-file.tif north
img-web.sh some-file.tif 1600
img-web-batch.sh 2560
img-from-video.sh -t 00:00:05 some-file.mp4
img-from-psd.sh -f png -r 2000x some-file.psd
```

----
doc: docs/scripts/03-image.md

## video — convert · h265 · prores · web

| keys                  | does                                |
|-----------------------|-------------------------------------|
| **## batch — the cwd** | cd into the folder, then run it     |
| vid-h265.sh           | 10-bit hardware H.265               |
| vid-h265-8b.sh        | 8-bit hardware H.265                |
| vid-h265-10b.sh       | 10-bit hardware H.265, explicit     |
| vid-h265-small.sh     | ~12 Mbps H.265 .mov — lighter       |
| vid-h265-small-web.sh | ~12 Mbps H.265 .mp4 — web-friendly  |
| vid-h265-pad.sh       | crop + rescale to clean 1080p       |
| vid-h265-dv-pal.sh    | interlaced DV PAL → H.265 SD        |
| vid-h264-web.sh       | universal H.264 .mp4 for the web    |
| vid-prores.sh         | ProRes 422 HQ, for editing          |
| vid-archive.sh        | 10-bit H.265 CRF archive            |
| vid-remux-mp4.sh      | rewrap to .mp4, NO re-encode        |
| vid-reframe.sh        | reframe to the folder's export spec |
|                       |                                     |
| **## one file**       | takes a path, not a folder          |
| vid-convert.sh        | scale + crop to an aspect, no bars  |
| vid-webm2mp4.sh       | WebM capture → H.264/AAC .mp4       |

flags: `-q` crf, lower = bigger · `-s` height · `-a` aspect · `-r` res ·
`-i` input · `-p` outdir · `-o` origin (crop anchor)

[e] from `~/Movies/raw`, a folder of clips:

```sh
vid-h265.sh
vid-h264-web.sh -q 20
vid-archive.sh -s 1080 -q 26
vid-prores.sh
vid-remux-mp4.sh
vid-convert.sh -a 9:16 -r 1080x1920 -o center -i some-file.mov -p ../out
vid-webm2mp4.sh some-file.webm some-file.mp4
```

----
doc: docs/scripts/02-video.md

## audio — mp3 · flac · tag · transcribe

| keys                      | does                             |
|---------------------------|----------------------------------|
| **## transcode**          | recursive, whole folder tree     |
| au-mp3.sh                 | wav/aif → mp3 CBR, source KEPT   |
| au-flac.sh                | wav/aif → flac, source DELETED   |
|                           |                                  |
| **## tag**                | ID3 + cover from a sidecar .md   |
| au-tag.sh                 | tag every mp3/flac in the folder |
|                           |                                  |
| **## transcribe**         | yt-dlp + whisper.cpp → one .md   |
| au-transcribe.sh          | url or file → transcript note    |
| au-transcribe-ss.sh       | same, plus key frames            |
| au-transcribe-playlist.sh | every entry of a playlist url    |

flags: `-b` bitrate · `-m` md sidecar / whisper model · `-c` cover or
browser cookies · `-l` language · `-n` frames or limit · `-o` outdir

[e] from `~/Music/some-album`:

```sh
au-mp3.sh -b 320 .
au-flac.sh .
au-tag.sh -m album.md -c cover.jpg .
au-transcribe.sh -m small -o . https://youtu.be/VIDEOID
au-transcribe-ss.sh -n 8 -d some-file.mp4
au-transcribe-playlist.sh -n 5 -o . https://youtube.com/@NAME
```

----
doc: docs/scripts/01-audio.md

## download — youtube · yt-dlp

| keys        | does                                  |
|-------------|---------------------------------------|
| dl-yt.sh    | best video + audio, merged to .mkv    |
| dl-yt.sh -a | best audio only, native codec         |
| dl-yt.sh -m | force .mp4 — DOWNGRADES audio to AAC  |
| dl-yt.sh -o | write into a directory                |
| dl-yt.sh -c | a browser's cookies (login wall)      |
| dl-yt.sh -f | a raw yt-dlp format string            |

mkv is the default because an mp4 container cannot hold YouTube's Opus audio

[e] from `~/Movies`:

```sh
dl-yt.sh https://youtu.be/VIDEOID
dl-yt.sh -a https://youtu.be/VIDEOID
dl-yt.sh -m -o ~/Movies/clips https://youtu.be/VIDEOID
dl-yt.sh -c chrome https://youtu.be/VIDEOID
```

----
doc: docs/scripts/12-download.md

## torrent

| keys                | does                                |
|---------------------|-------------------------------------|
| tor-jackett         | the indexer daemon — :9117          |
| tor-search          | search, pick an id, send the magnet |
| mux torrent         | the torrent dashboard (tmux layout) |
| transmission-daemon | the headless download daemon        |
| transmission-remote | add · list · stop · start · exit    |
| transmission-show   | what a .torrent holds, no download  |

`-t N` is the torrent id printed by `transmission-remote -l`

[e] from anywhere — daemon first, jackett needs `bwu` for its key:

```sh
transmission-daemon
tor-search dune part two
transmission-remote -a "magnet:?xt=urn:btih:HASH"
transmission-remote -a ./some-file.torrent
transmission-remote -l
watch -n 1 transmission-remote -l
transmission-remote -t 3 --stop
transmission-remote -t 3 --start
transmission-remote -t 3 --remove
transmission-remote --exit
```

----
doc: docs/documentation/06-media-av/05-transmission-cli.md
doc: docs/scripts/07-torrent.md

## scripts

each family has its own section on this card — and every script takes `-h`

| keys | does                                     |
|------|------------------------------------------|
| img- | image family — `ref-media image`         |
| vid- | video family — `ref-media video`         |
| au-  | audio family — `ref-media audio`         |
| dl-  | yt-dlp fetch — `ref-media download`      |
| tor- | torrent — `ref-media torrent`            |

[e] the flags of any one of them:

```sh
img-convert.sh --help
vid-h265.sh -h
au-transcribe.sh -h
dl-yt.sh -h
tor-search --help
```

----
doc: docs/scripts/INDEX.md
