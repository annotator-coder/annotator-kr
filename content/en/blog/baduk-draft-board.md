---
title: "I Gave Go Players Stat Cards | A Draft Board Built from 30,000 Games"
date: '2026-10-15'
category: Essays & Columns
excerpt: "I built stat cards for 58 professional Go players, borrowing from fantasy hockey draft helpers. The simulation predicted about as well as luck."
readingTime: 8
relatedPortfolioSlugs:
  - baduk-draft-board
  - baduk-project
---

The American fantasy hockey community has a thing called a draft helper. It scores every player on ten categories such as goals, assists and shots, weighs the last three seasons and injury risk, and produces a ranking. When someone drafts a player, the rest of the board is recalculated on the spot. Watching it, I had an odd thought. Couldn't this work for Go?

My company runs a professional Go team, so I get to watch this world up close. The Korean Baduk League changed its format, and clubs now have more decisions to make about players on their own. Yet when you look for material to compare players, there are only two things: ranking and titles won. A baseball player comes with dozens of numbers — batting average, on-base percentage, defensive metrics. A Go player is described by one or two.

In my last post I wrote that as AI narrowed the gap among top players, prize money actually grew. The closer players are in strength, the harder it gets to decide whom to pick. So I decided to build something myself.

## Nine axes from 30,000 games

The raw material is public. goratings, which tracks Elo ratings for players worldwide, keeps every game's date, colors, result and opponent rating. Pulling the records of Korea's top 64 players gave me about 30,000 games. I added career records and titles from the Korea Baduk Association's player pages. The 58 players with at least eight games in the last two years became the sample.

I settled on nine axes: current strength, form over the last six months, results against strong opponents, results against foreign players, results with black and with white, growth over the past year, how rarely they suffer upsets, and big-stage experience. The overall average was set at 50, with one standard deviation equal to 15 points — meant to look like character stats in a video game.

![The draft board: a ranking of 58 players on the left, and Shin Jin-seo 9p's player card with a stat radar on the right](/blog/baduk-draft-board.png)

Splitting black and white came from a question I had while watching the league. In team matches, colors are decided by lot. If a player is unusually weak with black, that's a risk left to chance. When I ran the data, a handful of players did show a notable gap between colors. I wondered whether they knew.

"Stability" went in for a similar reason. It is the inverse of how often a player loses to someone rated 150 points or more below them. Beating strong players and not losing to weaker ones are different skills. A league season needs both.

## How do you trust a player with few games?

The problem I wrestled with longest was sample size. Say a player has faced strong opponents three times and won all three. Taken at face value, their strong-opponent score lands near the maximum. You can't believe that.

So I added a correction that pulls a player toward their usual level the fewer games they have. In practice, eight virtual games played at their own rating are added to the real record. A player with 50 games gets nudged a little; a player with five gets pulled more than halfway toward their norm. Statisticians call this shrinkage estimation. It's the same reason nobody takes an early-season .400 hitter seriously.

I drew two radar charts. One shows absolute stats, which mostly track the rating order. The other is a strength profile: in which situations a player does better than their overall level would predict. That's where I found a player ranked in the 20s who spikes against strong opponents, and a player with strong overall numbers who weakens against foreign opponents. For a draft, this second chart is the more useful one.

## I ran the season 4,000 times

Player scores weren't enough. What I really wanted to know was how many wins a given lineup would produce.

In the Baduk League, each team plays five boards and the first to three wins takes the match. Assuming players at the same board order face each other, I calculated each board's win probability from the rating gap and derived a match win rate. The order was shuffled randomly every time. Running the eight-team double round-robin 4,000 times yields expected wins and playoff odds for each team.

On screen, you can change the weights yourself. Strength defaults to 35%, but if you trust form more, turn form up. Add or remove a player from the roster and expected wins change immediately. That was the part of the fantasy hockey helper I envied most.

## It predicted about as well as luck

Once it was built, I checked it against last season's actual results. The gap between predicted and actual wins averaged 1.7 to 1.9 wins. The variation produced by pure luck alone was about 1.9 wins.

At first that felt deflating. It sounded like my carefully built model wasn't much better than a coin toss. Thinking it over, you can read it the other way. If the error falls within the range of luck, the model has captured nearly everything it can. What remains is the condition of the day and mistakes made in byoyomi. The Baduk League is played entirely under a fast time control that adds 15 seconds per minute, which makes those factors even bigger.

So I defined what the board is for. It isn't a tool for predicting standings. It's a tool for comparing two lineups and judging which is better. I wrote exactly that on the methodology page.

There are more limits. Rating data can't distinguish slow games from fast ones. I don't yet know phase-specific skills, such as strength in the opening or the endgame. Those can be extracted by analyzing game records move by move with KataGo, so I left them for the next stage.

## What numbers can do

Using a board like this at work doesn't mean numbers pick players instead of people. The manager's eye, chemistry with players, the mood of the team — none of that is in here. Still, once a number is on the table, the conversation changes. "This player is good" becomes "this player is strong against top opponents but weak with black." Even if the conclusion is the same, you can say why.

The most fun part of building it was flipping through the player cards. Players I had known only by a single ranking number each had a radar of a different shape. Some were spiky, some round. Even on a board where AI had narrowed the gap in strength, each person's shape was still different.

The narrower the gaps become, the finer the eye for differences has to be. That's probably not unique to Go. Where you work, how many numbers are people seen through?
