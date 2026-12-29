# chatgpt-dot-notify

You hired an always-on agent and now you sit there watching it. Stop that. This userscript taps you on the shoulder when your dot posts and you are looking somewhere else.

`one file` `zero dependencies` `checkmate tab-staring`

## Install

1. Get [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/). On Chrome or Edge, Tampermonkey may also need "Allow User Scripts" enabled in the extension details.
2. Open [the script](https://github.com/Dazaike/chatgpt-dot-notify/releases/latest/download/chatgpt-dot-notify.user.js). Click install. You can manage one button.
3. Reload [chatgpt.com/dots](https://chatgpt.com/dots) and leave the tab open. Closed tabs send nothing. Obviously.
4. Allow notifications for your browser in your operating system. Do Not Disturb means do not disturb, genius.

Before any of that, check ChatGPT under Settings > Notifications for a dot notification toggle. If it exists and works for you, use it. We are not sentimental.

## What it does

- Notifies you only when the ChatGPT tab or window is not focused.
- Waits for 3 seconds of silence, so a streaming reply is one alert instead of forty.
- Brings you back to the tab when you click the notification.
- Ignores first page load, dot switching, ticking timestamps and your own messages.

## How it works

It diffs the visible page text. No guessing at OpenAI's internal class names, which last about as long as a launch-day promise.

## Known limits

We tested this against stubs, not a live dot. You are the field trial. Congratulations.

- "Thinking" or "Working" status text, or a long pause mid-reply, may trigger extra alerts.
- If the page stops updating in the background, or your browser suspends the tab, you get nothing.
- The notification shows up to 200 characters of new text. Whoever is behind you can read.

Something broke? [Open an issue](https://github.com/Dazaike/chatgpt-dot-notify/issues) and say what happened. "Doesn't work" is not a bug report.
