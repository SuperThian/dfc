# DFC Historical Timeline: content revision, review notes

Items in section 1 are editorial decisions; the 1868 start is still awaiting client approval. Nothing below was published to a live site.
The brief appendix (`DFC_History_in_Motion_Implementation_Brief.md`) is unchanged; all editorial changes live in `motion-src/revisions.py`, so each one is visible and reversible.

## 1. Decisions that need client approval

| # | Decision | What was implemented | How to reverse |
|---|---|---|---|
| 1 | Journey starts in **1868** | Hero range, odometer, "126 years", chapter 1 (1868–1896), nav year and progress start at 1868. **1829 (Elizabeth Freeman) and 1849 (Louisa M. Burghardt)** stay in the page as a collapsed **Historical roots** block at the top of chapter 1. They open from Explore, the event index, permalinks (`#event-01`, `#event-02`) and Archive View. | `START_YEAR_1868 = False` in `revisions.py`, then rebuild. |
| 2 | Event 29 rewritten as **W.E.B. Du Bois Passes Away** (August 27, 1963) | Title changed; first sentence changed from "August 27 marks the anniversary of the death…" to "…died on August 27, 1963, in Accra, Ghana, at the age of 95." The facts (Accra, age 95, Nkrumah, Encyclopedia Africana, link) come from the existing text. No duplicate was created. Event 30 ("His passing occurred on the eve of…") still reads correctly. | Edit `E29_P0` / the `'29'` branch in `apply()`. |
| 3 | Category audit (table in section 3) | 4 new categories, each event judged on its narrative. Events 19, 23 and 09 are judgement calls: **19** and **23** name no church, so they went to Black History; **28** (Civil Rights Act) was moved to Black History by the client, so **Others** is empty but stays selectable; **09** (Shirley Graham Du Bois) is Black History. | Edit `CATEGORY` in `revisions.py`. |
| 4 | Two new events | **W.E.B. Du Bois Is Born** (February 23, 1868, `event-37`) and **Early Life in Great Barrington** (1868–1885, `event-38`). Wording is deliberately minimal (see section 2). | `NEW_EVENTS` in `revisions.py`. |
| 5 | 1884 graduation and 1885 Fisk | Folded into the narrative of `event-38` (no new events, total stays 38). No class-rank claim (valedictorian / first Black graduate / top of class) because none of the four sources states it. | Edit `NEW_EVENTS` in `revisions.py`. |
| 6 | Name format | The person is written **W.E.B. Du Bois** with non-breaking spaces. Left as written: institution/collection/site names (W. E. B. Du Bois Library, Papers, Centre for Pan-African Culture, Homesite, River Garden Park), titles of source links (e.g. “Portrait of W. E. B. Du Bois, 1946”), Shirley Graham Du Bois, David Graham Du Bois, and quotes. **Confirm** whether "Homesite" and "Library" should adopt the NPS/UMass house style. | Edit `PROTECT` in `revisions.py`. |

## 2. Sources for the new text

Verified by the client and read for this revision: UMass Amherst "About W.E.B. Du Bois", Stanford Encyclopedia of Philosophy, Harvard Legacy of Slavery, Library of Congress.

- **Born February 23, 1868, Great Barrington**: UMass, SEP, LOC.
- **Integrated schools; A.M.E. Zion services; 1884 newspaper column**: Du Bois Freedom Center "Du Bois and the Clinton Church"; Harvard for the integrated high school.
- **Graduated Great Barrington High School, 1884**: SEP timeline; Harvard (integrated high school).
- **1885 to Fisk University, Nashville**: SEP and Harvard.
- **Died August 27, 1963**: UMass, SEP, LOC.
- **Not stated, so not used:** class rank, who paid for Fisk, the father's name, the newspaper's name, any graduation day.

## 3. Category audit (event by event, from the narrative)

