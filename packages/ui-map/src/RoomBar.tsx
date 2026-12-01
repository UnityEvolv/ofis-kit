import { Button, Icon } from '@unityevolv/unitykit'
import type { ReactNode } from 'react'
import type { RoomCall } from '@unityevolv/ofiskit-realtime-client'
import type { Room } from '@unityevolv/ofiskit-template'
import { hostsCalls, isLockable } from '@unityevolv/ofiskit-template'

import { MoreActionsButton } from './HostActions.js'
import type { HostAction } from './HostActions.js'

/**
 * The bar on a room: its name, what is happening in it, and what you can do.
 *
 * Two rows. The action row carries the name, the occupancy, the lock state and
 * the controls. The message row underneath explains why a control is disabled,
 * and is collapsed entirely when there is nothing to say, so an ordinary open room
 * does not carry a blank line.
 *
 * Controls that cannot be used are **disabled and visible, never hidden**. A
 * person needs to know that joining is a thing that exists and why they cannot do
 * it right now; a control that vanishes teaches them nothing. The server refuses
 * the same action independently, so the disabled state is a convenience and never
 * the control.
 */

export interface RoomBarProps {
  room: Room
  occupancy: number
  /** Null when the office does not cap rooms, which the free office never does. */
  capacity: number | null
  locked: boolean
  inside: boolean
  /**
   * The call happening in this room, if there is one.
   *
   * Null in reception and the break room always, because neither hosts a call —
   * and null in an ordinary room where nobody has started one yet. A room with a
   * call in it is the single most useful thing on this bar: it is the difference
   * between walking in on a conversation and joining one.
   */
  call?: RoomCall | null
  /** The identity adapter's answer, when the host has one. Never invented here. */
  forbiddenReason?: string | null
  /**
   * A line the host adds under the bar, such as a meeting booked in the room
   * soon. Shown only when nothing more urgent is: a reason you cannot go in
   * outranks a note about later.
   */
  notice?: string | null
  /**
   * The host's actions on this room, drawn as buttons after the bar's own
   * controls: a Reserve the engine does not have to understand. A disabled one
   * stays visible with its reason in the message row, like Join does. Not on a
   * narrow bar, where the room's own action is the one thing that must fit; the
   * room's menu carries them everywhere.
   */
  actions?: readonly HostAction[] | null
  /**
   * Draw the room's menu button on the bar when an action is `menuOnly`. The
   * map asks for it; the list does not, since its card has the button already.
   * Must sit inside the room's `ActionTarget`, whose menu it opens.
   */
  menuButton?: boolean
  /** How wide the room is on screen, which decides how much the bar can show. */
  width: number
  /**
   * Keep the room-type icon on a narrow bar. The list view asks for it on
   * reception and the break room, whose half-width cards are narrow on a phone
   * but are not a room rectangle on a picture: the icon is what says which of
   * the two shared rooms a card is, whatever somebody named it.
   */
  keepTypeIcon?: boolean
  /**
   * Put the controls on a row of their own along the bottom, and leave the top
   * row to the room's name and what is happening in it. The list view asks for
   * it on a phone's width: a heading shared with Join, a padlock and a menu
   * left a few letters of the name, and the buttons sat at the top of the
   * card, the far end from the thumb. `children` then sit between the two
   * rows (the people in the room) and `end` closes the controls row (the
   * card's menu button).
   */
  below?: boolean
  children?: ReactNode
  end?: ReactNode
  onJoin(): void
  onKnock(): void
  onLock(): void
  onUnlock(): void
}

/** Below this, the bar shows icons only and the name is truncated. */
const COMPACT_BELOW = 190
/**
 * Below this there is room for the name and the action and nothing else.
 *
 * A room this narrow is a room on a phone's map, where a bar is about 65 to 90
 * pixels wide. The name at its two-character minimum, the gaps and a worded Join
 * come to about 62, so a call badge beside them — even as a bare icon — would push
 * Join off the bar's clipped edge.
 */
