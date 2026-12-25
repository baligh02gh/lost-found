# TP 2 answers

## Question 1

TypeScript reports `Cannot find name 'STARTER_ITEMS'.` The starter list was moved out of `index.tsx` into the context, so the screen must get its items from `useItems()`.

## Question 2

The counter shows the total reported items and how many are still waiting for their owner. The footer shows the app's platform, read from `Platform.OS`.

## Question 3

The home screen and add screen use the same `ItemsProvider`. The add screen calls `addItem`, which updates the shared context state, so the home screen sees the updated list.

## Question 4

The screen reads the `id` from the dynamic route with `useLocalSearchParams`.

## Question 5

The claimed card is dimmed and shows a “Claimed” badge; the waiting count decreases. On iPhone, the switch uses iOS styling rather than Android's switch appearance.

## Question 6

`/item/999` shows “This item does not exist (anymore).” with a link back to the list. The native `Alert.alert` confirmation dialog does not appear in the browser.

## Navigation map

```text
Home (/)
  - reads items
  - Report an item -> Add (/add)
      - calls addItem; Save returns to Home
  - tap an item -> Item (/item/[id])
      - reads items; switch calls toggleClaimed
      - confirmed removal calls removeItem and returns to Home
```

## Final questions

1. The context lets the list be shared and updated by the home, add, and detail screens without passing it through navigation.
2. `[id]` marks a dynamic route segment; its value becomes the item's `id` parameter.
3. `router.back()` removes the current screen from the stack and returns to the previous screen.
