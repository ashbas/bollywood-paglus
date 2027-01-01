# Bollywood Paglus

Bollywood party games. First up: themed trivia, solo or multiplayer.

**Multiplayer:** one screen hosts and shows a room code; players join on their phones. The first buzz to reach the host answers (10 seconds, +10 points). A wrong answer locks that player out for the question. Connections are peer-to-peer through PeerJS's free public server, so some strict networks may not connect.

**Who Am I?:** guess the movie from up to five clues, solo. A guess on the first clue earns 5 points, on the last 1. A wrong guess reveals the next clue. Movies and clues live in `lib/mysteries.ts`.

**Kahani Mein Twist:** read a silly version of a movie plot and pick the movie from four choices, 10 per game. Plots live in `lib/plots.ts`.

    npm install
    npm run dev   # http://localhost:3000

Trivia questions live in `lib/questions.ts`. The first option is always the correct one; the app shuffles them.
