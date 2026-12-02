# git — quick reference

Filter: `ref-git <word …>` · `[e]` = example · pfx = tmux prefix

## create

in the project folder, top to bottom — NAME is the only thing you replace

| keys    | does                                            |
|---------|-------------------------------------------------|
| init    | git init -b main                                |
| stage   | git add .                                       |
| commit  | git commit -m "init"                            |
| publish | gh repo create NAME --private --source . |
| open    | --public instead of --private                   |

[e] — as typed (paste all four; plain `git push` works from here on):

```sh
git init -b main
git add .
git commit -m "init"
gh repo create NAME --private --source . --push
```

----
doc: docs/documentation/17-git/01-git.md

## commit push

the daily loop, in the repo root — the one you run twenty times a day

| keys     | does                             |
|----------|----------------------------------|
| status   | git status -sb                   |
| stage    | git add .                        |
| one file | git add PATH                     |
| commit   | git commit -m "MESSAGE"          |
| ship     | git push                         |
| catch up | git pull --rebase                |
| log      | git log --oneline -10            |
| diff     | git diff · git diff --staged     |

[e] — as typed, from the repo root:

```sh
git status -sb
git add .
git commit -m "fix the topnav gap"
git push
```

----
doc: docs/documentation/17-git/01-git.md

## branch — merge back

| keys     | does                        |
|----------|-----------------------------|
| create   | git switch -c NAME          |
| publish  | git push -u origin NAME     |
| back     | git switch main             |
| merge    | git merge NAME — from main  |
| ship     | git push                    |
| list     | git branch                  |
| delete   | git branch -d NAME          |

[e] — as typed:

```sh
git switch -c fix-topnav
git push -u origin fix-topnav
```

[e] — done on the branch, fold it into main and ship:

```sh
git switch main
git merge fix-topnav
git push
```

----
doc: docs/documentation/17-git/01-git.md

## delete

made a branch in the wrong repo: back out, kill it locally, kill it remotely (only if it was pushed)

| keys        | does                            |
|-------------|---------------------------------|
| back        | git switch main                 |
| kill local  | git branch -D NAME              |
| kill remote | git push origin --delete NAME   |

[e] — as typed:

```sh
git switch main
git branch -D fix-topnav
git push origin --delete fix-topnav
```

----
doc: docs/documentation/17-git/01-git.md

## stash

park dirty work, switch away, bring it back — nothing is committed

| keys      | does                               |
|-----------|------------------------------------|
| park it   | git stash push -m "NAME"           |
| list      | git stash list                     |
| back      | git stash pop — apply and drop     |
| keep it   | git stash apply — pop, no drop     |
| one file  | git stash push PATH                |
| new files | git stash -u — include untracked   |
| peek      | git stash show -p stash@{0}        |
| bin it    | git stash drop stash@{0}           |

[e] — as typed, from the repo root:

```sh
git stash push -m "wip topnav"
git switch main
git stash list
git stash pop
```

----
doc: docs/documentation/17-git/01-git.md

## undo — reset revert amend

nothing pushed yet → reset · already pushed → revert, never rewrite

| keys        | does                                  |
|-------------|---------------------------------------|
| amend       | git commit --amend -m "MESSAGE"       |
| unstage     | git restore --staged PATH             |
| discard     | git restore PATH — file back to HEAD  |
| undo commit | git reset --soft HEAD~1 — keeps work  |
| nuke commit | git reset --hard HEAD~1 — LOSES work  |
| revert      | git revert HASH — a new undo commit   |
| pushed?     | revert it — the history is out there  |

[e] — as typed, from the repo root:

```sh
git commit --amend -m "fix the topnav gap"
git restore --staged src/app.tsx
git reset --soft HEAD~1
git revert 4eb7cf8
```

----
doc: docs/documentation/17-git/01-git.md

## hard-mirror remote

nuke everything local — tracked AND untracked — so the folder becomes byte-identical to the remote. permanent, no reflog net on step 3

| keys       | does                          |
|------------|-------------------------------|
| fetch      | git fetch origin              |
| reset      | git reset --hard origin/main  |
| clean      | git clean -fd                 |
| dry run    | git clean -nd — preview first |

[e] — as typed, from the repo root:

```sh
git fetch origin
git reset --hard origin/main
git clean -fd
```

----
doc: docs/documentation/17-git/01-git.md

## clone

| keys     | does                                        |
|----------|---------------------------------------------|
| gh       | gh repo clone OWNER/NAME                    |
| ssh      | git clone git@github.com:OWNER/NAME.git     |
| https    | git clone https://github.com/OWNER/NAME.git |
| into dir | add a trailing DIR argument                 |
| shallow  | git clone --depth 1 URL                     |
| a branch | git clone -b some-branch URL                |

[e] — as typed, from `~/dev/projects`:

```sh
gh repo clone OWNER/NAME
cd NAME
git status -sb
```

----
doc: docs/documentation/17-git/01-git.md

## remote origin

the rescues: publish said "not a git repository", or push says "no configured
push destination" — origin is missing, or points at a dead repo

