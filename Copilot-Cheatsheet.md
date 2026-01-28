# Copilot Mode Tips

## Ask Mode
- **Purpose:** Get instant code answers, explanations, or snippets in response to short questions
- **When to use:** Quick questions, code explanations, debugging help
- **Example:** "What does this function do?" or "How do I parse a date in JavaScript?"

---

## Edit Mode
- **Purpose:** Directly modify code (refactor, fix, document) using AI inline editing
- **When to use:** Making targeted changes to existing code, refactoring small sections
- **How:** Select code → right-click → ask Copilot to Edit
- **Example:** "Refactor this function to use async/await" or "Add error handling"

---

## Agent Mode
- **Purpose:** Delegate complex, multi-step tasks to Copilot Coding Agent
- **Capabilities:**
  - Performs multi-step coding tasks (refactoring, bug fixing, documentation)
  - Can create branches, push changes, open pull requests
  - Handles tasks requiring deeper repo context
  - Can execute terminal commands
- **When to use:** Complex features, full-file implementations, cross-file changes
- **Example:** "Build the Activity Monitor page with all filtering logic" or "Set up the entire backend structure"

---

## Plan Mode
- **Purpose:** Pre-plan code changes without making actual modifications
- **When to use:** Review proposed changes before implementation
- **Benefit:** See and question steps before they're executed
- **URL:** https://www.youtube.com/shorts/rxIjBKM-XvU

---

## Context Enhancement Commands

### Hashtag `#` - Attach Context
- Attach files or settings to your prompt
- **Example:** `#package.json` or `#workspace`

### At `@` - Mention Specific Assistant/Extension
- Mention specific assistants or extensions
- **Common options:**
  - `@workspace` – Use entire project context
  - `@vscode` – VS Code specific help
  - `@terminal` – Terminal-related tasks

### Slash `/` - Trigger Actions/Workflows
- Trigger specific actions or workflows
- **Type `/` in prompt to see available options**
- **Common workflows:**
  - `@workspace /explain` – Explain code or concepts
  - `@workspace /tests` – Generate unit tests
  - `@workspace /fix` – Fix bugs
  - `@vscode /search` – Search the workspace
  - `@terminal` – Execute terminal commands

---

## Pro Tips

1. **Prefer Agent mode** for tasks spanning multiple files or requiring repo-level changes
2. **Attach context** by going to relevant files and attaching them to your prompt
3. **Use `@workspace`** when the whole project needs consideration
4. **Use `@terminal`** for running commands, installing packages, or debugging
5. **When in doubt, omit starters** – many goals work without them

---

## Example Prompts

**Ask Mode:**
> "How do I create a Mongoose schema for an Activity?"

**Edit Mode:**
> "Add error handling to this fetch request"

**Agent Mode:**
> "Build the complete Activity Server with REST API endpoints using Express and Mongoose"

**With context:**
> "@workspace /explain How does the Activity filter work?"

> "@workspace /fix There's a bug in the date filtering logic"

> "@terminal Make sure MongoDB is running and test the API endpoints"
