# Putting "Can You Stop Them?" on Reddit (Windows)

You only do this once. It takes about 15 minutes.

## 1. Install Node.js
Download the **LTS** version from https://nodejs.org and install it, keeping the default options. This project needs Node 24 or newer (v24.x LTS).
Then open a **new** PowerShell window and check:
```
node -v
```

## 2. Open the project folder
```
cd "$HOME\Downloads\MIST Defense Devpost\can-you-stop-them-devvit"
npm install
```

## 3. Log in to Reddit
```
npx devvit login
```
A browser window opens. Log in with your Reddit account and click **Allow**. (Do this yourself; never paste your password anywhere else.)

## 4. Make a test subreddit
On reddit.com, create a new community, for example `r/CanYouStopThemGame`. It must be **public**, and the hackathon wants it to have fewer than 200 members.

## 5. Upload and playtest
```
npx devvit upload
npx devvit playtest r/CanYouStopThemGame
```
- `upload` registers the app. If the name `can-you-stop-them` is taken, it will ask you for another name; pick something like `can-you-stop-them-siege`.
- `playtest` installs it on your subreddit. Installing creates **today's Daily Siege post** automatically. Open your subreddit and play it.
- Keep the playtest window running while you test. Press `Ctrl+C` to stop.

If you want another post: on your subreddit, open the **⋯ mod menu → "Can You Stop Them? · New daily siege post"**.

## 6. What to check
- The post shows the menu, today's twist and "Who would you deploy first?" poll.
- "Play 60-second Daily Drill" opens the game full screen.
- After a run you see your rank and the top 5, and **Post result as a comment** adds a comment to the thread.
- Ask a friend to play so the leaderboard shows two names.

## 7. For the Devpost form
- **App listing link:** https://developers.reddit.com/apps/can-you-stop-them (or the name you picked).
- **Demo post link:** the Daily Siege post on your test subreddit.
- **Test subreddit:** r/CanYouStopThemGame
- **Video:** your YouTube link for CanYouStopThem_demo.mp4.

## 8. When you are happy
```
npx devvit publish
```
This sends the app for Reddit's review, which you need before other subreddits can install it. (Check the hackathon rules for whether they want it published or just uploaded.)

## Changing the game later
Edit the files in `public\`, then run `npx devvit upload` again.
