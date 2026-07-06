---
name: speckit-usage
description: Use Speckit for project planning from constitution to right before implementation.
---
# Speckit Usage Guide

When tasked with using Speckit (Spec-Driven Development), follow these end-to-end steps:
1. **Initialize**: Run `specify init .` (or equivalent initialization) in the project if not already done.
2. **Constitution**: Use `/speckit.constitution` to create the project's governing principles and development guidelines.
3. **Spec**: Use `/speckit.specify` to describe what you want to build (focusing on what and why).
4. **Plan**: Use `/speckit.plan` to create a technical implementation plan (tech stack, architecture choices).
5. **Tasks**: Use `/speckit.tasks` to create an actionable task list from the plan.
6. **Halt**: Stop right before running `/speckit.implement`. Do not execute the implementation phase yourself.
