# ha-countdown-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-countdown-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-countdown-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-countdown-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-countdown-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-countdown-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-countdown-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-countdown-card)](https://github.com/juju35/ha-countdown-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-countdown-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/icon.svg" alt="Countdown Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-countdown-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/google.png" alt="Google Calendar" height="24">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/caldav.png" alt="CalDAV" height="36">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/anniversaries.png" alt="Anniversaries" height="36">
</p>

A Lovelace card that **counts down** to birthdays, holidays and trips: the days left, the age reached and an illustration for each kind of event.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-countdown-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Countdown](#screenshots) | `custom:countdown-card` | The next birthdays, holidays and trips, with the days left, the age reached and an illustration for each kind. |
| [Countdown mini](#countdown-mini) | `custom:countdown-mini-card` | The next event and its days left on two lines, with a zoom to the full card. |

| In 3 days | Today |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-soon.png" alt="In 3 days" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-today.png" alt="Today" width="400"> |

## Features

- **The next event in big**: its picture by type (a cake, a beach, a plane, a present), the days left, its name with the age reached or the years, and its date (with its last day for an event of several days)
- **A trip has its boarding pass**: the days before departure, the return and the length; the weather of its days from a weather entity of the destination, and the packing list from a to-do list, ticked off in the card. The list opens a week before the departure, shows what is missing, and folds to one line once everything is packed
- **Coming up**: the next ones with their date, the age, the years or how many days they last, and a pill with the days left
- **Every kind of source**: calendars, Anniversaries sensors, date helpers, timestamp sensors, and a list of events in the card's config (yearly or not)
- **Types found in the name** when not given — *birthday*, *holiday*, *trip*, *anniversary* — in the 22 languages of the card (*anniversaire de mariage* is a wedding anniversary, *anniversaire* a birthday)
- **Illustrated header**: bunting, a calendar page showing the next event's day, a present and two balloons that sway; confetti fall on the day itself; the dark theme darkens the room
- **Mini card**: two lines — the title with when, then the event's name and the age reached — and its calendar page with the month in the event's colour; its zoom button opens the full card in place
- **Tap an event** from an entity to open its details
- Visual editor for both cards, light and dark themes, 22 languages, no external dependency

## Supported integrations

The card reads the events of any calendar, date helpers and date sensors. Among them:

| | Integration | What the cards show |
|:---:|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/home_assistant.png" alt="" height="16"> | [Local Calendar](https://www.home-assistant.io/integrations/local_calendar/) (built in) | Events stored in Home Assistant |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/google.png" alt="Google Calendar" height="16"> | [Google Calendar](https://www.home-assistant.io/integrations/google/) (built in) | Google calendars |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/caldav.png" alt="CalDAV" height="16"> | [CalDAV](https://www.home-assistant.io/integrations/caldav/) (built in) | iCloud, Nextcloud and other CalDAV calendars |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/anniversaries.png" alt="Anniversaries" height="16"> | [Anniversaries](https://github.com/pinkywafer/Anniversaries) (Marketplace) | Birthdays and anniversaries with the years |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/home_assistant.png" alt="" height="16"> | [Weather](https://www.home-assistant.io/integrations/weather/) (built in) | The forecast of a trip's days, from any weather entity with a daily or twice-daily forecast |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/home_assistant.png" alt="" height="16"> | [To-do lists](https://www.home-assistant.io/integrations/todo/) (built in) | The packing list of a trip |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/images/home_assistant.png" alt="" height="16"> | [Date helpers](https://www.home-assistant.io/integrations/input_datetime/) (built in) | `input_datetime` helpers and `timestamp` sensors |

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-countdown-card&category=plugin)

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-countdown-card` — Type: **Dashboard**
3. Open **Countdown Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers the dashboard resource for you: `/local/community/ha-countdown-card/ha-countdown-card.js`.

### Manual

1. Download `ha-countdown-card.js` and the `ha-countdown-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-countdown-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → Resources** → Add resource:
   - URL: `/local/ha-countdown-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

Every option is in the visual editor but `birth_years` (YAML only); `events`, a list, is written as YAML in its advanced section. In YAML:

```yaml
type: custom:countdown-card
calendars:
  - calendar.family
entities:
  - sensor.sam_birthday
  - input_datetime.trip

# Events written in the card: a date with its year (yearly for a birthday or an anniversary), or MM-DD for every year
type: custom:countdown-card
events:
  - name: Sam's birthday
    date: 2017-11-25
  - name: Wedding anniversary
    date: 2014-01-19
  - name: Trip to the coast
    date: 2027-01-02
    end: 2027-01-05
    type: trip
  - name: New Year's Eve
    date: 12-31
    type: event

# A trip with the weather of its destination and its packing list
type: custom:countdown-card
trip_weather: weather.lisbon
trip_packing: todo.suitcase
events:
  - name: Weekend in Lisbon
    date: 2027-01-02
    end: 2027-01-05
    type: trip

# The age at a calendar birthday whose title cannot hold the year (Google's contacts birthdays)
type: custom:countdown-card
calendars:
  - calendar.birthdays
birth_years:
  Sam: 2017
  Alex: 1985

# Two lines on a phone dashboard
type: custom:countdown-mini-card
calendars:
  - calendar.family
```

| Option | Type | Default | Description |
|---|---|---|---|
| `title` | string | `Countdown` | Both: card title |
| `show_title` | boolean | `true` | Both: show the title |
| `show_subtitle` | boolean | `true` | Today's date under the title (the event's own date and days left are in big under the header) |
| `navigation_path` | string | | Both: a tap on the header opens this dashboard path |
| `calendars` | list | | Both: calendars whose events over the next `days_ahead` days are counted down |
| `entities` | list | the Anniversaries sensors, when nothing else is set | Both: date helpers, `timestamp` sensors, Anniversaries sensors |
| `events` | list | | Both, as YAML (in the editor's advanced section too): events written in the card — `name`, `date` (`YYYY-MM-DD` or `MM-DD`), `type` (`birthday`, `holiday`, `trip`, `anniversary`, `event`; else found in the name), `yearly` (default: a birthday, an anniversary or a date without a year), `end` (the last day), `icon`, and for a trip its own `weather` and `packing` entities |
| `trip_weather` | string | | Both: a `weather` entity of the destination, for the forecast of the next trip's days |
| `trip_packing` | string | | Both: a `todo` list ticked off before the next trip |
| `birth_years` | map | | Both, YAML only: a name and its first year (`Sam: 2017`), for the age at a birthday or the years of an anniversary whose source gives no year — a key matches the event's name as whole words (*Sam* in *Sam's birthday*, not in *Samuel's birthday*), the longest first; a year the source gives wins |
| `days_ahead` | number | `365` | Both: how far to look for events (1 to 1500; calendars are asked for 400 days at most) |
| `max_items` | number | `4` | Both: the next event and those coming up |
| `illustration` | boolean | `true` | Both: the illustrated header (`false`: the classic header) |
| `illustration_theme` | string | `auto` | Both: `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `animations` | boolean | `true` | Both: the balloons and the confetti. `false` stops everything that moves in this card, its transitions too |
| `zoom` | boolean | `true` | Mini card: the zoom button |
| `language` | string | Home Assistant's | Advanced: one of the [languages](#translations) |

## Screenshots

| In 3 days | Today | Later |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-soon.png" alt="In 3 days" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-today.png" alt="Today" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-later.png" alt="Later" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-soon-dark.png" alt="In 3 days, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-today-dark.png" alt="Today, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-later-dark.png" alt="Later, dark" width="400"> |

| Nothing coming up | Narrow |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-none.png" alt="Nothing coming up" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-narrow.png" alt="Narrow" width="300"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-none-dark.png" alt="Nothing coming up, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-narrow-dark.png" alt="Narrow, dark" width="300"> |

| Trip | Everything packed | Two weeks before |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-trip.png" alt="Trip" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-packed.png" alt="Everything packed" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-far.png" alt="Two weeks before" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-trip-dark.png" alt="Trip, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-packed-dark.png" alt="Everything packed, dark" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-far-dark.png" alt="Two weeks before, dark" width="400"> |

**Balloons animation**: the balloons sway every day (still with `animations: false`, or when the system asks for reduced motion).

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-soon.gif" alt="Balloons animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-soon-dark.gif" alt="Balloons animation, dark" width="400"> |

**Confetti animation**: on the day itself, confetti fall over the party.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-today.gif" alt="Confetti animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-today-dark.gif" alt="Confetti animation, dark" width="400"> |

### Countdown mini

| In 3 days | Today | Zoomed in |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-mini-soon.png" alt="Mini, in 3 days" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-mini-today.png" alt="Mini, today" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-mini-zoom.png" alt="Mini, zoomed in" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-mini-soon-dark.png" alt="Mini, in 3 days, dark" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-mini-today-dark.png" alt="Mini, today, dark" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-mini-zoom-dark.png" alt="Mini, zoomed in, dark" width="400"> |

| Trip | Trip, dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-mini-trip.png" alt="Mini, trip" width="320"> | <img src="https://raw.githubusercontent.com/juju35/ha-countdown-card/main/screenshots/cd-mini-trip-dark.png" alt="Mini, trip, dark" width="320"> |

## How it works

- **Calendars**: their events from today to `days_ahead` days ahead (400 at most), through Home Assistant's calendar API, fetched at first, every 30 minutes and at each new day; an all-day event's end is the day before its end date, and an event of several days that has started counts as today; a birthday or an anniversary shows the age or the years when its first year is in brackets in its title (*Sam's birthday (1990)*, the year left out of the name shown) or in its description (in brackets, or the year alone), else from `birth_years`
- **Anniversaries**: the sensor's `next_date` (else its `date` this year or next) and `years_at_next_anniversary`
- **Date helpers and `timestamp` sensors**: their date; a birthday or an anniversary (by its name) comes back every year with the years since its first year
- **`events`**: as written; yearly by default for a birthday, an anniversary or a date without a year; a 29 February comes on the 28th in the years without one, and a day the month does not have (*02-30*) is ignored
- **Type**: `type` when given, else the name: a wedding first, then *anniversary*, *birthday*, *holiday*, *trip* in the 22 languages, else *event*
- **Days**: whole days between local midnights (a daylight saving change never counts)
- **Header icon**: in the event's colour today and in the coming week, grey further off
- **Refresh**: the card redraws on each change of its entities; the calendars are fetched again every 30 minutes and at each new day
- **Trip**: the next event of type *trip* with a last day, a weather entity or a packing list shows as a boarding pass; the forecast and the list are followed live while the card is on the page, and only the forecast of the trip's own days is shown (*Weather to come* until the weather service covers them)
- **Actions**: ticking an item of the packing list calls `todo.update_item`; nothing else is changed

## Development

```bash
npm install
npm run build        # stamps the version of package.json into dist/ha-countdown-card.js
npm run check        # builds and checks the bundle (run in CI)
npm test             # unit tests
npm run screenshots  # renders the cards with mock events into screenshots/ (and the GIFs, needs ffmpeg)
```

The source is split into ES modules under `src/shared/` (entry `src/shared/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built files to the release, which is where the Marketplace installs them from.

### Releasing

1. Bump `version` in `package.json`
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-countdown-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog section as notes, and attaches `ha-countdown-card.js` and its translation files

## Translations

The card auto-detects the language from your Home Assistant settings. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-countdown-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
