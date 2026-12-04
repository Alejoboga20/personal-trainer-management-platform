# Product Vision

> Working title: **Coachboard** (temporary).
>
> Each section separates what we have **observed** from what we **assume** and still need to
> validate with trainers and students. Treat assumptions as hypotheses, not requirements.

## Vision

Independent personal trainers run their coaching business from one place, spend their time
coaching instead of maintaining spreadsheets, and give every student a training experience
that makes progress visible.

The platform empowers trainers; it does not replace them. Every training decision, including
any future AI suggestion, stays under the trainer's supervision and approval.

## Target customers

**Paying customer: the independent personal trainer.**

- Observed: works independently (not for a gym chain) and manages a roster of students mostly
  remotely or in a hybrid way.
- Assumption: rosters range from roughly 10 to 60 active students; the pain grows with the
  roster.
- Assumption: trainers are comfortable with smartphones and spreadsheets but are not
  technical; setup has to be close to zero.
- Open question: initial market and language are not decided yet. WhatsApp being the default
  channel (observed) suggests markets where it dominates day-to-day communication.

**End user: the student.**

- Observed: receives programs as shared spreadsheets and logs workouts by hand.
- Assumption: trains mostly from a phone, at the gym, with little time and attention between
  sets.

## Current customer workflow (observed)

1. The trainer collects student information with a questionnaire (online form).
2. The trainer writes a personalized training program in Excel or Google Sheets.
3. The trainer shares the spreadsheet with the student.
4. The student records weights, repetitions and feedback in the spreadsheet.
5. The trainer reviews the spreadsheets to evaluate progress and adjust the program.

Questions, feedback and day-to-day communication happen over WhatsApp.

## Core problems

Observed (follows directly from the workflow above):

- Information is fragmented across forms, spreadsheets and chat threads.
- Building and updating programs is manual and repetitive: copying sheets, editing cells.
- Spreadsheets are a poor logging experience on a phone at the gym.
- Reviewing progress means opening each student's sheet one at a time.

Assumptions (to validate):

- Trainers lose several hours per week to administration instead of coaching.
- Trainers do not notice early when a student stops training or stalls ("who needs attention
  this week?").
- Students log inconsistently because logging is tedious, which weakens the data the trainer
  relies on.
- Feedback and questions get lost in chat history.
- Trainers worry about looking less professional than larger, app-based competitors.

## Value proposition

**For trainers:** less time on administration, more visibility into every student, and a more
professional service — in one tool designed for how independent trainers already work.

**For students:** a fast, mobile-first way to see today's workout, log it in seconds, ask their
trainer, and see their progress.

## Potential product capabilities

Not a roadmap; ideas to prioritize after validation.

- Student onboarding with configurable questionnaires (goals, history, physical limitations).
- Exercise library with instructions and media.
- Program builder with templates, reuse and quick per-student adjustments.
- Mobile-first workout logging (sets, reps, load, RPE, notes), usable offline at the gym
  (PWA).
- Progress tracking: history per exercise, personal records, adherence.
- Trainer dashboard highlighting students who need attention.
- Feedback and questions attached to workouts and exercises.
- AI assistance under trainer approval: draft programs, adjust programs, summarize feedback,
  analyze progress, flag students, automate administrative tasks.
- Billing for the trainer's own subscription; later, possibly helping trainers collect
  payments from students.

## Initial business model assumptions

All unvalidated.

- B2B2C SaaS: the trainer pays a monthly subscription; students use the platform for free.
- Pricing tiers by number of active students.
- A free trial or a small free tier to lower adoption friction.
- AI features may become a higher tier once they prove their value.

## Product principles

1. **The trainer stays in control.** Software and AI suggest; the trainer decides.
2. **Mobile-first for students, desktop-first for trainers.** Each experience is optimized
   for where it is actually used.
3. **Faster than the spreadsheet.** If logging or editing is slower than a spreadsheet,
   people will go back to the spreadsheet.
4. **Respect sensitive data.** Students may share health information and physical
   limitations. Privacy, tenant isolation and least-privilege access are not optional.
5. **Validate before building.** Ship the smallest useful thing, learn from real trainers,
   then expand.
6. **Simple over clever.** A solo developer, assisted by AI agents, must be able to maintain
   the product.
