---
order: 19
title: SNS Content Proposal Automation System (Instagram · LinkedIn)
category: Content Automation · AI
tags:
  - Automation
  - Content Planning
  - Human-in-the-loop
  - Multi-channel
  - Brand Voice
year: '2026'
tagline: A system that turns out Instagram and LinkedIn content proposals every week, from research to mockups
description: >-
  A system that researches refining and future-energy topics and regularly proposes card-news content for
  Instagram and LinkedIn. The skeleton is shared; only the voice, language and illustration style change
  by channel.
problem: >-
  Finding SNS topics and roughing out card-news mockups every week depended on how much one person could
  dig up and how much time they had. The two channels could not be more different. Instagram is casual and
  friendly in a cream palette, and lives on news from the past week. LinkedIn is in English, more serious,
  uses sky-blue isometric art and is relaxed about timing. Planning each from scratch every time was slow,
  and quality was uneven.
approach:
  - Built a seven-step skeleton (collect, reference, select, full draft, images, assemble, email draft) shared by both channels, with separate /insta-제안 and /linkedin-제안 skills on top
  - Gave each channel its own research rules. Instagram uses only news from the last seven days; LinkedIn mixes lasting ideas with recent issues
  - Reverse-engineered colors, type and card layouts from existing official content (two Instagram carousels, eight LinkedIn brand assets) and locked them into templates. Cards are built in HTML/CSS, so copy edits show up immediately
  - Used image generation only for photo and illustration slots, hand-drawn style for Instagram and 3D isometric for LinkedIn, so the tone holds
  - Nothing moves forward without the team lead's sign-off twice, once after topics are picked and once after the full draft is set
  - An email with a summary and links is generated automatically, and we review it together in the meeting
outcome:
  - Each channel gets three to five topic candidates and full card-news mockups every week (six to eight cards for Instagram, five to six for LinkedIn), all the way to an email draft
  - Reusing the Instagram skeleton made the LinkedIn version much faster to build
  - Rules like no greenwashing, citing sources and disclosing AI drafts are built into the system, which sets a floor on quality
featured: false
relatedBlogSlugs: []
---
