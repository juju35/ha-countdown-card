# Changelog

## 1.4.2 - 2027-01-01

### Fixes
- **`animations: false`** stops everything that moves in the card: its transitions too, and what still moved outside the illustrated header. Its states and its buttons stay.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.4.1 - 2026-12-27

### Fixes
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.4.0 - 2026-12-26

### Features
- **A trip has its boarding pass**: when the next event is a trip with a last day (`end`), a weather entity or a packing list, the card shows the days before departure, the return and the length.
- **The weather of the trip** (`trip_weather`, or `weather` on an event): the forecast of the destination for the days of the trip, and the temperature on arrival.
- **The packing list** (`trip_packing`, or `packing` on an event): a to-do list ticked off in the card. It opens a week before the departure, shows what is missing, and folds to one line once everything is packed.
- Mini card: the weather on arrival and what is left to pack, under the banner.

## 1.3.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.

## 1.3.0 - 2026-12-22

### Features
- The illustrated header takes the setting of the next event: a birthday table with its cake, balloons and bunting, the beach for the holidays, a departure hall with a plane taking off for a trip, a table for two for an anniversary, a stage for any other event.
- The calendar page also shows the month; on the day itself, confetti fall over the picture, whatever the event.
- The mini card shows the same setting behind its calendar page.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.2.3 - 2026-12-13

### Fixes
- Mini card: `illustration: false` now applies to the collapsed view too. Only the expanded view honoured it: the collapsed card kept the illustrated header. It now shows the plain compact header — the event's icon, the title, when it is and the line with its name and age — and the zoom button works as before.

## 1.2.2 - 2026-12-10

### Fixes
- Translations: a card drawn while its language file was loading is redrawn in that language once it is in, even when it is not on the page then (masonry view, a view kept in cache, a cold start of the Home Assistant app), as is its visual editor. A language file that fails to load is fetched again a few times, and the language picked in Home Assistant is fetched at once, before the cards are drawn.

## 1.2.1 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.
- Status pill: a title or a label cut by less than a pixel is now seen — their whole widths are measured from their text (fractional), not from the whole-pixel scroll and client widths.

## 1.2.0 - 2026-12-08

### Features
- `birth_years` option (YAML): a name and its first year (`Sam: 1990`), for the age at a birthday or the years of an anniversary whose source gives no year — such as Google's contacts birthdays, whose titles cannot be edited. A key matches the event's name as whole words, the longest first; a year the source gives wins (#18).

## 1.1.0 - 2026-12-08

### Features
- Calendars: a birthday or an anniversary shows the age reached or the years when its first year is in brackets in its title (*Sam's birthday (1990)*, the year left out of the name shown) or in its description (in brackets, or the year alone) (#18).

## 1.0.5 - 2026-11-27

### Fixes
- Tiles have the 10 px corner radius shared by the ha-* cards.

## 1.0.4 - 2026-11-26

### Fixes
- Full card: the header no longer repeats what the big event under it shows. The status pill (*In 3 days*) is gone, and the subtitle is today's date instead of the event's date (none on the event's day).
- Mini card: it reads on two lines. The event's name and the age reached are one line of text instead of two chips, and the status pill stays on the title row instead of a third line (the calendar page keeps only the room it needs).
- Icons are centred in their badges and in the zoom / collapse button. Home Assistant's `<ha-icon>` is inline, so it sat on a line of text, a few pixels off; the cards now lay it out as a box of the icon's size.

## 1.0.3 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/shared/` (entry `src/shared/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.0.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.0.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.0.0 - 2026-11-22

### Features
- First release: `countdown-card` and `countdown-mini-card`. The next event in big — its picture, the days left, the age reached or the years, its date — then those coming up with their days; the mini card shows when and its calendar page. Events from calendars, Anniversaries sensors, date helpers, timestamp sensors and an `events` list (yearly or not); the type (birthday, holiday, trip, anniversary) found in the name when not given; an illustrated header with bunting, a present and balloons, confetti on the day.
