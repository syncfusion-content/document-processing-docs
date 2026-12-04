---
title: PPTX Editor SDK Agent Skills for AI Assistants | Syncfusion
description: Install and use Syncfusion® PPTX Editor Agent Skills to help AI assistants generate accurate code and streamline development with PPTX Editor SDK libraries.
platform: document-processing
control: PPTX Editor SDK
documentation: ug
keywords: Skills, AI Assistants, PPTX Editor SDK, Agent Skills
---

# PPTX Editor SDK Agent Skills for AI Assistants

**Syncfusion PPTX Editor SDK Skills** are packaged reference knowledge that lets AI assistants such as GitHub Copilot, Code Studio, Cursor, and Claude write correct code for the Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK. With the skills installed, the assistant can help you embed a slide editor in your app, configure its ribbon and shortcuts, and wire up printing without guessing at API names.

Without this grounding, assistants often invent properties or mix up framework syntax. The skills anchor the assistant to the real PPTX Editor APIs, supported features, and setup steps for each of the following platforms:

| Framework  | Skills |
|---|---|
| [React](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/react/overview) | [syncfusion-react-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-react-pptx-editor) |
| [Angular](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/angular/overview) | [syncfusion-angular-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-angular-pptx-editor) |
| [ASP.NET Core](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/asp-net-core/overview) | [syncfusion-aspnetcore-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-aspnetcore-pptx-editor) |
| [ASP.NET MVC](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/asp-net-mvc/overview) | [syncfusion-aspnetmvc-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-aspnetmvc-pptx-editor) |
| [JavaScript](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/javascript-es6/overview) | [syncfusion-javascript-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-javascript-pptx-editor) |
| [Vue](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/vue/overview) | [syncfusion-vue-pptx-editor](https://github.com/syncfusion/pptx-editor-sdk-skills/tree/master/skills/syncfusion-vue-pptx-editor) |

## Prerequisites

Before installing Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK Skills, make sure your machine has the following:

- **[Node.js](https://nodejs.org/en)** (v18 or later) — Needed to run the `npx` commands that install the skills.
- An AI agent or IDE that works with the Skills CLI, such as VS Code, Syncfusion® Code Studio, or Cursor.

## Installation

Install [Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK Skills](https://github.com/syncfusion/pptx-editor-sdk-skills) with any of the commands below. The full Syncfusion<sup style="font-size:70%">&reg;</sup> catalog is also available in the [marketplace](https://skills.sh/syncfusion/).

Run this command to add every PPTX Editor SDK skill in one step:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npx skills add syncfusion/pptx-editor-sdk-skills -y

{% endhighlight %}
{% endtabs %}

If you only need one framework, name it with `--skill`. The following example installs the React skill:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npx skills add syncfusion/pptx-editor-sdk-skills --skill syncfusion-react-pptx-editor

{% endhighlight %}
{% endtabs %}

To pick skills from a menu instead, run the command without options:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npx skills add syncfusion/pptx-editor-sdk-skills

{% endhighlight %}
{% endtabs %}

The CLI lists the available skills. Move with the arrow keys, press Space to mark the ones you want, and press Enter to continue.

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

Then choose the AI agents that should receive the skills.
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

Finally, decide whether the skills apply to the current project or to every project (global), and confirm.

{% tabs %}
{% highlight bash tabtitle="npm" %}

◆  Installation scope
│  ● Project (Install in current directory (committed with your project))
│  ○ Global

◆  Proceed with installation?
│  ● Yes / ○ No

{% endhighlight %}
{% endtabs %}

After installation, the skills are available to your assistant and load on demand in tools such as [Code Studio](https://help.syncfusion.com/code-studio/reference/configure-properties/skills), [Visual Studio Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills), and [Cursor](https://cursor.com/docs/skills).

For details on the CLI itself, see the [Skills CLI documentation](https://skills.sh/docs).

## How Syncfusion<sup style="font-size:70%">&reg;</sup> PPTX Editor SDK Agent Skills Work

1. **Matches your request to a skill** - When you ask about the slide editor, the assistant opens the installed Syncfusion<sup style="font-size:70%">&reg;</sup> skill that fits your project or prompt, such as React or ASP.NET Core, and reads its reference files.
2. **Applies Syncfusion<sup style="font-size:70%">&reg;</sup> conventions** including:
   - Recommending the npm or NuGet packages that suit the detected project type.
   - Limiting suggestions to the APIs and patterns documented in the skill references.
   - Reading the license key from `SyncfusionLicense.txt` or the `SYNCFUSION_LICENSE_KEY` environment variable.
3. **Writes code for your platform** based on what you ask:
   - Adds ready-to-use React, Angular, Vue, JavaScript, ASP.NET Core, or ASP.NET MVC code to your project files.
   - Activates on request phrases such as `"create"`, `"add"`, `"insert"`, `"apply"`, `"code"`, `"snippet"`, `"how to"`, `"show me"`, `"sample"`, or `"example"`.

## Using the AI Assistant

With the skills in place, describe the presentation editing experience you want in plain language. The following prompts show typical requests.

**Example Prompts:**

- "Add a PPTX Editor to my Vue app and open a sample presentation"
- "How to customize the ribbon tabs in the Angular PPTX editor?"
- "How to override the default keyboard shortcuts in the React PPTX editor?"
- "How to print slides from the ASP.NET Core PPTX editor?"

## Skills CLI Commands

Use these commands to maintain your installed Syncfusion<sup style="font-size:70%">&reg;</sup> Agent Skills:

### List Skills

Show the skills installed in the current project or globally:

{% tabs %}
{% highlight bash tabtitle="NPM" %}

npx skills list

{% endhighlight %}
{% endtabs %}

### Remove a Skill

Delete a skill you no longer need:

{% tabs %}
{% highlight bash tabtitle="NPM" %}

npx skills remove <skill-name>

{% endhighlight %}
{% endtabs %}

Replace `<skill-name>` with the skill to delete, for example `syncfusion-vue-pptx-editor`.

### Check for Updates

See whether newer versions of your installed skills exist:

{% tabs %}
{% highlight bash tabtitle="NPM" %}

npx skills check

{% endhighlight %}
{% endtabs %}

### Update All Skills

Bring every installed skill up to the latest version:

{% tabs %}
{% highlight bash tabtitle="NPM" %}

npx skills update

{% endhighlight %}
{% endtabs %}

## FAQ

**Which agents and IDEs can use these skills?**

Any agent or IDE that reads local skill files, including Visual Studio Code, Cursor, and Code Studio.

**Do I need to load the skills manually?**

No. Compatible agents detect the installed skills and use them whenever a question involves Syncfusion components.

**The assistant is not using the skills. What should I check?**

Confirm the skills were installed into the folder your agent reads, restart the IDE, and verify that your agent supports external skill files.

## See also

- [Syncfusion PPTX Editor Documentation](https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview)
- [Agent Skills Standards](https://agentskills.io/home)
- [Skills CLI](https://skills.sh/docs)

