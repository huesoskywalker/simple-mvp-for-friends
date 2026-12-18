# Start here

This folder turns Claude into your developer. You describe what you want in plain words, and Claude builds it. You don't need to know how to code.

## Set up (once)

1. Put this whole folder somewhere you'll find it, such as Documents. Keep everything in it together: it contains a hidden `.claude` folder that Claude needs. The other files are the app's code, and you don't need to open them.
2. Install the Claude desktop app from https://claude.com/download and sign in with your paid Claude plan (the $20 one is enough).
3. Open the **Code** tab. Choose **Local**, then **Open folder…**, and pick this folder. If it asks whether you trust the folder, say yes.
4. Type `/start` and answer the questions.

Claude may ask you to install one or two free programs. It will tell you exactly what to click.

## Every day

| You want to | Type |
|---|---|
| Begin the project | `/start` |
| Add or change something | `/feature` and what you want, such as `/feature let people save a favourite` |
| Make a screen look better | `/design` and what bothers you, such as `/design the home page feels crowded` |
| Let other people have their own account, or use it from several devices | `/database` |
| See the app | "open the app" |
| Fix a problem | Say what you did, what you expected and what happened. A screenshot helps. |
| Go back | "undo the last change" |

## Getting the most out of the $20 plan

- Your plan has a usage limit that resets over time. If you reach it, wait for the reset. Your work is saved on your computer.
- Ask for one thing at a time.
- Start a new chat for each feature. Claude rereads the whole chat with every message, so long chats use up your limit faster. It won't lose track: the plan is in `PRODUCT.md` and `plans`.
- Pick **Sonnet** in the model menu for everyday work. Switch to **Opus** when something is hard or Sonnet gets stuck.

## Good to know

- Claude can edit files in this folder and run the app without asking each time. It asks before other things, such as installing something new. If you don't understand a request, ask "what does this do?" before you approve it.
- What you type into the app is saved in the `data` folder on your computer. Nobody else sees it, and deleting that folder erases it. For other people to have their own account, or to use it from several devices, type `/database`.
- Each feature has a short plan in the `plans` folder. If a chat gets cut off, open a new one and type `/feature` to continue where it stopped.
- Never paste passwords or secret keys into the chat.
