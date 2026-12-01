# @unityevolv/ofiskit-ui-map

## 0.8.0

### Minor Changes

- [#73](https://github.com/UnityEvolv/ofis-kit/pull/73) [`c10918c`](https://github.com/UnityEvolv/ofis-kit/commit/c10918c5f97de4d6c743fcfd8231eee11eb92c56) Thanks [@nvamsiram](https://github.com/nvamsiram)! - The list view on a phone's width keeps a room card's heading for the room's name and what is happening in it, and puts every control the room has (Join or Knock, the padlock, the host's actions and the menu) on one row along the bottom of the card, under the people. `RoomBar` takes `below`, `children` and `end` for it. Wider lists are unchanged.

- [#74](https://github.com/UnityEvolv/ofis-kit/pull/74) [`9cd8418`](https://github.com/UnityEvolv/ofis-kit/commit/9cd84188163eba5d873f34cd2fd4a121e5ba3191) Thanks [@nvamsiram](https://github.com/nvamsiram)! - The padlock is on every room that can be locked, for everybody: open on an open room, closed on a locked one. Until now an open room showed a padlock only to whoever stood in it, as their Lock button, so it turned up wherever a person walked and nobody else saw it. From outside the padlock is the room's state and nothing to press; inside it is still the Lock or Unlock button. A narrow bar leaves it out, as it does the head count.

## 0.7.1

### Patch Changes

- [#71](https://github.com/UnityEvolv/ofis-kit/pull/71) [`72b9e1f`](https://github.com/UnityEvolv/ofis-kit/commit/72b9e1fbfa286afa41b9d4cf3ac9a20134132c10) Thanks [@nvamsiram](https://github.com/nvamsiram)! - In the list view, reception and the break room keep their room-type icon on a narrow card. Their half-width cards fell under the compact width on a phone and lost the one mark that says which shared room a card is. `RoomBar` takes `keepTypeIcon` for this; a narrow room on the map still drops the icon, as before.

## 0.7.0

### Minor Changes

- [#69](https://github.com/UnityEvolv/ofis-kit/pull/69) [`e29c4e5`](https://github.com/UnityEvolv/ofis-kit/commit/e29c4e5015b78bfeadd38af4b172f3ac6397f840) Thanks [@nvamsiram](https://github.com/nvamsiram)! - A host's action on a room can be kept to the room's menu: `menuOnly: true` on a `HostAction` leaves it out of the buttons on the room's bar. The map's bar then carries the menu's three-dots button, as the list's card always has, so the action is never behind a right-click alone. Actions without the flag are drawn as before.

## 0.6.2

### Patch Changes

- [#67](https://github.com/UnityEvolv/ofis-kit/pull/67) [`b250770`](https://github.com/UnityEvolv/ofis-kit/commit/b250770e4321d57c6b0d859b61e457dc61893a63) Thanks [@nvamsiram](https://github.com/nvamsiram)! - The padlock on a room's bar shows the door as it stands: open on an open room, closed on a locked one. It used to show what pressing would do, so the room you had just walked into carried a closed padlock and the lock looked as if it had followed you. The button's name is unchanged (Lock, Unlock). From inside a locked room the closed padlock on the button is the one sign of it; the separate lock mark is for people outside.

## 0.6.1

### Patch Changes

- Updated dependencies [[`3f24592`](https://github.com/UnityEvolv/ofis-kit/commit/3f2459227b3e20f2d1488b3a3e33745107a301a7)]:
  - @unityevolv/ofiskit-template@0.4.0
  - @unityevolv/ofiskit-realtime-client@0.3.1

## 0.6.0

### Minor Changes

- [#58](https://github.com/UnityEvolv/ofis-kit/pull/58) [`7aa5441`](https://github.com/UnityEvolv/ofis-kit/commit/7aa5441b8a3c5ed70b1ccf46a3127fbf9e4a5974) Thanks [@nvamsiram](https://github.com/nvamsiram)! - `NudgeDock`, `HeldNudges`, `NudgeDialog`, `FollowRequestDock`, `FollowingBar` and `FollowersControl`, with the string-free hooks `useNudges` and `useFollow`. Your own avatar shows how many people follow you, and a nudge or a follow request plays the chime.

- [#58](https://github.com/UnityEvolv/ofis-kit/pull/58) [`1c0e134`](https://github.com/UnityEvolv/ofis-kit/commit/1c0e1345327b6b67380a0f1f15d4e454d3267a43) Thanks [@nvamsiram](https://github.com/nvamsiram)! - Room ambience playback (UO-279). The engine plays a room's loop locally, never into a call, at the volume the host gives it; whether the person wants it is the host's to say.

  - `useAmbience({ track, enabled, volume, suspended, speakerDeviceId? })` returns `{ status, track, start, duck }`. `enabled: false` is absolute. `suspended` (pass "in a call") fades it out and back. `status` is `silent | off | paused | blocked | loading | playing | unavailable`; `blocked` means the browser wants a press first, and `start()` from that press plays it for the rest of the session.
  - `AmbienceControl` is the bar's indicator and quick control: shown whenever the room has a loop (even to somebody who has it off), the offer to start when the browser is waiting for a press, and the person's switch and volume in a popover. English by default; pass `labels` to translate.
  - `createAmbiencePlayer()` is the Web Audio player behind it: seamless loops, each fetched once per session, 400 ms fades, and a duck under notifications.
  - `useSounds` takes `onSound`, called as a knock or chime plays; pass `ambience.duck` so a knock is never buried.

### Patch Changes

- Updated dependencies [[`8d85b13`](https://github.com/UnityEvolv/ofis-kit/commit/8d85b13f6eec1668abfc1a8ac18dcdabab5b51fa), [`31b3e18`](https://github.com/UnityEvolv/ofis-kit/commit/31b3e18dc7f9dc992e649b9825df66ca5dc17424)]:
  - @unityevolv/ofiskit-realtime-client@0.3.0
  - @unityevolv/ofiskit-template@0.3.0

## 0.5.1

### Patch Changes

- Updated dependencies [[`249d980`](https://github.com/UnityEvolv/ofis-kit/commit/249d9805287542f71296e9067645a3ee4f540090)]:
  - @unityevolv/ofiskit-realtime-client@0.2.3

## 0.5.0

### Minor Changes

- [#54](https://github.com/UnityEvolv/ofis-kit/pull/54) [`8f3755f`](https://github.com/UnityEvolv/ofis-kit/commit/8f3755f6eba3a05320d77c82fecea72f5cf3c183) Thanks [@nvamsiram](https://github.com/nvamsiram)! - The person's actions open as a hover card with their status, not a context menu.

  - **A card on a person** wherever `personActions` gives them any, on the map and in the list alike: their photo or initials, their name, their status as the map draws it (the dot, the label, the custom status with its emoji, and "in a call" or "sharing their screen" where the presence says so), and the host's actions as buttons, a disabled one visible with its reason. It opens after a moment's hover, at once on keyboard focus (Tab walks into the buttons, Escape closes it and gives focus back), and on a tap; an avatar's `onClick` keeps precedence over the tap, and then a long press opens the card. One card at a time; the pointer leaving both the avatar and the card closes it after a short grace. It is a non-modal `dialog` named after the person, the avatar says `aria-haspopup="dialog"`, and nothing is announced: it is you looking at somebody, not something happening to you.
  - **No menu on a person any more.** Right-click, a long press, ContextMenu and Shift+F10 on an avatar open nothing, the browser's own context menu is left alone, and the list view no longer draws a "More actions" button beside a person. A room keeps its menu, its bar's buttons and the list's button exactly as before. `OfficeMapProps.personActions` and `PersonAvatarProps.actions` keep their shape; they now fill the card.

## 0.4.0

### Minor Changes

- [#52](https://github.com/UnityEvolv/ofis-kit/pull/52) [`11c6880`](https://github.com/UnityEvolv/ofis-kit/commit/11c68803d416233c0294b28cd4a3e2da1b4f6b9e) Thanks [@nvamsiram](https://github.com/nvamsiram)! - A host can put its own actions on a person and on a room — message them, pin them, reserve it — and the engine offers them without knowing what any of them does.

  - **`HostAction`**: `{ id, label, disabled?, onSelect() }`, where `disabled` is the reason it cannot be used right now, shown as the item's hint and read as its description.
  - **`personActions(person, roomId)`** and **`roomActions(room)`** on `OfficeMap` and `RoomListView`. On the map, a right-click, a long press on touch (about half a second, cancelled by movement) or the ContextMenu key and Shift+F10 on an avatar or a room open a menu of them, anchored to the avatar or the room; an avatar's `onClick` keeps doing what it did. In the list every person and every room gets a visible "More actions" button that opens the same menu, with the same keys on the row, so the list offers everything the map does. The menu is the kit's: `menu` of `menuitem`s, arrow keys, Home and End, Escape and click outside to close, focus back to what opened it, and its opening said through the `Announcer`. None, or an empty list, and nothing opens and the browser's own context menu is left alone. The free office passes none.
  - **`actions` on `RoomBar`** draws them as secondary buttons after the bar's own controls, a disabled one visible with its reason in the message row like Join; `OfficeMap` and `RoomListView` pass `roomActions(room)` into every bar. Not on a narrow bar, where Join is the one thing that must fit; the room's menu carries them at every width.
  - **`actions` on `PersonAvatar`**, for a host drawing avatars itself.

### Patch Changes

- Updated dependencies []:
  - @unityevolv/ofiskit-realtime-client@0.2.2

## 0.3.0

### Minor Changes

- [#50](https://github.com/UnityEvolv/ofis-kit/pull/50) [`913a648`](https://github.com/UnityEvolv/ofis-kit/commit/913a648d404ae2eca86892a735d356e22fa3ad35) Thanks [@nvamsiram](https://github.com/nvamsiram)! - A fourth room type that hosts calls, `conference`, for an all-hands or a town hall where a few present and most listen.

  - **`RoomType` gains `'conference'`**, and `ROOM_TYPES` lists it. It hosts a call (`hostsCalls('conference')` is true) and is not required: a new template is still seeded with reception, a break room and one workspace. `addRoom` can add one, and the validator accepts it.
  - **A conference room cannot be locked.** New `UNLOCKABLE_ROOM_TYPES` and `isLockable(type)` in the template package say so; the engine's `lock` asks `isLockable` and refuses with the existing `room.not_lockable`, and since a conference room is never locked, a knock on it gets the existing `knock.not_locked`. Who may speak in the room is left to the host's identity adapter and the provider's tokens; raising a hand is the existing `call:hand`.
  - **The room bar** offers no Lock in a conference room and marks it with the kit's `users` icon; the office map names it "conference room" to a screen reader.
  - **The builder's room inspector** offers Conference as a type, and a new room is numbered among every room that hosts a call.

### Patch Changes

- Updated dependencies [[`913a648`](https://github.com/UnityEvolv/ofis-kit/commit/913a648d404ae2eca86892a735d356e22fa3ad35)]:
  - @unityevolv/ofiskit-template@0.2.0
  - @unityevolv/ofiskit-realtime-client@0.2.1

## 0.2.0

### Minor Changes

- [#47](https://github.com/UnityEvolv/ofis-kit/pull/47) [`e1f1bf6`](https://github.com/UnityEvolv/ofis-kit/commit/e1f1bf619493ddbcc22095a8db70ec6ff88ae606) Thanks [@nvamsiram](https://github.com/nvamsiram)! - The map takes a `decoration`: a transparent picture drawn over the office’s edges, beneath rooms and avatars, that ignores the pointer. For festival frames and the like; the host chooses which and when.

### Patch Changes

- Updated dependencies [[`6f80abc`](https://github.com/UnityEvolv/ofis-kit/commit/6f80abca2692765015a373bea95c2f94d6c18718)]:
  - @unityevolv/ofiskit-realtime-client@0.2.0

## 0.1.3

### Patch Changes

- [#45](https://github.com/UnityEvolv/ofis-kit/pull/45) [`21f4178`](https://github.com/UnityEvolv/ofis-kit/commit/21f417835516f266d428f87452054d9b4715fc3e) Thanks [@nvamsiram](https://github.com/nvamsiram)! - A host can add a line under a room's bar, such as a meeting booked in the room soon.

  - **`notice` on `RoomBar`**, and **`noticeOf(room)`** on `OfficeMap` and `RoomListView`. It shows in the bar's message row only when nothing more urgent does: a reason you cannot go in, or a full call, comes first. The free office passes none.

- Updated dependencies [[`05ce390`](https://github.com/UnityEvolv/ofis-kit/commit/05ce3905681f950dd97b492634ec62a21c556d37)]:
  - @unityevolv/ofiskit-presence-store@0.1.1
  - @unityevolv/ofiskit-realtime-client@0.1.3

## 0.1.2

### Patch Changes

- Updated dependencies [[`30dab19`](https://github.com/UnityEvolv/ofis-kit/commit/30dab1944e4d85bda867b25c6651daff17cc73fe)]:
  - @unityevolv/ofiskit-realtime-client@0.1.2

## 0.1.1

### Patch Changes

- Updated dependencies [[`e6bf057`](https://github.com/UnityEvolv/ofis-kit/commit/e6bf057c30457f53d7bacc5023fcbff50b082a16)]:
  - @unityevolv/ofiskit-realtime-client@0.1.1
