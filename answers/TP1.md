# TP 1 answers

## Question 1

`node_modules` is not pushed to GitHub. After cloning the project, run `npm install` to restore the packages listed in the project files.

## Question 2

- `index.tsx` shows the main app screen.
- `_layout.tsx` sets up how the screens are organized and navigated.

## Question 3

The browser showed: `Unexpected text node: These words are outside Text.. A text node cannot be a child of a <View>.` This means plain text must be inside a `<Text>` component.

## Question 4

Left for the user to answer.

## Question 5

The counter changed from 4 items reported to 5 items reported after adding the item. The two input fields became empty. The lines `setTitle('');` and `setPlace('');` clear the fields.

## Question 6

We use `setItems([newItem, ...items])` because React state should be replaced with a new array, not changed in place. `push` mutates the existing array and React may not detect the update; creating a new array lets React update the screen.

## Question 7

The screen shows `0 items reported` and `Nothing reported yet.` It is useful because it tells the user clearly that the list has no items instead of leaving a confusing blank screen.

## Question 8

An item was added successfully in the browser, but the emulator was unavailable. Therefore, I could not make a reliable visual comparison between the emulator and the browser.

## Final question 1

A prop is information passed from a parent component to a child component. State is information that a component stores and can update; changing state makes the screen update.

## Final question 2

React Native uses `Text` to render text safely and differently from HTML. Text placed directly in a `View` is a text node and is not a valid React Native child.

## Final question 3

`FlatList` renders only visible items, handles scrolling and key extraction, adds separators, and supports empty-state and incremental rendering. Writing cards one by one is more repetitive and less efficient for a changing list.
