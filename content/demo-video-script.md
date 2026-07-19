# AI CodeSensei demo video

## Suggested title

AI CodeSensei: Understand Any Codebase—Then Prove It

## YouTube description

AI CodeSensei is an AI-powered tutor inside VS Code that helps developers understand unfamiliar repositories. Code Tutor creates a grounded codebase walkthrough; Knowledge Check opens the real source and tests your mental model through a voice-driven conversation.

This demo shows the complete learning loop: explore, get guidance, explain the code, discover gaps, and contribute with confidence.

## Thumbnail text

YOU INHERITED THE CODE.
NOT THE CONTEXT.

## Audience

Hackathon judges, engineering leaders, developers joining new projects, open-source contributors, students, and developers exploring legacy systems.

## Target duration

2 minutes 30 seconds

## Storyboard and narration

### 0:00–0:12 — The problem

**Screen:** Open a large unfamiliar repository in VS Code. Expand several folders quickly, then pause on the file tree.

**Narration:** “You inherited the code—but not the context. The architecture is spread across hundreds of files, the important decisions are undocumented, and you still need to make a safe change.”

### 0:12–0:25 — Introduce AI CodeSensei

**Screen:** Open the AI CodeSensei panel. Briefly show the two modes.

**Narration:** “AI CodeSensei is an AI-powered tutor inside VS Code. It gives developers two ways to learn: Code Tutor when they need guidance, and Knowledge Check when they are ready to test their understanding.”

### 0:25–0:40 — Select an agent

**Screen:** Refresh ACP agents, select an available agent, and show configuration briefly.

**Narration:** “Choose an Agent Client Protocol-compatible agent. CodeSensei uses it to inspect eligible source files and build repository-grounded context.”

### 0:40–1:05 — Code Tutor

**Screen:** Choose Guided Walkthrough and generate the guide. Open `CODESENSEI.md`. Scroll through purpose, architecture, important files, control flow, unknowns, and the safe first contribution.

**Narration:** “Code Tutor turns the repository into the guide you wish existed on day one. It maps entry points, architecture, responsibilities, control flow, setup, and conventions. It keeps unknowns visible instead of inventing certainty—and points to a bounded first contribution.”

### 1:05–1:18 — Explain the learning depths

**Screen:** Show Quick Overview, Guided Walkthrough, and Deep Dive options.

**Narration:** “Choose a quick map, a guided walkthrough, or a selective deep dive depending on how much context you need.”

### 1:18–1:35 — Start Knowledge Check

**Screen:** Test the microphone, start a Knowledge Check, and show the listening state.

**Narration:** “Once you have explored the code, Knowledge Check turns passive familiarity into active recall. It asks focused, voice-driven questions about this repository—not a generic quiz.”

### 1:35–1:58 — Source-grounded question

**Screen:** Let CodeSensei open a relevant source file and highlight the exact lines. Show the developer answering aloud.

**Narration:** “Every question stays attached to the source. CodeSensei opens the file, highlights the relevant range, listens to your explanation, and follows your reasoning.”

### 1:58–2:12 — Follow-up and gap discovery

**Screen:** Show a follow-up question or feedback that probes a trade-off.

**Narration:** “A good mental model should survive a follow-up. Knowledge Check exposes the gap between recognizing code and being able to explain why it works.”

### 2:12–2:23 — Architecture

**Screen:** Display a simple architecture flow: workspace → curated source → ACP agent → guide or question → voice pipeline → VS Code.

**Narration:** “Under the hood, curated repository context flows through an ACP-compatible agent. Voice input moves through speech recognition, evaluation, and text-to-speech while the code remains visible in VS Code.”

### 2:23–2:30 — Closing

**Screen:** Return to the CodeSensei logo and the two-mode learning loop.

**Narration:** “Don’t just read the codebase. Build the mental model—and prove it with AI CodeSensei.”

## Recording notes

- Use a repository with a clear but non-trivial control flow.
- Keep API keys, local paths, notifications, and personal information out of the recording.
- Record voice and screen separately if possible, then add concise captions.
- Keep zoom high enough for source text to remain readable on mobile.
- Replace the website’s `youtubeUrl` value in `website/content/pitch.ts` with the final embed URL.
