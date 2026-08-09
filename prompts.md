# ABTalks 60-Day Challenge --- AI Design & Build Prompts

This document records the prompt workflow used to guide the design and
implementation of the ABTalks 60-Day Coding Challenge redesign.

The goal was to use AI as a design and development partner while keeping
the final product focused on the actual student experience.

------------------------------------------------------------------------

## 1. Master Product Prompt

``` text
You are a senior product designer and frontend engineer.

Design and build a mobile-first website for ABTalks, a platform that runs a 60-day coding challenge for Indian college students.

Context:
- Students choose a coding track.
- They build something every day for 60 days.
- They maintain a public learning streak.
- Each day requires proof of work:
  1. A GitHub commit
  2. A LinkedIn post
- The purpose is to build consistency and make students more visible to recruiters.
- Most students use the product on their phones, often late at night after college.
- The existing product works but has never been intentionally designed.

Build these three routes:
/
 /dashboard
 /day/12

Landing Page:
- Explain ABTalks clearly to someone who has never heard of it.
- Establish trust.
- Explain the 60-day challenge.
- Motivate the student to start.
- Make the value of consistency and public proof obvious.
- Keep the experience mobile-first.

Student Dashboard:
- Current streak
- Today's task
- Challenge progress
- Overall completion
- Student standing / achievements
- Clear next action
- Realistic mocked data

Challenge Day:
- Show the day's task
- Explain what needs to be built
- Provide a clear checklist
- Allow GitHub repository/commit proof
- Allow LinkedIn post proof
- Show submission status
- Make completion feel rewarding

Real-world states to support:
- First day with no streak
- Missed day
- Empty profile
- Incomplete submission
- Completed day

Add at least one thoughtful product idea that improves the student's experience.

Do not build:
- Authentication
- Real accounts
- Production database
- Recruiter dashboard
- Admin panel
- Backend-heavy infrastructure

Use mocked JSON data.

Technical requirements:
- Mobile-first at 390px width
- Desktop should remain usable
- Responsive layout
- Accessible semantic HTML
- Clear visual hierarchy
- Fast and lightweight
- Component-based architecture
- Reusable UI components
- Clean routing
- No broken links or dead-end screens

The final experience should feel like a real product, not a generic dashboard template.
```

------------------------------------------------------------------------

## 2. Design Direction Prompt

``` text
Create a strong visual design direction for the ABTalks 60-Day Coding Challenge.

Target user:
Indian college students who are building coding skills after college and want consistency, proof of work, and visibility.

Design principles:
- Mobile-first
- Motivating without feeling childish
- Technical but approachable
- High information clarity
- Strong progress visualization
- Clear calls to action
- Minimal cognitive load at night
- Make daily progress feel meaningful

Avoid:
- Generic SaaS dashboards
- Excessive gradients
- Overloaded cards
- Tiny typography
- Unnecessary animations
- Desktop-first layouts squeezed onto mobile

Create a visual system covering:
- Typography hierarchy
- Color roles
- Spacing
- Cards
- Buttons
- Progress indicators
- Streak states
- Success states
- Empty states
- Error states
- Navigation
- Mobile interaction patterns
```

------------------------------------------------------------------------

## 3. Landing Page Prompt

``` text
Design the ABTalks landing page at / for a student who has never heard of ABTalks.

The first screen must answer:
1. What is ABTalks?
2. What is the 60-day challenge?
3. What do I have to do every day?
4. Why should I care?
5. How do I start?

Structure the page around a clear narrative:

Hero:
- Strong headline
- Short explanation
- Primary CTA
- 60-day challenge visual/progress cue

How it works:
- Choose a track
- Build every day
- Submit GitHub proof
- Share LinkedIn proof
- Build a public streak

Why it matters:
- Consistency
- Portfolio
- Public proof
- Recruiter visibility

Trust:
- Student-focused messaging
- Realistic statistics or product claims only when clearly presented as mock/product data

End with a strong CTA.

Optimize everything for a 390px mobile viewport.
```

------------------------------------------------------------------------

## 4. Dashboard Prompt

``` text
Design the ABTalks student dashboard at /dashboard.

The dashboard should answer one question immediately:

"What do I need to do today?"

Prioritize:
1. Today's challenge
2. Current streak
3. Challenge progress
4. Completion percentage
5. Achievements / standing

Use realistic mocked student data.

Include:
- Greeting
- Current day
- Streak
- Today's task card
- Progress toward day 60
- Completion percentage
- Achievement or standing section
- Recent activity
- Clear CTA to today's challenge

Design for late-night mobile usage:
- Strong contrast
- Comfortable spacing
- Minimal scrolling before the main action
- Clear touch targets

Also support:
- First-day state
- Missed-day state
- Empty-profile state

Avoid making the dashboard look like an analytics admin panel.
```

------------------------------------------------------------------------

## 5. Challenge Day Prompt

``` text
Design the complete challenge-day experience at /day/12.

The student should be able to understand and complete the entire day without confusion.

Include:

Header:
- Day 12 of 60
- Current streak
- Progress

Task:
- Task title
- Short context
- What needs to be built
- Expected outcome
- Difficulty / estimated effort

Checklist:
- Understand the task
- Build the solution
- Push the code
- Publish the LinkedIn post

Proof submission:
GitHub:
- Repository URL
- Commit URL
- Validation/status state

LinkedIn:
- Post URL
- Validation/status state

Submission:
- Clear completion state
- Missing-proof state
- Disabled/incomplete CTA state
- Completed state

Add a thoughtful motivation feature that reinforces consistency without using manipulative gamification.

The page must work naturally at 390px width.
```

