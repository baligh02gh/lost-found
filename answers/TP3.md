# TP 3 answers

## Question 1

`expo-image-picker`: `~58.0.10`; `expo-location`: `~58.0.24`; `@react-native-async-storage/async-storage`: `2.2.0`.

## Question 2

Without the `loaded` check, the save effect could write the initial empty list before AsyncStorage finishes loading, overwriting the saved items.

## Question 3

`result.canceled` is `true` when the gallery is closed without selecting a photo.

## Question 4

The camera accesses the device's camera hardware and requires explicit permission. The gallery picker uses the operating system's photo picker, which grants access to the selected photo.

## Question 5

The emulator's coordinates were not available during implementation. The location button displays latitude first and longitude second; copy both values from the emulator after setting its location.

## Question 6

The share sheet offers apps installed on the device that can receive shared text; the available choices depend on the device. Items without saved coordinates have no map link because the detail screen only renders it when latitude and longitude are present.

## Question 7

The app shows “Location access was refused.” instead of requesting a position. In `add.tsx`, the permission status check shows the alert and returns before `getCurrentPositionAsync`.

## Final questions

1. `npx expo install` selects package versions compatible with the project's Expo SDK. `npm install` installs the versions specified by the package manifest.
2. Camera and location permissions let the user control access to sensitive device features and protect their privacy.
3. The app can take a photo with the camera and read the phone's current location. It can also open Maps and the native share sheet.
