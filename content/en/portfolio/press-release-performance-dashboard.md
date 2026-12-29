---
order: 18
title: Press Release Performance Dashboard
category: PR Performance · Data
tags:
  - Dashboard
  - PR Performance
  - Media Analysis
  - Node.js
  - Vercel
year: '2026'
tagline: A report card for press releases that counts where coverage landed, not just how much
description: >-
  A static dashboard that tracks the coverage each press release earns and reviews it release by release.
  A 'PR impact score' multiplies outlet scores by placement weights, so it measures where a story ran
  instead of how many times.
problem: >-
  First-half coverage was tallied by hand and piled up as separate files. We knew which releases did well
  only by feel, and there was no way to compare by period or campaign, or to manage it as a KPI. Total
  counts showed volume and nothing else. Whether a story ran in a major outlet, whether the business got
  a mention, how much space it got, what the tone was and whether our message survived into the article:
  none of that showed up in the numbers.
approach:
  - Had AI read the PDF tallies and clippings we already received, pulling out tone, bylines and whether the key message made it in, and loaded everything into a single releases.json
  - Scored 98 outlets and weighted online, broadcast and print placement to build the impact score formula
  - Put node tests on the scoring function (calc.js) so adding a new release can't quietly shift old numbers
  - Built and shipped blocks for KPI summary, time series, rankings, efficiency by category, tone and message, and bylines, plus a one-page debrief card per release (card.html). Results are pulled together the day after each release
  - Left out anything the data couldn't support, such as tone analysis of every online article. The dashboard shows only numbers we can stand behind
outcome:
  - Scattered release results became one dataset that can be compared by period and category
  - The dashboard's yardstick moved from article counts to an impact score that reflects outlets and placement
  - A new release goes into the dashboard with the monitoring PDF we always got plus one AI pass
featured: false
relatedBlogSlugs: []
---
