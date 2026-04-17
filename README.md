link for live website:  https://mustabshirahahmed.github.io/KeyboardReactionTime-hci-cg/

# Keyboard Reaction Time Test

A minimal web-based reaction time experiment that asks users to respond to randomly displayed stimuli using the keyboard.

## Overview

This project displays either an uppercase letter or a digit after a short random delay. The user must press the correct response key and the app records reaction time, accuracy, and average response speed.

## Files

- `reaction.html` - main interface for the experiment
- `reaction.css` - page styling and layout
- `reaction.js` - experiment logic, trial flow, timing, and statistics

## How to Run

1. Open `reaction.html` in a modern browser.
2. Set the desired number of trials.
3. Click the `Start` button.
4. Wait for the stimulus to appear.
5. Press the correct key for each trial.

## Controls

- `Trials` - number of responses to collect before the test ends
- `Start` - begins the experiment and locks the button until completion

## Behavior

- The test begins after a 1–3 second random delay.
- The stimulus is either a random letter or a random digit.
- The app records reaction time only when the response is active.
- After each response, the app updates:
  - total trials completed
  - accuracy percentage
  - average reaction time
- The experiment ends automatically when the configured number of trials is reached.

## Notes

- Use a physical keyboard for best accuracy.
- The page is designed for desktop browsers.
- No server is required; this is a static HTML/CSS/JS demo.
