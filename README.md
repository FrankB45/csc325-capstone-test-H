# The Night Shelf

An independent Stephen King fan journal and a static Git Gallery demo. Open `index.html` directly or serve this folder with any static web server. All artwork, styles, and scripts ship with the page.

## Credits

The editorial notes are original fan commentary. The illustrations are original AI-generated prints made for this fixture. Book titles and first-publication years follow [Stephen King’s bibliography](https://stephenking.com/works/novel/). [Black House](https://stephenking.com/works/novel/black-house.html) was written by Stephen King and Peter Straub. This unofficial site has no affiliation with either author.

## Git Gallery demo

Select the single route `index.html` and up to ten commits per capture run, oldest first. The demo has 20 commits. For full coverage, capture revisions 1–10 in one project and 11–20 in a second. Git Gallery can also select ten across the entire history automatically. Use a fresh browser context and a consistent desktop viewport. The editorial dates in this synthetic history are simulated.

| Revision | Expected change |
|---|---|
| 1 | Start a reader’s journal with a note on Carrie. |
| 2 | Catalog three early novels in publication order. |
| 3 | Give the early shelf a set of illustrated plates. |
| 4 | Visit the Marsten House in a new feature on Salem’s Lot. |
| 5 | Extend the shelf through Black House. |
| 6 | Document the sources and print credits. |
| 7 | Let readers browse the shelf by publication era. |
| 8 | Keep a personal reading list between visits. |
| 9 | Centralize catalog title lookup. |
| 10 | Set the Marsten House feature as an illustrated front spread. |
| 11 | A November book-club invitation appears below the cover. |
| 12 | Three expandable reading paths pair novels below the bookshelf. |
| 13 | A letter from Wisconsin introduces Black House alongside the Maine issue. |
| 14 | An original moonlit river print illustrates the letter. |
| 15 | Black House moves to the cover. Both full essays can be opened. |
| 16 | The previous cover moves below the shelf into a reading room alongside the paths. |
| 17 | The print stylesheet switches to a handout layout. Screen rendering is identical to revision 16. |
| 18 | Title search combines with the existing era filters. |
| 19 | Three expandable discussion prompts replace the November invitation. |
| 20 | A dark winter cover puts the river plate on the left at desktop widths. |

Compare 2 → 3 for the same books changing from text entries to art plates, 5 → 6 for identical rendering after a credits edit, 8 → 9 for identical rendering after a JavaScript refactor, and 9 → 10 for the shift from a stacked feature to a desktop spread. At 390 px the feature stays stacked.

For an interaction test, select **2000s**, open the note on **Black House**, save it, and reload. The full catalogue returns and **My reading list** retains the book when browser storage is available. Remove it to restore the empty list. The field-notes dialog supports Escape and its close button.

For one ten-capture walkthrough, select **1, 3, 4, 8, 10, 13, 14, 15, 16, 20**. Compare **14 → 15** to see the Wisconsin story take over the cover, **16 → 17** in a separate selection to check a screen-identical print edit, and **19 → 20** to isolate the winter redesign. Desktop and phone stack the cover differently.

To exercise the second issue, search for `black` under **2000s**, save the result, then switch to **1970s**. The catalog shows zero matches and the saved list retains the book. Clear the search and choose **All books** to restore all six entries.
