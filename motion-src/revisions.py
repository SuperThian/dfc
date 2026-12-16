"""Editorial revision layer applied on top of the unchanged brief appendix.

The brief appendix stays the untouched source of truth. Everything the client asked to change lives here,
so every editorial decision is visible, reviewable and reversible in one file.
"""
import re

# --- Structure switch (needs client approval) -------------------------------------------------------
# True  = the main journey starts in 1868; the 1829 and 1849 "historical roots" stay in the page,
#         collapsed, and open through Explore, the event index, permalinks and Archive View.
# False = the journey keeps starting in 1829 (previous structure).
START_YEAR_1868 = True
PRELUDE_IDS = ['event-01', 'event-02']

CATEGORIES = ['Black History', 'W.E.B. Du Bois', 'Clinton A.M.E. Zion Church', 'Others']  # Others stays available even with no event
COLORS = {'Black History': '#7B68C8', 'W.E.B. Du Bois': '#FFA62B', 'Clinton A.M.E. Zion Church': '#EC6E56', 'Others': '#4A90A4'}

# Re-classified one by one from the narrative (not a bulk rename). Basis noted per event.
CATEGORY = {
 '01': ('Black History', 'Freeman: 1781 freedom suit, Black history of Massachusetts (client named)'),
 '02': ('Black History', 'Burghardt grave: roots of Black life in Great Barrington (client named)'),
 '03': ('Clinton A.M.E. Zion Church', 'Church site purchase, foundation of the Freedom Center'),
 '04': ('Clinton A.M.E. Zion Church', 'Pastor arrives at Clinton A.M.E. Zion'),
 '05': ('W.E.B. Du Bois', 'Du Bois at fifteen; Sewing Society role is context'),
 '06': ('Clinton A.M.E. Zion Church', 'Church cornerstone'),
 '07': ('Clinton A.M.E. Zion Church', 'Church nears completion'),
 '08': ('Black History', 'Fire destroys a Black-owned business, early Black Berkshires'),
 '09': ('Black History', 'Shirley Graham Du Bois: African American composer, playwright, intellectual'),
 '10': ('Clinton A.M.E. Zion Church', 'Church mortgage and property'),
 '11': ('Black History', 'Atlanta Race Riot: racial violence against Black Atlanta'),
 '12': ('W.E.B. Du Bois', 'Du Bois publishes John Brown'),
 '13': ('W.E.B. Du Bois', 'Du Bois first Black scholar at the AHA'),
 '14': ('W.E.B. Du Bois', 'Du Bois begins as editor of The Crisis'),
 '15': ('W.E.B. Du Bois', 'Du Bois launches The Crisis'),
 '16': ('Clinton A.M.E. Zion Church', 'Church property conveyed for a new sanctuary'),
 '17': ('W.E.B. Du Bois', 'Du Bois resigns from the NAACP'),
 '18': ('Clinton A.M.E. Zion Church', 'Parsonage cost'),
 '19': ('Black History', 'Community dialogue on race in Great Barrington (narrative names no church; confirm)'),
 '20': ('Clinton A.M.E. Zion Church', 'Church cellar renovation'),
 '21': ('W.E.B. Du Bois', 'Du Bois submits “An Appeal to the World”'),
 '22': ('W.E.B. Du Bois', 'Du Bois resigns from the NAACP (final)'),
 '23': ('Black History', 'Jolly Club #12, Black women’s leadership (narrative names no church; confirm)'),
 '24': ('Black History', 'First Black woman in Berkshire County in the Courier wedding column'),
 '25': ('Clinton A.M.E. Zion Church', 'Fire in the church basement'),
 '26': ('Clinton A.M.E. Zion Church', 'Watch Night fire, parsonage'),
 '27': ('Clinton A.M.E. Zion Church', 'The congregation’s offering for the Montgomery Bus Boycott'),
 '28': ('Black History', 'Civil Rights Act of 1957: federal legislation protecting African American voting rights (client decision)'),
 '29': ('W.E.B. Du Bois', 'Du Bois passes away'),
 '30': ('Black History', 'March on Washington'),
 '31': ('W.E.B. Du Bois', 'Du Bois state funeral in Ghana'),
 '32': ('W.E.B. Du Bois', 'Du Bois Homesite dedicated'),
 '33': ('W.E.B. Du Bois', 'Du Bois Papers opened at UMass'),
 '34': ('W.E.B. Du Bois', 'River Garden honouring Du Bois'),
 '35': ('Clinton A.M.E. Zion Church', 'Edna Wilks: more than forty years of service to the church'),
 '36': ('W.E.B. Du Bois', 'Library named for Du Bois'),
}

