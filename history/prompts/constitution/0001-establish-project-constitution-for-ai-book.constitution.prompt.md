---
id: 1
title: Establish Project Constitution for AI Book
stage: constitution
date: 2025-12-12
surface: agent
model: gemini
feature: none
branch: master
user: Arsh
command: /sp.constitution
labels: ["constitution", "project-setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

/sp.constitution
You are creating a complete AI/Spec-Driven Book Project using Docusaurus and deploying it to GitHub Pages. The book will be written using Spec-Kit Plus (https://github.com/panaversity/spec-kit-plus/) and all writing will be done by Gemini.

Core Requirements:
1. Implement AI/Spec-Driven Book Creation using Docusaurus + GitHub Pages.
2. Implement reusable intelligence using Gemini Subagents and Agent Skills.
3. Implement Signup + Signin using https://www.better-auth.com/.
   - During signup ask questions about the user's software/hardware background.
   - Use this data to automatically personalize the book content.
4. Logged-in user can press a “Personalize Chapter” button at the top of each chapter.
5. Logged-in user can press a “Translate to Urdu” button at the top of each chapter.
6. Full-book translator that converts ALL English content into Roman Urdu when the user requests.

Book Structure:
- Introduction
- Chapter 1: Spec-Driven Development Overview
- Chapter 2: Using Spec-Kit Plus
- Chapter 3: Setting Up Docusaurus
- Chapter 4: Writing Your Book Using Gemini
- Chapter 5: Deploying to GitHub Pages
- Chapter 6: Adding Better-Auth Signup/Signin
- Chapter 7: Personalization Features
- Chapter 8: Urdu Translation Systems
- Chapter 9: Subagents & Agent Skills for Reusable Intelligence
- Chapter 10: Implementation Guide
- Conclusion

Objectives:
- Provide architecture, workflows, best practices, technical guidance.
- Ensure the system supports intelligent personalization powered by Gemini.
- Ensure all 5 requirements are deeply integrated into book creation.
- Make everything reproducible and developer-friendly.

## Response snapshot

I have successfully created the project constitution based on your request. The constitution outlines the core principles of the project, including the use of AI/Spec-Driven development, reusable intelligence, and personalization features. I have also updated the relevant template files to ensure consistency with the new constitution.

## Outcome

- ✅ Impact: Established the foundational principles for the project, ensuring all future development aligns with the core requirements.
- 🧪 Tests: none
- 📁 Files: .specify/memory/constitution.md, .specify/templates/plan-template.md
- 🔁 Next prompts: none
- 🧠 Reflection: The user's prompt provided a clear and detailed vision for the project, which made it easy to extract the core principles for the constitution.

## Evaluation notes (flywheel)

- Failure modes observed: The `create-phr.sh` script was not found, requiring a fallback to the agent-native PHR creation flow.
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): Ensure the `create-phr.sh` script is available in the expected location to streamline PHR creation.
