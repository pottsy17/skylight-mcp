# Contributing

This is a maintained continuation of `TheEagleByte/skylight-mcp` (by way of `rjhalvorson/skylight-mcp`). Pull requests get read here. If you have one sitting unanswered on another fork, you are welcome to open it against this repo; it will be merged under your name, not re-typed under ours.

## What makes a change easy to merge

1. **One change per pull request.** A fix and an unrelated feature are two PRs.
2. **A test that fails before and passes after.** `npm test`, `npm run typecheck` and `npm run lint` should all be clean.
3. **Say how you know.** Skylight has no public API and no documentation, so the hard question is never "does the code compile", it is "does the API really behave that way". In the PR, say which of these applies:
   - **Verified live**: you ran it against a real frame. Say whether the account is basic or Plus, and paste the request and response (remove tokens and your frame ID).
   - **Captured**: taken from the Skylight web app's own network requests.
   - **Not verified**: you are reasoning from code or from someone else's report. That is fine. Say so, and it will be checked on a frame here before release.
4. **Capture, don't probe.** Write endpoints are not guessed at. If the web app does something this server can't, open DevTools, do it in the web app, and copy the request. `CHANGELOG.md` 2.1.1 (`include_up_for_grabs`) is the example of why.

## What can and cannot be checked here

The maintainer's frame is on a **basic** account. Calendar, chores, lists and family tools can be verified before a release. Rewards, meals and photos (Plus) cannot; changes there rely on your verification and are released marked as such.

## AI-assisted contributions

Welcome, including fully AI-written patches, on two conditions: say so in the PR, and be able to explain what the change fixes in your own words. This project is itself built with an AI assistant and says so in its commits. The verification rules above apply the same either way.

## Credit

Fixes ported from other forks are credited to the person who found them, in the commit and in `CHANGELOG.md`. If you would rather your name were left off, say so.

## Issues

Bug reports are most useful with the tool name, what you sent, and the error text. Feature requests are most useful with the request the Skylight web app makes when you do the thing by hand.