const TINY_BELOW = 110

interface Action {
  key: string
  label: string
  /**
   * Set for the buttons that are an icon and nothing else: Lock and Unlock.
   *
   * A padlock says lock and unlock better than the words do, and the words are
   * still the button's accessible name. The padlock drawn is the door as it
   * stands, not what pressing does: open on an open room, closed on a locked
   * one. Drawn the other way, the room you had just walked into showed a closed
   * padlock, and the lock looked as if it had come along with you. Join and
   * Knock stay words at every width:
   * they are what somebody outside the room came to the bar to do, and a word is
   * what they look for.
   */
  icon?: 'lock' | 'unlock'
  onClick(): void
  disabled: boolean
  /** Why it is disabled, shown in the message row. */
  reason?: string
  /**
   * Join is the one primary action. Knocking, locking and unlocking are secondary:
   * they are about the door rather than about going through it, and a bar of
   * equally loud buttons is a bar with no answer to "what do I press".
   */
  variant: 'primary' | 'secondary'
}

export function RoomBar(props: RoomBarProps) {
  const { room, occupancy, capacity, locked, inside, forbiddenReason, width } = props
  // With the controls on a row of their own the top row has the name and the
  // room's state to itself, and nothing on it has to give way.
  const below = props.below === true
  const compact = !below && width < COMPACT_BELOW
  const tiny = !below && width < TINY_BELOW

  const full = capacity !== null && occupancy >= capacity
  // Asked of the template rather than inferred from calls: a conference room has
  // a call and still no lock, and a button the server refuses is worse than none.
  const lockable = isLockable(room.type)

  /*
   * The call, and whether there is a seat left in it.
   *
   * Two different fullnesses live on this bar and they are not the same thing: the
   * room can have space for ten more people while the call in it has none, because
   * the cap on the call is the provider's and the cap on the room is the office's.
   * Saying "full" without saying which would send somebody away from a room they
   * could have walked into.
   */
  const call = hostsCalls(room.type) ? (props.call ?? null) : null
  const callFull = call !== null && call.participants.length >= call.limit

  const actions: Action[] = []

  if (!inside) {
    if (locked) {
      actions.push({
        key: 'knock',
        label: 'Knock',
        onClick: props.onKnock,
        disabled: Boolean(forbiddenReason),
        ...(forbiddenReason ? { reason: forbiddenReason } : {}),
        variant: 'secondary',
      })
    } else {
      // The adapter's reason wins over the room being full: "you are a guest" is
      // more useful than "it is full", because one of them will still be true in
      // ten minutes.
      const reason = forbiddenReason ?? (full ? `${room.name} is full.` : undefined)
      actions.push({
        key: 'join',
        label: 'Join',
        onClick: props.onJoin,
        disabled: Boolean(reason),
        ...(reason ? { reason } : {}),
        variant: 'primary',
      })
    }
  } else if (lockable) {
    actions.push(
      locked
        ? {
            key: 'unlock',
            label: 'Unlock',
            icon: 'lock',
            onClick: props.onUnlock,
            disabled: false,
            variant: 'secondary',
          }
        : {
            key: 'lock',
            label: 'Lock',
            icon: 'unlock',
            onClick: props.onLock,
            disabled: false,
            variant: 'secondary',
          },
    )
  }

  /*
   * The host's actions, after the bar's own and in the same clothes.
   *
   * Secondary like Knock and Lock: whatever a host adds is about the room, and
   * Join stays the one answer to "what do I press". Dropped on a narrow bar,
   * where a worded button beside Join would push Join off the edge; the room's
   * menu offers the same actions at every width.
   */
  const hostActions = compact ? [] : (props.actions ?? []).filter((action) => !action.menuOnly)
  // Something the host keeps to the menu, on a bar asked to carry the menu's
  // button: without it that action would be behind a right-click alone. Not on a
  // narrow bar, like everything else that is not the room's own action.
  const menuButton =
    !compact && props.menuButton === true && (props.actions ?? []).some((one) => one.menuOnly)
  const hostReason = (action: HostAction) =>
    action.disabled !== undefined && action.disabled !== null ? action.disabled : null

  // One message at a time. Two stacked reasons is a paragraph on a room bar, and
  // the first one is the one stopping you. A full call comes after any disabled
  // control's reason, because it stops you doing less: you can still go in and
  // listen.
  const message =
    actions.find((action) => action.disabled)?.reason ??
    hostActions.map(hostReason).find((reason) => reason) ??
    (callFull ? `The call in ${room.name} is full. You can still go in.` : null) ??
    props.notice ??
    null

  // A conference room gets the kit's group icon: it is the room the whole office
  // gathers in, and that is what somebody scanning the map needs to tell apart
  // from an ordinary room with a call in it.
  const typeIcon =
    room.type === 'reception'
      ? 'reception'
      : room.type === 'break'
        ? 'break-room'
        : room.type === 'conference'
          ? 'users'
          : 'office'

  const controls = (
    <>
      {actions.map((action) => {
        const shared = {
          // On a row of their own they are what a thumb presses: a size up.
          size: below ? ('sm' as const) : ('xs' as const),
          variant: action.variant,
          // Tighter on a narrow bar, where a worded button has nothing to shrink
          // to: the utility beats the kit's own padding, which lives in the
          // component layer below it.
          className: compact && !action.icon ? 'shrink-0 px-1' : 'shrink-0',
          onClick: action.onClick,
          disabled: action.disabled,
          ...(action.disabled && action.reason ? { 'aria-describedby': `${room.id}-why` } : {}),
        }

        /*
          Lock and Unlock are a padlock at every width, with the word as their
          accessible name. Join and Knock are words at every width, with less
          padding around them on a narrow bar. What gives way instead is
          everything else: the head count, the room-type icon and the lock icon on
          a narrow bar, the call badge's count and then the badge itself on the
          tiniest — and the name truncates to its first letters, or on the very
          tiniest to nothing, because the room's action is never the thing that
          goes.
        */
        return action.icon ? (
          <Button key={action.key} {...shared} icon={action.icon} aria-label={action.label} />
        ) : (
          <Button key={action.key} {...shared}>
            {action.label}
          </Button>
        )
      })}

      {hostActions.map((action) => {
        const reason = hostReason(action)
        const disabled = reason !== null
        return (
          <Button
            key={action.id}
            size={below ? 'sm' : 'xs'}
            variant="secondary"
            className="shrink-0"
            onClick={action.onSelect}
            disabled={disabled}
            // Described by the message row only while the row is saying this
            // reason and not another control's.
            {...(disabled && reason && message === reason
              ? { 'aria-describedby': `${room.id}-why` }
              : {})}
          >
            {action.label}
          </Button>
        )
      })}

      {menuButton && <MoreActionsButton label={`More actions for ${room.name}`} />}
    </>
  )

  return (
    <div
      // Translucent enough for the room's picture to show through, which is what
      // ties the bar to the room it sits on. The blur is what keeps it readable over
      // any picture: the surface still carries the contrast, never the image.
      // With the controls below it is a card's whole content, people and all:
      // the card is its surface, and nothing of a person's may be clipped.
      className={
        below
          ? 'pointer-events-auto flex w-full flex-1 flex-col text-base-content'
          : 'pointer-events-auto flex w-full flex-col overflow-hidden rounded-md bg-base-100/50 text-base-content shadow backdrop-blur-sm'
      }
      data-testid={`room-bar-${room.id}`}
    >
      <div className="flex min-w-0 items-center gap-1.5 px-1.5 py-1">
        {/*
          Reception and the break room are marked as what they are: one is where
          you arrive, the other is where you go when you are stepping away, and
          neither is obvious from a name somebody chose. A conference room is
          marked for the same reason: it is where the whole office gathers.
        */}
        {/*
          Not on a narrow bar, and neither is the head count below: in a room a few
          centimetres wide on a phone's map they took the width the name and Join
          needed, and the name was squeezed to nothing while Join ran off the edge.
          The name still says which room it is, and the count is in the room's own
          accessible name.
        */}
        <span
          className={[
            'shrink-0 text-base-content/70',
            compact && !props.keepTypeIcon ? 'hidden' : '',
          ].join(' ')}
          data-testid="room-type-icon"
        >
          <Icon
            name={typeIcon}
            size="xs"
            title={
              room.type === 'break'
                ? 'Break room — where you go when you are stepping away'
                : room.type === 'reception'
                  ? 'Reception — where you arrive'
                  : room.type === 'conference'
                    ? 'Conference room — where the whole office gathers'
                    : undefined
            }
          />
        </span>

        {/*
          The name never wraps and never overflows its room: it truncates, and the
          full name is available on hover and to a screen reader.
        */}
        <span
          className={['flex-1 truncate text-xs font-medium', tiny ? 'min-w-0' : 'min-w-[2ch]'].join(
            ' ',
          )}
          title={room.name}
        >
          {room.name}
        </span>

        {/*
          A call in progress, visible from outside the room.

          Everything about it is in one accessible name rather than in the parts:
          an icon and "3/4" read out separately are two fragments nobody can
          assemble, and the whole question somebody is asking is "is there a
          conversation in there, and is there room in it".
        */}
        {/*
          On a narrow bar the count goes and the microphone stays; on the tiniest
          it goes altogether, because the one thing a bar must always show is its
          action. Nothing is lost for a screen reader either way: the room's own
          name already says there is a call in it and how many people.
        */}
        {call && !tiny && (
          <span
            role="img"
            aria-label={`Call with ${call.participants.length} ${
              call.participants.length === 1 ? 'person' : 'people'
            }${callFull ? ', full' : ''}`}
            data-testid={`room-call-${room.id}`}
            className={[
              'inline-flex shrink-0 items-center gap-0.5 rounded px-1 py-px text-[10px] font-medium tabular-nums',
              callFull ? 'bg-base-200 text-base-content/70' : 'bg-primary/15 text-primary',
            ].join(' ')}
          >
            <Icon name="mic" size="xs" />
            {!compact && (
              <span aria-hidden="true">
                {call.participants.length}/{call.limit}
              </span>
            )}
          </span>
        )}

        {/*
          The door as it stands, on every room that has one, for everybody: open
          or closed. The padlock is the room's, so it is on the room whoever
          looks. Drawn only on the room you were in, it turned up wherever you
          walked and nobody else saw it, and read as something you carried.
          Somebody inside gets the same padlock as a button, below; from outside
          it is the state alone. Not on a narrow bar, where Join or Knock beside
          it already says which it is.
        */}
        {lockable && !compact && !inside && (
          <span className="shrink-0 text-base-content/70" data-testid={`room-door-${room.id}`}>
            {locked ? (
              <Icon name="lock" size="xs" title={`${room.name} is locked`} />
            ) : (
              <Icon name="unlock" size="xs" title={`${room.name} is not locked`} />
            )}
          </span>
        )}

        {!compact && (
          <span className="shrink-0 text-[10px] tabular-nums text-base-content/60">
            {capacity === null ? occupancy : `${occupancy}/${capacity}`}
          </span>
        )}

        {!below && controls}
      </div>

      {below && props.children}
      {below && (
        <div
          className="mt-auto flex min-w-0 flex-wrap items-center justify-end gap-1.5 px-1.5 pb-1 pt-2"
          data-testid={`room-controls-${room.id}`}
        >
          {controls}
          {props.end}
        </div>
      )}

      {/*
        Collapsed to nothing when there is nothing to say. An empty row here would
        put a blank line under every open room in the office.
      */}
      {message && (
        <p
          id={`${room.id}-why`}
          className="border-t border-base-300 bg-base-200/70 px-1.5 py-0.5 text-[10px] leading-snug text-base-content/75"
        >
          {message}
        </p>
      )}
    </div>
  )
}