------------------------------------------------------------------------

## 6. Edge Case Prompt

``` text
Audit the ABTalks interface for real-world student states.

Design and implement these states:

1. First day
- Streak = 0
- No previous activity
- Explain how the first submission starts the streak

2. Missed day
- Show that the student missed a day
- Do not shame the user
- Explain how they can continue
- Make the next action obvious

3. Empty profile
- No display name
- No avatar
- No achievements
- Provide a lightweight way to continue without blocking the experience

4. Partial submission
- GitHub proof submitted
- LinkedIn proof missing
- Clearly show what remains

5. Completed day
- Both proofs submitted
- Strong completion feedback
- Show updated progress

Make each state useful rather than decorative.
```

------------------------------------------------------------------------

## 7. Thoughtful Product Idea Prompt

``` text
Invent one product feature that genuinely improves completion of the 60-day challenge.

The feature should:
- Reduce friction
- Help students recover after missing a day
- Encourage consistency
- Make proof-of-work easier
- Avoid unhealthy or manipulative gamification

Explain:
- The problem
- The proposed feature
- How it works
- Why it improves the student experience
- Where it appears in the UI
```

### Selected product direction

A useful direction is a **Recovery Path** for missed days.

Instead of treating a missed day as failure, the interface helps the
student understand:

-   What was missed
-   What can be completed now
-   How their streak/progress is affected
-   What their next achievable action is

The goal is to preserve momentum and reduce the common "I missed one
day, so I might as well quit" effect.

------------------------------------------------------------------------

## 8. Mobile-First Prompt

``` text
Review the entire ABTalks experience specifically at 390px width.

Assume the user is:
- On a phone
- Using one hand
- Potentially using the product late at night
- Looking for a quick next action

Audit:
- Typography
- Horizontal overflow
- Button sizes
- Card widths
- Navigation
- Spacing
- Sticky/fixed elements
- Form inputs
- Progress bars
- Long task descriptions
- Submission controls

Nothing important should require horizontal scrolling.

The primary CTA should be easy to find and tap.

Do not simply shrink the desktop design.
Redesign the information hierarchy for mobile.
```

------------------------------------------------------------------------

## 9. Interaction & Animation Prompt

``` text
Add subtle, purposeful motion to the ABTalks interface.

Use animation to communicate:
- Progress
- Completion
- State changes
- Navigation
- Successful submission

Examples:
- Progress bar animation
- Streak celebration
- Completion feedback
- Button loading state
- Smooth card transitions

Rules:
- Keep animations short
- Respect reduced-motion preferences
- Never delay a user's action
- Do not over-animate the interface
- Animation must communicate meaning, not decoration
```

------------------------------------------------------------------------

## 10. Accessibility Prompt

``` text
Audit the ABTalks website for accessibility.

Check:
- Semantic HTML
- Heading hierarchy
- Keyboard navigation
- Focus states
- Button labels
- Form labels
- Color contrast
- Error messaging
- Touch target sizes
- Screen-reader-friendly status messages
- Reduced-motion support

Fix issues without changing the product's core visual identity.
```

------------------------------------------------------------------------

## 11. Responsive QA Prompt

``` text
Test the ABTalks routes at these conceptual breakpoints:

- 320px
- 360px
- 390px
- 430px
- 768px
- 1024px
- 1440px

Prioritize 390px because that is the primary evaluation viewport.

Look specifically for:
- Overflow
- Clipped text
- Broken grids
- Overlapping elements
- Unusable buttons
- Excessive vertical scrolling
- Poor desktop scaling
- Navigation problems

Keep the design mobile-first rather than creating a desktop layout and shrinking it.
```

------------------------------------------------------------------------

## 12. Final Visual Polish Prompt

``` text
Perform a final product-design pass on the ABTalks redesign.

Do not add random features.

Improve only things that increase:
- Clarity
- Trust
- Motivation
- Usability
- Visual hierarchy
- Consistency

Review:
- Typography
- Spacing
- Alignment
- Component consistency
- Button hierarchy
- Card hierarchy
- Progress visualization
- Empty states
- Success states
- Error states
- Navigation
- Mobile usability

The final result should feel like a cohesive product designed intentionally for college students, not a collection of AI-generated screens.
```

------------------------------------------------------------------------

## 13. Route & Submission QA Prompt

``` text
Before final submission, verify the ABTalks project.

Required routes, exactly:

/
/dashboard
/day/12

Check that:
- All three routes load directly
- No route requires navigating from another page first
- Refreshing a route does not break the app
- No console-breaking errors occur
- All assets load
- Mock data loads
- The 390px viewport has no horizontal overflow
- CTAs and navigation work
- Submission states are understandable
- The application can be deployed successfully

Do not change the required route names.
```

------------------------------------------------------------------------

## 14. Final Route Map

The required route map for submission is:

``` text
/
/dashboard
/day/12
```

------------------------------------------------------------------------

## 15. Final Product Goal

The redesign should communicate one simple idea:

> **60 days of small, public proof can turn coding practice into visible
> progress.**

The interface should make the next action obvious, make progress
visible, and make recovering from setbacks feel possible.

The student should leave each screen knowing:

**What am I doing?\
Why does it matter?\
What do I do next?**
