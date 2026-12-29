---
order: 4
title: Go Team Draft Board — Player Ratings and Season Simulator
category: Sports · Data
tags:
  - Data Analysis
  - Simulation
  - Sports
  - Go (Baduk)
  - Vercel
  - Claude Code
year: '2026'
tagline: Stat cards for Go players I had only known by a ranking number
description: >-
  A Baduk League draft board that scores 58 professional Go players on nine categories from 30,000
  public game records, and recalculates a team's expected season wins as soon as the roster changes.
  I saw a fantasy hockey draft helper and tried it on Go.
problem: >-
  When the Baduk League moved to individual contracts, clubs had to look at and pick players themselves
  more often. Yet the only material for comparing players was ranking and titles won. With AI having
  narrowed the gap among top players, one or two numbers couldn't explain whom to pick, or why.
approach:
  - Pulled game-level records from goratings (opponent rating, colors, nationality) and career data from the Korea Baduk Association into a dataset of about 30,000 games by Korea's top players
  - Set nine categories (strength, recent form, vs. strong players, vs. foreign players, with black, with white, growth, stability and big-stage experience) to a mean of 50 and a standard deviation of 15
  - Pulled players with few games toward their usual level, so winning three out of three doesn't earn a perfect score
  - Split the radar chart into absolute stats and a strength profile. The second chart is where players buried in the rankings stand out
  - Turned rating gaps into best-of-five match win rates and ran the regular season 4,000 times. Weights and rosters can be changed on screen
  - Checked it against last season's actual results and wrote down on a methodology page how far it can be trusted
outcome:
  - Average prediction error was 1.7 to 1.9 wins, about the same as variation from luck alone (around 1.9 wins). So it's a tool for comparing two lineups, not for predicting standings
  - Meetings got a basis for saying "strong against top players, but weak with black" instead of "this player is good"
  - Phase-specific skills (KataGo game analysis) and slow vs. fast time controls are left for the next stage
href: 'https://gs-baduk-draft.vercel.app'
featured: false
relatedBlogSlugs:
  - baduk-draft-board
---
