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
