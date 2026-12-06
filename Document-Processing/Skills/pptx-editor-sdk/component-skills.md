---
title: PPTX Editor SDK Agent Skills for AI Assistants | Syncfusion
description: Install and use Syncfusion® PPTX Editor Agent Skills to help AI assistants generate accurate code and streamline development with PPTX Editor SDK libraries.
platform: document-processing
control: PPTX Editor SDK
documentation: ug
keywords: Skills, AI Assistants, PPTX Editor SDK, Agent Skills
---

# PPTX Editor SDK Agent Skills for AI Assistants

This guide explains how to install and use **Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK Skills**, a curated knowledge package that helps AI assistants such as GitHub Copilot, Cursor, Claude, and Syncfusion Code Studio generate accurate, framework-specific PPTX Editor code. In addition to code generation, these skills enable assistants to understand Syncfusion APIs, recommended implementation patterns, and platform-specific configuration requirements.

By providing AI assistants with authoritative Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK knowledge, these skills help reduce inaccurate suggestions, improve code quality, and streamline development workflows. The skill pack includes dedicated support for React, Angular, ASP.NET Core, ASP.NET MVC, JavaScript, and Vue applications, ensuring that generated solutions align with supported Syncfusion features and best practices.

| Framework  | Skills |
|---|---|
| [React](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/react/overview) | [syncfusion-react-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-react-pptx-editor) |
| [Angular](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/angular/overview) | [syncfusion-angular-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-angular-pptx-editor) |
| [ASP.NET Core](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/asp-net-core/overview) | [syncfusion-aspnetcore-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-aspnetcore-pptx-editor) |
| [ASP.NET MVC](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/asp-net-mvc/overview) | [syncfusion-aspnetmvc-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-aspnetmvc-pptx-editor) |
| [JavaScript](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/javascript-es6/overview) | [syncfusion-javascript-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-javascript-pptx-editor) |
| [Vue](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/vue/overview) | [syncfusion-vue-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-vue-pptx-editor) |

## Prerequisites

Before installing Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK Skills, ensure the following tools are available on your machine:

