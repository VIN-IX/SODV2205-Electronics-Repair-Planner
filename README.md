# Electronics Repair Planner

**SODV2205 · Mobile Application Development · Chinonso Vincent Unegbu**

A repair can come to a stop over one missing screwdriver. This React Native app lets someone check the time, difficulty, tools and part options for a repair before opening a controller, phone or laptop.

## Run the app

Use Node.js 24 LTS, npm and an internet connection. Open a terminal in the folder containing `package.json`.

```sh
npm ci
npm start
```

Open the QR code in Expo Go for SDK 58 on the same Wi-Fi network. On Android, scan inside Expo Go. For a browser preview, run `npm run web` instead. The preview uses the included Metro configuration, so keep the development server running.

## Try a repair

1. Search for **Joy-Con joystick** or use one of the search shortcuts.
2. Open **Left Joy-Con Joystick Replacement**. Check the photo and title before choosing a guide.
3. Mark the tools you have. Switch to **Still needed** to see the remaining list. Tap **All** to change a selection.
4. Use the arrows to view tool and part options. Some listings are alternatives. Confirm that you have the compatible parts once, then open the original guide for the full procedure and warnings.
5. If a supplier quotes a price in US dollars, expand **Check a US price** for a Canadian estimate before shipping and tax.

Go back and select the other controller. Each guide keeps its own checks until the current session ends.

| Search | Matching repairs | Repair checklist |
| --- | --- | --- |
| ![Device search](docs/screens/Search.png) | ![iFixit results](docs/screens/Results.png) | ![Supplies checked](docs/screens/Checklist.png) |

## Live data

- **[iFixit API](https://www.ifixit.com/api-docs)** supplies guide matches through `GET /api/2.0/suggest/{query}?doctypes=guide` and individual guides through `GET /api/2.0/guides/{guideid}`. Axios handles both requests with async and await.
- **Public guide access** handles the [change to anonymous API access](https://www.ifixit.com/News/120847/announcing-api-upgrades-what-can-you-build-with-ifixit). If the API requires a key or is unavailable, the app requests iFixit’s published English guide index and reads the inventory on the selected public guide pages. The source appears on screen. The first index search can take a few seconds and downloads about 9 MB. The index and previews stay in memory for the session. This path depends on the public page layout.
- **Optional account access** is available through the key icon on Search. Enter a [read-only iFixit key](https://www.ifixit.com/User/api_keys) for the current session. No key is packaged with the app. Use **Continue without a key** to clear a key.
- **[Frankfurter](https://api.frankfurter.dev/v2/rate/USD/CAD)** provides the latest available USD to CAD exchange rate and its date. If this request fails, the checklist remains available.

The app has no local repair dataset, database or persistent storage. The three shortcuts submit search terms. The web preview uses a read-only Metro route for the public XML and guide pages because browsers enforce cross-origin restrictions. The native app requests them directly.

## Code and verification

- `App.js` sets up the React Navigation stack and holds selections by guide ID.
- `src/screens` contains Search, Matching repairs and Repair checklist. The results screen uses FlatList.
- `src/components` contains the shared buttons, headers, photos, supply rows and price check.
- `src/hooks/useRequest.js` manages loading, errors, retries and late responses with useState and useEffect.
- `src/api` handles requests and turns the responses into guide and checklist data.

Run `npm test` for the checklist, search, link and conversion tests. To check the Android production bundle, run `npx expo export --platform android`.

## Project documents and contribution

[Project proposal](docs/Proposal.pdf) · [Original wireframes](docs/Wireframes.pdf)

Chinonso Vincent Unegbu was the sole team member (100% of team responsibilities), covering the proposal, interface, implementation, API integration, testing and presentation.

## Credits

Guide titles, photos and supply information come from iFixit and the authors shown in the app. Each checklist links to the full guide and the available product pages. Guide excerpts and adaptations are shared under [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/).

The screenshots show [Taylor Dixon’s left Joy-Con guide](https://www.ifixit.com/Guide/Left+Joy-Con+Joystick+Replacement/113182), [Kyler Saunders’ right Joy-Con guide](https://www.ifixit.com/Guide/Right+Joy-Con+Joystick+Replacement/113185) and Nick Schultz’s Joy-Con 2 guides for the [left](https://www.ifixit.com/Guide/Joy-Con+2+(Left)+Joystick+Replacement/188976) and [right](https://www.ifixit.com/Guide/Joy-Con+2+(Right)+Joystick+Replacement/188978) controllers.

Icons use Expo Vector Icons. Headings use Space Grotesk and body text uses Manrope.
