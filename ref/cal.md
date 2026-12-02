# cal — quick reference

Filter: `ref-cal <word …>` · `[e]` = example · Google Calendar from the terminal = **gcalcli** (aliases in `shell/.zshrc`)

## view

| keys             | does                                |
|------------------|-------------------------------------|
| cday             | day · gcalcli agenda today tomorrow |
| cag              | week list · gcalcli agenda          |
| cw               | week grid · gcalcli calw            |
| gcalcli calw 3   | next 3 weeks as a grid              |
| cm               | month grid · gcalcli calm           |
| cbrief           | today + 30 days of one-offs         |
| cplan            | next 30 days, recurring hidden      |
| cplan --7d-p     | next 7 days                         |
| cplan --30d-n    | last 30 days                        |

no day grid and no timeline — gcalcli grids only weeks and months

## add

| keys             | does                                |
|------------------|-------------------------------------|
| cq "…"           | add in plain words · gcalcli quick  |
| cadd             | guided add · gcalcli add            |
| #e · #cal "…"    | Telegram capture → same as cq       |

[e] — add an event, then see the day:

```sh
cq "Dentist Thu 2pm"
cday
```

## login

| keys                     | does                            |
|--------------------------|---------------------------------|
| gcalcli --refresh agenda | real check — list can be cached |
| gcalcli init             | renew after invalid_grant       |

login is per Mac, not synced: `~/Library/Application Support/gcalcli/oauth`; renewing it needs the client ID + secret

----
doc: docs/documentation/01-shell-terminal/14-gcalcli.md
