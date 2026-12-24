# TP 1 answers

## Question 1

`node_modules` is not pushed to GitHub. After cloning the project, run `npm install` to restore the packages listed in the project files.

## Question 2

- `index.tsx` shows the main app screen.
- `_layout.tsx` sets up how the screens are organized and navigated.

## Question 3

The browser showed: `Unexpected text node: These words are outside Text.. A text node cannot be a child of a <View>.` This means plain text must be inside a `<Text>` component.

## Question 5

The counter changed from 4 items reported to 5 items reported after adding the item. The two input fields became empty. The lines `setTitle('');` and `setPlace('');` clear the fields.

## Question 7

The screen shows `0 items reported` and `Nothing reported yet.` It is useful because it tells the user clearly that the list has no items instead of leaving a confusing blank screen.

## Question 8

An item was added successfully in the browser, but the emulator was unavailable. Therefore, I could not make a reliable visual comparison between the emulator and the browser.