# Institution / collection / site names keep the official spelling. Only references to the person are normalised.
PROTECT = r'(?![ \u00a0](?:Library|Papers|Centre|Center|Homesite|River Garden|Freedom))'
NAME_RE = re.compile(r'W\. ?E\. ?B\.[ \u00a0]Du[ \u00a0]Bois' + PROTECT)
NAME = 'W.E.B. Du Bois'
def name(s):
    """W. E. B. Du Bois -> W.E.B. Du Bois (non-breaking, so the name never splits across lines)."""
    return NAME_RE.sub(NAME, s) if s else s

E29_P0 = ('Dr. W. E. B. Du Bois, one of the most influential intellectuals and freedom fighters of the 20th century, died on August 27, 1963, '
          'in Accra, Ghana, at the age of 95. He had spent the final years of his life in exile, invited by President Kwame Nkrumah to work on the '
          '[Encyclopedia Africana](https://www.blackpast.org/african-american-history/w-e-b-dubois-and-making-encyclopedia-africana-1909-1963/).')

NEW_EVENTS = [
 dict(id='event-37', num='37', title='W.E.B. Du Bois Is Born', date='February 23, 1868', year='1868', category='W.E.B. Du Bois',
      paragraphs=['W.E.B. Du Bois was born on February 23, 1868, in Great Barrington, Massachusetts, three years after the end of the Civil War. He grew up in the town’s predominantly white community, raised by his mother, Mary.'],
      photo=dict(url='__ASSETS__archival/event-37_infant.png',
                 alt='Archival photograph of W.E.B. Du Bois as an infant, held by his mother, Mary Silvina Burghardt Du Bois.',
                 caption='Contextual photograph: W.E.B. Du Bois as an infant with his mother, Mary Silvina Burghardt Du Bois. Date unknown (estimated late 1860s–early 1870s); not a photograph of the birth itself. Shown at its original small size (165 × 240 px).',
                 credit='Unknown photographer · via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:WEB_Du_Bois_as_infant.png), from the Du Bois Homesite planning report · Public domain in the US (as marked on Commons).',
                 source='https://commons.wikimedia.org/wiki/File:WEB_Du_Bois_as_infant.png'),
      archives=['[About W.E.B. Du Bois](https://www.library.umass.edu/about-w-e-b-du-bois/) — Biography; UMass Amherst Libraries.',
                '[W.E.B. Du Bois](https://legacyofslavery.harvard.edu/legacy-of-leadership/w-e-b-du-bois/) — Article; Harvard & the Legacy of Slavery Initiative.']),
 dict(id='event-38', num='38', title='Early Life in Great Barrington', date='1868–1885', year='1868', category='W.E.B. Du Bois',
      paragraphs=['Du Bois spent his boyhood and youth in Great Barrington, where he attended the town’s integrated public schools. During his high school years, he and his mother attended some services of the A.M.E. Zion society, the congregation that later became the Clinton A.M.E. Zion Church. In 1884 he graduated from Great Barrington High School and wrote a newspaper column about that church community. In 1885 he left Great Barrington for Fisk University in Nashville, Tennessee.'],
      photo=dict(url='__ASSETS__archival/event-38_class_1884.webp',
                 alt='Group photograph of the Great Barrington High School Class of 1884. W.E.B. Du Bois stands at the far left.',
                 caption='Photograph from 1884: Great Barrington High School, Class of 1884. W.E.B. Du Bois stands at the far left.',
                 credit='New York Public Library, as credited by [The Du Bois Freedom Center](https://www.duboisfreedomcenter.org/duboisandtheclintonchurch-clintonamezionchurch-theduboisfreedomcenter-1) · 1884 · Identified as CC0 by a [third-party NYPL mirror](https://nypl.getarchive.net/amp/media/great-barrington-high-school-class-of-1884-bda2e6).',
                 source='https://www.duboisfreedomcenter.org/duboisandtheclintonchurch-clintonamezionchurch-theduboisfreedomcenter-1'),
      archives=['[Du Bois and the Clinton Church](https://www.duboisfreedomcenter.org/duboisandtheclintonchurch-clintonamezionchurch-theduboisfreedomcenter-1) — Remarks by Kendra T. Field; The Du Bois Freedom Center.',
                '[W.E.B. Du Bois](https://legacyofslavery.harvard.edu/legacy-of-leadership/w-e-b-du-bois/) — Article; Harvard & the Legacy of Slavery Initiative.',
                '[W.E.B. Du Bois: timeline](https://plato.stanford.edu/entries/dubois/) — Encyclopedia entry; Stanford Encyclopedia of Philosophy.']),
]

