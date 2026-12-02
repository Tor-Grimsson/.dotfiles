---
name: machine-username-mapping
description: kolkrabbi = Apple-Silicon MBP, biskup = Intel iMac — easy to get backwards
metadata:
  type: reference
---

`/Users/kolkrabbi` is the **Apple-Silicon MacBook Pro** (`/opt/homebrew`, `uname -m` = arm64). `/Users/biskup` is the **Intel iMac** (`/usr/local`, x86_64). `~/.dotfiles` is shared by both and kept in sync.
**Why:** the two were swapped once and machine-swapped instructions followed.
**How to apply:** detect with `uname -m`, never ask.
