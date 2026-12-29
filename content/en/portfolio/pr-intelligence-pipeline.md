---
order: 5
title: PR Team Intelligence Pipeline — Automated Collection, Archive and Weekly Reporting
category: AI · Team Operations
tags:
  - Automation
  - OCR
  - RAG
  - NotebookLM
  - launchd
  - Claude Code
  - Human-in-the-loop
year: '2026'
tagline: News clippings that used to be buried a day after we made them, now something we can pull out again
description: >-
  Automation that links the news clippings our PR team makes every day, the industry reading it does every
  week and the weekly media trend report it files. Machines collect and organize; people choose and judge.
problem: >-
  The team picks the day's key news twice a day and binds it into a clipping. Half a year adds up to
  thousands of articles, but as bundles of PDFs there was no way to find anything again. Asking "when did
  this issue first come up?" meant relying on someone's memory. Everyone read industry news from different
  places, and writing the weekly media trend report meant combing several sites by hand every week.
approach:
  - Clipping PDFs only arrive as email attachments. A script pulls them out of the local mail store every Friday evening into one folder and keeps just one copy when a date has revised or re-sent versions
  - OCR'd the full text of 3,016 articles from six months and regrouped them into 27 files (monthly indexes, full text, statistics) on NotebookLM. Teammates ask questions conversationally and get answers with sources
  - About 20 RSS feeds across six fields such as energy, PR, marketing and AI are collected weekly, and Claude picks 15 reads and five content ideas. Code, not the model, attaches the links, so made-up sources can't slip in
  - For the trend report, articles from four media-criticism outlets over the last 30 days are grouped by issue, fact-checked on the web and turned into a draft with three to five candidates. Everything up to a Monday-morning email draft is automatic; choosing the final two items and sending it is the team lead's job
  - The same report was being produced three times through different routes. That was cleaned up into one local scheduler
outcome:
  - Six months of clippings can now be searched. Questions like when an issue started and peaked, or what share a topic takes, come back with evidence
  - Collecting material and drafting the weekly trend report run on their own, so people spend their time choosing and polishing
  - The usage guide shared with the team says any number in an answer gets checked against the source data
featured: false
relatedBlogSlugs:
  - news-scrap-reread
---
