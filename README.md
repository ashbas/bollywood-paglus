# Bollywood Paglus

Bollywood party games. First up: themed trivia, solo or multiplayer.

**Multiplayer:** one screen hosts and shows a room code; players join on their phones. The first buzz to reach the host answers (10 seconds, +10 points). A wrong answer locks that player out for the question. Connections are peer-to-peer through PeerJS's free public server, so some strict networks may not connect.

**Who Am I?:** guess the movie from up to five clues, solo. A guess on the first clue earns 5 points, on the last 1. A wrong guess reveals the next clue. Movies and clues live in `data/mysteries.json`.

**Kahani Mein Twist:** read a silly version of a movie plot and pick the movie from four choices, 10 per game. Plots live in `data/plots.json`.

    npm install
    npm run dev   # http://localhost:3000

## Content

All game content is in `data/*.json`, one entry per line. Edit a file, push, and the site redeploys with it. In `trivia.json` the first option is always the correct one; the API shuffles them. Clues in `mysteries.json` run from hardest to easiest. `extra-titles.json` holds titles that only pad out the guess list.

## API

| Endpoint | Returns |
| --- | --- |
| `GET /api/trivia` | Theme names |
| `GET /api/trivia/round?theme=Classics` | Shuffled questions for a theme |
| `GET /api/who-am-i` | 5 random movies with clues, plus titles for the guess list |
| `GET /api/kahani-mein-twist` | 10 random plots with 4 choices each |

Responses include the answers, so a determined player could look them up. `lib/store.ts` is the only file that reads the data, so that is where to plug in a database later.

## Hosting

Needs a host that runs Node, such as Vercel. GitHub Pages only serves static files, so it can't run the API.