- **[Node.js](https://nodejs.org/en)** (v18 or later) — Required to run `npx` commands for installing skills.
- A supported AI agent or IDE that integrates with the Skills CLI (VS Code, Syncfusion® Code Studio, Cursor, etc.)

## Installation

Use one of the following commands to install [Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK Skills](https://github.com/syncfusion/pptx-editor-sdk-skills). You can also browse Syncfusion<sup style="font-size:70%">&reg;</sup> skills in the [marketplace](https://skills.sh/syncfusion/).

To install all PPTX Editor SDK skills at once, use the following command:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npx skills add syncfusion/pptx-editor-sdk-skills -y

{% endhighlight %}
{% endtabs %}

To install a specific platform skill, use the following command (for example, to install PPTX editor React skills):

{% tabs %}
{% highlight bash tabtitle="npm" %}

npx skills add syncfusion/pptx-editor-sdk-skills --skill syncfusion-react-pptx-editor

{% endhighlight %}
{% endtabs %}

Choose and install skills interactively from the terminal:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npx skills add syncfusion/pptx-editor-sdk-skills

{% endhighlight %}
{% endtabs %}

The terminal will show a list of available skills. Use the arrow keys to navigate, space bar to select the skills you want, and Enter to confirm.

{% tabs %}
{% highlight bash tabtitle="npm" %}

Select skills to install (space to toggle)
│  ◻ syncfusion-react-pptx-editor
│  ◻ syncfusion-angular-pptx-editor
│  ◻ syncfusion-aspnetcore-pptx-editor
│  ◻ syncfusion-aspnetmvc-pptx-editor
│  ◻ syncfusion-javascript-pptx-editor
│  ◻ syncfusion-vue-pptx-editor
│  .....

{% endhighlight %}
{% endtabs %}

Next, select which AI agent you're using and where to store the skills.
{% tabs %}
{% highlight bash tabtitle="npm" %}

│  ── Additional agents ─────────────────────────────
│  Search:  
│  ↑↓ move, space select, enter confirm
│
│ ❯ ○ Augment (.augment/skills)
│   ○ Claude Code (.claude/skills)
│   ○ OpenClaw (skills)
│   ○ CodeBuddy (.codebuddy/skills)
│   ○ Command Code (.commandcode/skills)
│   ○ Continue (.continue/skills)
│   ○ Cortex Code (.cortex/skills)
│   ○ Crush (.crush/skills)
|   ....

{% endhighlight %}
{% endtabs %}

Choose your installation scope (project-level or global), then confirm to complete the installation.

{% tabs %}
{% highlight bash tabtitle="npm" %}

◆  Installation scope
│  ● Project (Install in current directory (committed with your project))
│  ○ Global

◆  Proceed with installation?
│  ● Yes / ○ No

{% endhighlight %}
{% endtabs %}

This registers the Syncfusion<sup style="font-size:70%">&reg;</sup> skill pack so your AI assistant can automatically load it in supported IDEs such as [Code Studio](https://help.syncfusion.com/code-studio/reference/configure-properties/skills), [Visual Studio Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills), and [Cursor](https://cursor.com/docs/skills).

To learn more about the Skills CLI, refer [here](https://skills.sh/docs).

## How Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK Agent Skills Work

1. **Read the relevant skill files and choose modes based on the user's query** - The assistant retrieves component APIs and code patterns from the installed Syncfusion<sup style="font-size:70%">&reg;</sup> Skills, automatically selecting the appropriate platform based on your workspace or prompt.
2. **Enforces Syncfusion<sup style="font-size:70%">&reg;</sup> best practices** including:
   - Suggesting the correct NuGet or npm packages based on the detected application type.
   - Using only APIs and code patterns explicitly present in the skill reference files.
   - Configuring the Syncfusion<sup style="font-size:70%">&reg;</sup> license key from `SyncfusionLicense.txt` or the `SYNCFUSION_LICENSE_KEY` environment variable.
3. **Generates platform-specific code** based on the user's intent:
   - Produces production-ready React, Angular, ASP.NET Core, ASP.NET MVC, JavaScript, or Vue code and inserts it into the user's project files.
   - Triggered by keywords such as `"create"`, `"add"`, `"insert"`, `"apply"`, `"code"`, `"snippet"`, `"how to"`, `"show me"`, `"sample"`, or `"example"`.

## Using the AI Assistant

Once skills are installed, the assistant can generate pptx editor code. Below are some example prompts.

**Example Prompts:**

- "Create a PPTX Editor and load a presentation from a file"
- "How to customize the ribbon in Angular PPTX editor?"
- "How to override keyboard shortcuts in React PPTX editor?"
- "How to print slides in ASP.NET Core PPTX editor?"

## Skills CLI Commands

After installation, manage Syncfusion<sup style="font-size:70%">&reg;</sup> Agent Skills using the following commands:

### List Skills

View all installed skills in your current project or global environment:

{% tabs %}
{% highlight bash tabtitle="NPM" %}

npx skills list

{% endhighlight %}
{% endtabs %}

### Remove a Skill

Uninstall a specific skill from your environment:

{% tabs %}
{% highlight bash tabtitle="NPM" %}

npx skills remove <skill-name>

{% endhighlight %}
{% endtabs %}

Replace `<skill-name>` with the name of the skill you want to remove (for example, `syncfusion-react-pptx-editor`).

### Check for Updates

Check if updates are available for your installed skills:

{% tabs %}
{% highlight bash tabtitle="NPM" %}

npx skills check

{% endhighlight %}
{% endtabs %}

### Update All Skills

Update all installed skills to their latest versions:

{% tabs %}
{% highlight bash tabtitle="NPM" %}

npx skills update

{% endhighlight %}
{% endtabs %} 

## FAQ

**Which agents and IDEs are supported?**

Any Skills compatible agent or IDE that loads local skill files (Visual Studio Code, Cursor, CodeStudio, etc.).

**Are skills loaded automatically?**

Yes. Once installed, supported agents automatically detect and load relevant skills for Syncfusion‑related queries without requiring additional configuration.

**Skills are not being loaded**

Verify that skills are installed in the correct agent directory, restart the IDE, and confirm that the agent supports external skill files.

## See also

- [Syncfusion PPTX Editor Documentation](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview)
- [Agent Skills Standards](https://agentskills.io/home)
- [SKills CLI](https://skills.sh/docs)