| keys       | does                                  |
|------------|---------------------------------------|
| list       | git remote -v                         |
| add        | git remote add origin URL             |
| remove     | git remote remove origin              |
| retarget   | git remote set-url origin URL         |
| the url    | gh repo view NAME --json url -q .url  |
| first push | git push -u origin main               |

[e] — rescue A: origin is wrong or dead, republish from scratch:

```sh
git remote remove origin
gh repo create NAME --private --source . --push
```

[e] — rescue B: the repo exists on GitHub, wire origin to it:

```sh
git remote add origin "$(gh repo view NAME --json url -q .url).git"
git push -u origin main
```

----
doc: docs/documentation/17-git/01-git.md

## flags

the same letter means different things per command — look up the PAIR, not the letter

| keys                 | does                                         |
|----------------------|----------------------------------------------|
| **## git**           | |
| init -b NAME         | the first branch is NAME, not master         |
| status -sb           | short form, branch line on top               |
| add . · add -A       | stage everything, deletions included         |
| commit -m "…"        | message inline — no editor                   |
| commit --amend       | fold into the LAST commit instead of a new   |
| pull --rebase        | replay yours on top — no merge commit        |
| push -u origin NAME  | first push: remember the upstream            |
| push origin --delete | delete that branch on the remote             |
| log --oneline -10    | one line per commit · the last 10            |
| diff --staged        | what add put in, against HEAD                |
| switch -c NAME       | create NAME and move onto it                 |
| checkout -b NAME     | the old spelling of switch -c                |
| branch -d · -D       | delete if merged · -D deletes regardless     |
| clone -b NAME        | check out NAME instead of the default        |
| clone --depth 1      | latest commit only, no history               |
| remote -v            | show the urls too                            |
| restore --staged     | unstage — the edit stays in the file         |
| reset --soft HEAD~1  | drop the commit, keep the work staged        |
| reset --hard HEAD~1  | drop the commit AND the work                 |
| reset --hard origin/X | drop local commits AND work, match remote X |
| clean -fd            | delete untracked files + dirs — no reflog net |
| clean -nd            | dry run — list what clean -fd would delete   |
| stash -u             | include untracked files                      |
| stash push -m "…"    | label the stash                              |
| stash show -p        | the stash as a full diff                     |
| **## gh**            | |
| --private · --public | visibility of the new repo                   |
| --source .           | this folder is the repo                      |
| --push               | push right after creating                    |
| -R OWNER/NAME        | target a repo you are not inside             |
| pr --fill            | title + body from the commits                |
| pr --draft           | open it as a draft                           |
| pr merge --squash    | land as ONE commit on main                   |
| --delete-branch      | remove the branch once merged                |
| --web                | open it in the browser                       |
| --json url -q .url   | one field out of the json                    |
| run --log-failed     | only the failed step's log                   |

----
doc: docs/documentation/17-git/01-git.md

## lazygit

| keys       | does                             |
|------------|----------------------------------|
| pfx C-g    | the popup (tmux, cwd)            |
| space      | stage / unstage · Enter = hunk   |
| c  A       | commit · amend                   |
| P  p       | push · pull                      |
| s r d e    | (commits) squash · reword · drop · edit |
| q          | quit                             |

----
doc: docs/documentation/17-git/03-lazygit.md

## pr — pull request

| keys      | does                                    |
|-----------|-----------------------------------------|
| open      | gh pr create --fill                     |
| draft     | gh pr create --draft --fill             |
| list      | gh pr list                              |
| read      | gh pr view NUMBER --web                 |
| mine      | gh pr status                            |
| check out | gh pr checkout NUMBER                   |
| merge     | gh pr merge --squash --delete-branch    |
| ci        | gh run watch · gh run view --log-failed |

[e] — as typed, from the repo root, on your branch:

```sh
git push -u origin some-branch
gh pr create --fill
gh pr view --web
gh pr merge --squash --delete-branch
```

----
doc: docs/documentation/17-git/02-gh.md

## gh

the GitHub CLI · every block below is typed from the repo root

[e] — publish this folder as a new private repo, then look at it.
`--source .` needs a commit to exist, so the three git lines come first
(`-m` is commit's flag, never add's) — same four lines as `ref-git create`:

```sh
git init -b main
git add .
git commit -m "init"
gh repo create NAME --private --source . --push
gh browse
```

[e] — rename it, here or from anywhere:

```sh
gh repo rename NEW-NAME
gh repo rename NEW-NAME -R OWNER/OLD-NAME
```

[e] — make it private (or `public`), here or from anywhere:

```sh
gh repo edit --visibility private --accept-visibility-change-consequences
gh repo edit OWNER/NAME --visibility private --accept-visibility-change-consequences
```

[e] — clone someone else's, then read its url back:

```sh
gh repo clone OWNER/NAME
gh repo view OWNER/NAME --json url -q .url
```

[e] — watch CI on the last push, then read the failure:

```sh
gh run watch
gh run view --log-failed
```

[e] — issues, and the raw api when there is no shorthand:

```sh
gh issue create
gh issue list
gh api repos/OWNER/NAME --jq .default_branch
```

----
doc: docs/documentation/17-git/02-gh.md
