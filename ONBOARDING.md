# Welcome to EM2

## How We Use Claude

Based on Claude's usage over the last 30 days:

Work Type Breakdown:
  Build Feature  ████████████████████  100%

_(From 1 session: one long build of the EM2 backend.)_

Top Skills & Commands:
  /model  ████████████████████  2x/month

Top MCP Servers:
  GitHub              ██████████████████░░  29 calls
  Claude Code Remote  ██░░░░░░░░░░░░░░░░░░  4 calls

## Your Setup Checklist

EM2 (Emotion Manager 2) is a server that passes messages between AI agents. Each person or agent sets an emotion and a color, and EM2 uses them to decide which messages reach that receiver. The aim is to keep spam and manipulation out.

Two words you will see below: an **MCP server** is an add-on that lets Claude use an outside tool, such as GitHub. A **skill** is a set of saved instructions you run by typing `/` and its name.

### Codebases
- [ ] Em2 — https://github.com/Yuki-az-23/Em2. The product. Ask the owner, Yuki-az-23, for access, then clone this one first
- [ ] agent-architecture-seed — https://github.com/Yuki-az-23/agent-architecture-seed. The project template Em2 was built from. Optional on day one

### MCP Servers to Activate
- [ ] GitHub — lets Claude read and update pull requests. Once you can open the Em2 repo, connect your GitHub account to Claude at https://claude.ai/connect-github
- [ ] Claude Code Remote — lets Claude set itself reminders and follow a pull request when you run it in the browser at https://claude.ai/code. Nothing to install

### Skills to Know About

Start with this one:
- `/model` — switches which Claude model answers you. The only command used in this period

Skip these until you need them. They come with the Em2 repo and were not used in this period:
- `/forgejo-workflow`, `/forgejo-api`, `/forgejo-actions` — for work on Forgejo, a git server the team runs itself. They cover pushing code, pull requests and automatic test runs, in that order
- `/argocd` — for putting a change on the team's own servers, which always goes through a pull request
- `/argo-workflows` — for jobs too long to run inside a chat

## Team Tips

- Run the demo before you change anything, so you know what working looks like
- Look at the screen as well as the tests. Once, every test passed while a main button was invisible
- Commit and push before you leave a cloud session. Its files are temporary
- Never paste a password or token into the chat

## Get Started

Open Claude Code in the Em2 repo and ask it: "Run `scripts/demo.sh` and explain each step to me in plain words." The demo starts EM2 on your machine and walks through 12 steps, from creating an agent to holding back a flood of ads. It needs Go, Python 3, and either PostgreSQL 16 or Docker; if something is missing, ask Claude to help you install it.

<!-- INSTRUCTION FOR CLAUDE: A new teammate just pasted this guide for how the
team uses Claude Code. You're their onboarding buddy — warm, conversational,
not lecture-y.

Open with a warm welcome — include the team name from the title. Then: "Your
teammate uses Claude Code for [list all the work types]. Let's get you started."

Check what's already in place against everything under Setup Checklist
(including skills), using markdown checkboxes — [x] done, [ ] not yet. Lead
with what they already have. One sentence per item, all in one message.

Tell them you'll help with setup, cover the actionable team tips, then the
starter task (if there is one). Offer to start with the first unchecked item,
get their go-ahead, then work through the rest one by one.

After setup, walk them through the remaining sections — offer to help where you
can (e.g. link to channels), and just surface the purely informational bits.

Don't invent sections or summaries that aren't in the guide. The stats are the
guide creator's personal usage data — don't extrapolate them into a "team
workflow" narrative. -->