| No. | Year | Title | Old category | New category | Basis |
|---|---|---|---|---|---|
| 01 | 1829 | Elizabeth Freeman Passes | Church History | **Black History** | Freeman: 1781 freedom suit, Black history of Massachusetts (client named) |
| 02 | 1849 | Louisa M. Burghardt’s Grave | Du Bois | **Black History** | Burghardt grave: roots of Black life in Great Barrington (client named) |
| 03 | 1881 | Elm Street Lot Purchased | Du Bois | **Clinton A.M.E. Zion Church** | Church site purchase, foundation of the Freedom Center |
| 04 | 1882 | Rev. J. H. Anderson Arrives | Church History | **Clinton A.M.E. Zion Church** | Pastor arrives at Clinton A.M.E. Zion |
| 05 | 1883 | Du Bois Elected Temporary Secretary at Age 15 | Church History | **W.E.B. Du Bois** | Du Bois at fifteen; Sewing Society role is context |
| 06 | 1886 | Clinton A.M.E. Zion Church Cornerstone | Community | **Clinton A.M.E. Zion Church** | Church cornerstone |
| 07 | 1887 | Church Nears Completion | Church History | **Clinton A.M.E. Zion Church** | Church nears completion |
| 08 | 1896 | Railroad Street Fire | Du Bois | **Black History** | Fire destroys a Black-owned business, early Black Berkshires |
| 09 | 1896 | Shirley Graham Du Bois Born | Du Bois | **Black History** | Shirley Graham Du Bois: African American composer, playwright, intellectual |
| 10 | 1900 | Elm Court Parcel Sold to Retire Mortgage | Community | **Clinton A.M.E. Zion Church** | Church mortgage and property |
| 11 | 1906 | Atlanta Race Riot | Church History | **Black History** | Atlanta Race Riot: racial violence against Black Atlanta |
| 12 | 1909 | Du Bois Publishes John Brown | Du Bois | **W.E.B. Du Bois** | Du Bois publishes John Brown |
| 13 | 1909 | First Black Scholar to Address the AHA | Church History | **W.E.B. Du Bois** | Du Bois first Black scholar at the AHA |
| 14 | 1910 | Du Bois Becomes Editor of The Crisis | Church History | **W.E.B. Du Bois** | Du Bois begins as editor of The Crisis |
| 15 | 1910 | Du Bois Launches The Crisis | Church History | **W.E.B. Du Bois** | Du Bois launches The Crisis |
| 16 | 1914 | Church Property Conveyed for New Sanctuary | Community | **Clinton A.M.E. Zion Church** | Church property conveyed for a new sanctuary |
| 17 | 1934 | Du Bois Resigns from the NAACP | Church History | **W.E.B. Du Bois** | Du Bois resigns from the NAACP |
| 18 | 1939 | Final Parsonage Cost Recorded | Community | **Clinton A.M.E. Zion Church** | Parsonage cost |
| 19 | 1945 | Special Meeting Addresses Racial Attitudes | Community | **Black History** | Community dialogue on race in Great Barrington (narrative names no church; confirm) |
| 20 | 1947 | Church Renovations Begin | Du Bois | **Clinton A.M.E. Zion Church** | Church cellar renovation |
| 21 | 1947 | “An Appeal to the World” | Du Bois | **W.E.B. Du Bois** | Du Bois submits “An Appeal to the World” |
| 22 | 1948 | Du Bois Resigns from the NAACP | Church History | **W.E.B. Du Bois** | Du Bois resigns from the NAACP (final) |
| 23 | 1948 | Jolly Club #12 | Community | **Black History** | Jolly Club #12, Black women’s leadership (narrative names no church; confirm) |
| 24 | 1949 | Edna Dixon Hardy’s Wedding | Community | **Black History** | First Black woman in Berkshire County in the Courier wedding column |
| 25 | 1954 | Fire Damages Church Basement | Community | **Clinton A.M.E. Zion Church** | Fire in the church basement |
| 26 | 1954 | Watch Night Fire Damages Parsonage | Du Bois | **Clinton A.M.E. Zion Church** | Watch Night fire, parsonage |
| 27 | 1955 | Offering Supports Montgomery Bus Boycott | Du Bois | **Clinton A.M.E. Zion Church** | The congregation’s offering for the Montgomery Bus Boycott |
| 28 | 1957 | Civil Rights Act Signed | Du Bois | Black History | Moved from Others by client decision |
| 29 | 1963 | Anniversary of the Passing of W. E. B. Du Bois | Du Bois | **W.E.B. Du Bois** | Du Bois passes away |
| 30 | 1963 | March on Washington for Jobs and Freedom | Civil Rights | **Black History** | March on Washington |
| 31 | 1963 | Du Bois Given a State Funeral in Ghana | Du Bois | **W.E.B. Du Bois** | Du Bois state funeral in Ghana |
| 32 | 1969 | Du Bois Homesite Dedicated | Du Bois | **W.E.B. Du Bois** | Du Bois Homesite dedicated |
| 33 | 1980 | W. E. B. Du Bois Papers at UMass Opened | Du Bois | **W.E.B. Du Bois** | Du Bois Papers opened at UMass |
| 34 | 1980 | Du Bois River Garden Dedicated | Du Bois | **W.E.B. Du Bois** | River Garden honouring Du Bois |
| 35 | 1982 | Edna Wilks Day Established | Civil Rights | **Clinton A.M.E. Zion Church** | Edna Wilks: more than forty years of service to the church |
| 36 | 1994 | W. E. B. Du Bois Library Named | Du Bois | **W.E.B. Du Bois** | Library named for Du Bois |
| 37 | 1868 | W.E.B. Du Bois Is Born | (new) | **W.E.B. Du Bois** | New event |
| 38 | 1868–1885 | Early Life in Great Barrington | (new) | **W.E.B. Du Bois** | New event |

Result: Black History 10, W.E.B. Du Bois 16, Clinton A.M.E. Zion Church 12, Others 0 (still available).

## 4. River Garden date (Event 34): resolved

The client confirmed following the official River Walk page: the dedication is **September 28, 2002** (https://gbriverwalk.org/historic-places/du-bois-river-park/, "Dedication September 28, 2002", First Congregational Church, Dr. David Graham Du Bois speaking). Applied; the event moved after 1994 and the timeline now ends in 2002. The "keynote" wording was changed to "speaking" because the page says only "speaking". Its 1980-named plate illustration (`master/e1980*.webp`) is kept as a generic scene; keep the filename so uploaded paths stay stable.

## 5. Things I noticed and did not change

- Events 14 ("Becomes Editor of The Crisis", January 1910) and 15 ("Launches The Crisis", November 1910) overlap in subject; both are kept as in the appendix.
- Event 05 says Du Bois was elected Temporary Secretary of the Sewing Society in 1883 at age 15; the new Early Life event does not repeat it.
- Display numbers ("No. 03") now follow page order; **permalinks use the stable ids** (`#event-01` … `#event-36`, new `#event-37`, `#event-38`), so no existing link breaks.
- The two new events have simple generic scenes (house; school). They show no baby, portrait or face. Real birthplace or homesite art needs reference photographs.
