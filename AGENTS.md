# Agents

This project includes a comprehensive 9-agent team system for **Kiro IDE and Kiro-CLI**, located in `.kiro/agents/`.

## MANDATORY AGENT SYSTEM

**IMPORTANT**: This project uses a **mandatory agent system**. All development work MUST be performed by one of the specialized agents. Agents MUST announce themselves when active and when passing work to other agents.

### Key Features
- **Mandatory Usage**: All work requires an active agent
- **Agent Announcements**: Agents announce activation and handoffs
- **Clear Handoffs**: Explicit transitions between agents
- **IDE/CLI Compatible**: Works identically in both environments

### Documentation
- `.kiro/steering/mandatory-agents.md` - Enforcement rules
- `.kiro/agents/ANNOUNCEMENTS.md` - Announcement guidelines
- `.kiro/guides/mandatory-agent-system.md` - Complete guide

## Available Agents

| Agent | Expertise | Use For |
|-------|-----------|---------|
| **Project Manager** | Planning & Coordination | Project setup, feature planning, task management |
| **Backend Engineer** | Server Development | APIs, business logic, database integration |
| **Frontend Architect** | Client Development | UI components, state management, UX |
| **Database Specialist** | Data Management | Schema design, migrations, query optimization |
| **DevOps Engineer** | Infrastructure | Deployment, CI/CD, monitoring |
| **Security Specialist** | Application Security | Vulnerability assessment, security fixes |
| **UI/UX Designer** | User Experience | Design systems, usability, accessibility |
| **Test Orchestrator** | Quality Assurance | Testing strategy, code review, validation |
| **Development Logger** | Process Improvement | Workflow analysis, documentation |

## Progressive Context System

This project uses **progressive disclosure** to reduce context rot. Instead of loading all guidance at once, context loads on-demand.

### How It Works

1. **Core Context** (~100 lines) loads automatically from `CLAUDE.md`
2. **Detailed Modules** load on-demand from `.kiro/context/`
3. **Agents** request specific context using `@context [module]`

### Context Modules

```
@context react19-features     # React 19 patterns
@context typescript-strict    # TypeScript configuration
@context validation-zod       # Zod validation patterns
@context testing-strategy     # Testing requirements
@context state-management     # State patterns
@context security             # Security guidelines
@context pre-commit           # Pre-commit checklist
```

### For Agents

- **NEVER MAKE ASSUMPTIONS** - ask clarifying questions
- Load core context from `CLAUDE.md` (always available)
- Use `@context` prompt to load relevant modules for your specialty
- Reference `.kiro/context/index.yaml` for keyword triggers

## Reference

- `CLAUDE.md` - Core principles (~100 lines, always loaded)
- `CLAUDE-full.md` - Complete reference (958 lines, for deep dives)
- `.kiro/context/` - Modular context system
- `.kiro/guides/` - Workflow documentation
- `.kiro/prompts/` - Reusable prompts including `@context`