# Event 34: dedication date corrected to the official River Walk page (approved by the client).
E34_P0 = ('In Great Barrington, the W. E. B. Du Bois River Garden Park was dedicated on Saturday, September 28, 2002, at First Congregational Church, '
          'with Dr. David Graham Du Bois speaking. A special worship service followed at the Clinton A.M.E. Zion Church on Sunday, September 29. '
          'Du Bois often evoked rivers as symbols of justice and freedom\u2014\u201cborn by a golden river,\u201d he wrote of the Housatonic near his birthplace. '
          'The River Garden honors that vision, linking racial justice with environmental justice.')
E34_ARCHIVE = '[W.E.B. Du Bois River Park](https://gbriverwalk.org/historic-places/du-bois-river-park/) \u2014 Dedication, history and exhibits; Housatonic River Walk, Great Barrington.'

# Discreet rights/attribution line shown under each photograph (rights as stated on the linked record; see DFC_HISTORICAL_ACCURACY_AND_PHOTO_REVIEW.md).
RIGHTS = {
    'event-01': 'Watercolor on ivory, c. 1812, by Susan Ridley Sedgwick. Public domain per Wikimedia Commons; courtesy of the Massachusetts Historical Society.',
    'event-07': 'Photograph by The Du Bois Freedom Center, 2015; used by the Center. Contextual photograph, not from the 1887 construction.',
    'event-09': 'Photograph by Carl Van Vechten, July 18, 1946. [Library of Congress record](https://www.loc.gov/pictures/item/2004662958/): no known copyright restrictions. Credit to the photographer, uncropped.',
    'event-14': 'Photograph by Addison N. Scurlock, c. 1911; National Portrait Gallery, Smithsonian. Public domain in the United States per Wikimedia Commons; it may be restricted outside the US.',
    'event-30': 'U.S. Information Agency, August 28, 1963. [National Archives record](https://catalog.archives.gov/id/542045); U.S. federal government work, public domain.',
}

def apply(events):
    out = []
    for e in events:
        e = dict(e)
        e['orig_category'] = e['category']
        e['category'] = CATEGORY[e['num']][0]
        if e['num'] == '29':
            e['title'] = 'W.E.B. Du Bois Passes Away'
            e['paragraphs'] = [E29_P0]
        if e['num'] == '34':
            e['date'] = 'September 28, 2002'
            e['year'] = '2002'
            e['paragraphs'] = [E34_P0]
            e['archives'] = [E34_ARCHIVE]
        e['title'] = name(e['title'])
        e['paragraphs'] = [name(p) for p in e['paragraphs']]
        if e['photo']:
            e['photo'] = dict(e['photo'], caption=name(e['photo']['caption']), alt=name(e['photo']['alt']))
            if e['id'] in RIGHTS: e['photo']['rights'] = RIGHTS[e['id']]
        out.append(e)
    new = [dict(n, orig_category=None, paragraphs=[name(p) for p in n['paragraphs']], title=name(n['title']), archives=[name(x) for x in n['archives']], photo=(dict(n['photo'], caption=name(n['photo']['caption']), alt=name(n['photo']['alt']), credit=name(n['photo']['credit'])) if n['photo'] else None)) for n in NEW_EVENTS]
    i = next(k for k, e in enumerate(out) if e['id'] == 'event-02') + 1
    out[i:i] = new
    # chronological order: event 34 (now 2002) moves after the last 1994 entry; its id and permalink are unchanged
    e34 = next(e for e in out if e['id'] == 'event-34'); out.remove(e34); out.append(e34)
    for k, e in enumerate(out, 1): e['pos'] = k
    return out
