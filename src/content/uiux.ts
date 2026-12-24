import type { Realm } from '../types'

/** UI and UX: making screens people understand, trust and enjoy. Challenges render live in the preview. */
export const uiux: Realm = {
  id: 'uiux',
  name: 'Pixel Observatory',
  topic: 'UI & UX Design',
  icon: '🔭',
  glyph: 'UX',
  color: '#fd79a8',
  when: 'Month 3',
  blurb: 'AI can make a screen that works. Knowing why one screen feels easy and another feels cheap is how yours stand out.',
  lessons: [
    {
      id: 'ux-1',
      title: 'Where Do Eyes Go First?',
      minutes: 15,
      uses: ['react-1'],
      steps: [
        {
          kind: 'concept',
          title: 'Visual hierarchy',
          eli5: 'A screen is like a **newspaper front page**. The headline shouts, the summary talks, the small print whispers. If everything shouts, nobody hears anything.',
          body: `
**UI** is what it looks like. **UX** is how it feels to use. Both start with the same question:

> What is the **one thing** this screen is for?

Make that thing the loudest. You have four volume knobs:

- **Size**: bigger is read first
- **Weight**: bold beats regular
- **Colour**: one strong colour, saved for the main action
- **Space**: something alone gets noticed

## The squint test
Squint until the screen blurs. Whatever still stands out is what people see first. Is it the right thing?

## One main button
Two bright buttons side by side make people stop and think. Fill the main one, and make the other quiet.
`,
        },
        {
          kind: 'visual',
          title: 'Turning the volume down, not up',
          frames: [
            {
              caption: 'A price card where everything is loud. Where do you look?',
              lanes: [
                { title: 'Loud', items: ['PRO PLAN', '$12 A MONTH', 'CANCEL ANYTIME', 'START', 'COMPARE'], highlight: [0, 1, 2, 3, 4] },
                { title: 'Normal', items: [] },
                { title: 'Quiet', items: [] },
              ],
            },
            {
              caption: 'Ask what the screen is for: someone deciding to **start**. The price and the button matter most.',
              lanes: [
                { title: 'Loud', items: ['$12 A MONTH', 'START'], highlight: [0, 1] },
                { title: 'Normal', items: ['PRO PLAN', 'CANCEL ANYTIME', 'COMPARE'] },
                { title: 'Quiet', items: [] },
              ],
            },
            {
              caption: 'The name is a label and "cancel anytime" is reassurance. Turn the extras down.',
              lanes: [
                { title: 'Loud', items: ['$12 a month', 'Start'] },
                { title: 'Normal', items: ['Pro plan'] },
                { title: 'Quiet', items: ['Cancel anytime', 'Compare'], highlight: [0, 1] },
              ],
            },
            {
              caption: 'Nothing was added. The card is clearer because most of it got **quieter**.',
              lanes: [
                { title: 'Loud', items: ['$12 a month', 'Start'], highlight: [0, 1] },
                { title: 'Normal', items: ['Pro plan'] },
                { title: 'Quiet', items: ['Cancel anytime', 'Compare'] },
              ],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'A "Delete account" page has two buttons: "Delete my account" and "Keep my account". Both are big and red. What is wrong?',
          options: [
            'Red is an ugly colour',
            'They look the same, so it is easy to press the wrong one',
            'There should be three buttons',
            'Buttons should be at the top',
          ],
          answer: 1,
          explain: 'Looks should match meaning. Make the dangerous choice clearly different from the safe one, so a tired person can still get it right.',
        },
        {
          kind: 'code',
          lang: 'react',
          title: 'Guided: give the card a headline',
          instructions: `
Everything here is the same size, so nothing stands out. Change the styles:

1. The \`h2\` (the price): \`fontSize: 32\`
2. The note: \`fontSize: 13\` and \`color: '#5b5b6b'\`

Run it and squint at the preview.
`,
          starter: `function App() {\n  return (\n    <div style={{ maxWidth: 260, padding: 24, border: '1px solid #ddd', borderRadius: 12 }}>\n      <p>Pro plan</p>\n      <h2 style={{ fontSize: 16 }}>$12 a month</h2>\n      <p className="note" style={{ fontSize: 16 }}>Cancel anytime</p>\n      <button>Start free trial</button>\n    </div>\n  )\n}\n`,
          tests: `const size = (sel) => parseFloat(getComputedStyle($(sel)).fontSize)
test('the price is the biggest text', () => expect(size('h2')).toBe(32))
test('the note is smaller', () => expect(size('.note')).toBe(13))
test('the note is a quieter colour', () => expect(getComputedStyle($('.note')).color).toBe('rgb(91, 91, 107)'))`,
          hint: '<h2 style={{ fontSize: 32 }}> and <p className="note" style={{ fontSize: 13, color: \'#5b5b6b\' }}>',
          solution: `function App() {\n  return (\n    <div style={{ maxWidth: 260, padding: 24, border: '1px solid #ddd', borderRadius: 12 }}>\n      <p>Pro plan</p>\n      <h2 style={{ fontSize: 32 }}>$12 a month</h2>\n      <p className="note" style={{ fontSize: 13, color: '#5b5b6b' }}>Cancel anytime</p>\n      <button>Start free trial</button>\n    </div>\n  )\n}\n`,
        },
        {
          kind: 'code',
          lang: 'react',
          title: 'Your turn: one main button',
          instructions: `
Two buttons are fighting for attention. The main action is **Save changes**.

- Give \`.save\` a filled background \`#4338ca\` with \`white\` text
- Give \`.cancel\` a \`transparent\` background
- Make \`.save\` bold (\`fontWeight: 700\`) and keep \`.cancel\` at \`400\`
`,
          starter: `function App() {\n  return (\n    <div style={{ display: 'flex', gap: 12 }}>\n      <button className="save" style={{ background: 'orange' }}>Save changes</button>\n      <button className="cancel" style={{ background: 'orange' }}>Cancel</button>\n    </div>\n  )\n}\n`,
          tests: `const css = (sel) => getComputedStyle($(sel))
test('save is filled', () => expect(css('.save').backgroundColor).toBe('rgb(67, 56, 202)'))
test('save has white text', () => expect(css('.save').color).toBe('rgb(255, 255, 255)'))
test('cancel is quiet', () => expect(css('.cancel').backgroundColor).toBe('rgba(0, 0, 0, 0)'))
test('save is bold and cancel is not', () => expect([css('.save').fontWeight, css('.cancel').fontWeight]).toEqual(['700', '400']))`,
          hint: "style={{ background: '#4338ca', color: 'white', fontWeight: 700 }} and style={{ background: 'transparent', fontWeight: 400 }}",
          solution: `function App() {\n  return (\n    <div style={{ display: 'flex', gap: 12 }}>\n      <button className="save" style={{ background: '#4338ca', color: 'white', fontWeight: 700 }}>Save changes</button>\n      <button className="cancel" style={{ background: 'transparent', fontWeight: 400 }}>Cancel</button>\n    </div>\n  )\n}\n`,
        },
      ],
    },
    {
      id: 'ux-2',
      title: 'Space Is a Design Tool',
      minutes: 14,
      uses: ['ux-1'],
      steps: [
        {
          kind: 'concept',
          title: 'Close means related',
          eli5: 'At a party you can tell who came together by **who stands close**. Screens work the same way: things near each other look like they belong together.',
          body: `
People read gaps before they read words.

- **Small gap** = these belong together (a label and its box)
- **Big gap** = this is a new thing (one field and the next)

## Use a spacing scale
Pick from a short list and use nothing else:
\`\`\`
4   8   12   16   24   32   48
\`\`\`
Random gaps like 13, 19 and 22 look sloppy, even to people who can't say why. A scale makes a page look planned.

## Line things up
Pick one left edge and stick to it. Long centred paragraphs are hard to read, because every line starts somewhere new.

## On phones
Buttons need to fit a thumb. Aim for about **44 pixels** tall.
`,
        },
        {
          kind: 'visual',
          title: 'Same words, different gaps',
          frames: [
            {
              caption: 'Every gap is 16. Does "First name" belong to the box above it, or below?',
              lanes: [{ title: 'Form', items: ['Email', 'gap 16', '[ box ]', 'gap 16', 'First name', 'gap 16', '[ box ]'], highlight: [1, 3, 5] }],
            },
            {
              caption: 'Shrink the gap between each label and **its own** box.',
              lanes: [{ title: 'Form', items: ['Email', 'gap 4', '[ box ]', 'gap 16', 'First name', 'gap 4', '[ box ]'], highlight: [1, 5] }],
            },
            {
              caption: 'Grow the gap between the two pairs. Now you see two groups without reading a word.',
              lanes: [{ title: 'Form', items: ['Email', 'gap 4', '[ box ]', 'gap 24', 'First name', 'gap 4', '[ box ]'], highlight: [3] }],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'An AI-made page has gaps of 13, 17, 20, 22 and 25 pixels. What do you ask for?',
          options: [
            '"Make it prettier"',
            '"Use only these gaps: 4, 8, 16, 24, 32. Small inside a group, large between groups."',
            '"Add more colours"',
            '"Remove all the gaps"',
          ],
          answer: 1,
          explain: 'Now you can name the problem and the rule that fixes it. That is the difference between "I don\'t like it" and good direction.',
        },
        {
          kind: 'code',
          lang: 'react',
          title: 'Group the form',
          instructions: `
Fix the gaps so each label clearly belongs to its box:

- inside a \`.field\` (label to box): a \`gap\` of \`4\`
- between fields (on the \`form\`): a \`gap\` of \`24\`
- the button: \`minHeight: 44\` so it fits a thumb
`,
          starter: `const field = { display: 'flex', flexDirection: 'column', gap: 16 }\n\nfunction App() {\n  return (\n    <form style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 260 }}>\n      <div className="field" style={field}>\n        <label htmlFor="email">Email</label>\n        <input id="email" />\n      </div>\n      <div className="field" style={field}>\n        <label htmlFor="first">First name</label>\n        <input id="first" />\n      </div>\n      <button type="button">Join</button>\n    </form>\n  )\n}\n`,
          tests: `test('label and box are close', () => expect(getComputedStyle($('.field')).rowGap).toBe('4px'))
test('fields are far apart', () => expect(getComputedStyle($('form')).rowGap).toBe('24px'))
test('the button fits a thumb', () => expect($('button').getBoundingClientRect().height >= 44).toBe(true))`,
          hint: 'Change gap in the `field` object to 4, gap on the form to 24, and add style={{ minHeight: 44 }} to the button.',
          solution: `const field = { display: 'flex', flexDirection: 'column', gap: 4 }\n\nfunction App() {\n  return (\n    <form style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 260 }}>\n      <div className="field" style={field}>\n        <label htmlFor="email">Email</label>\n        <input id="email" />\n      </div>\n      <div className="field" style={field}>\n        <label htmlFor="first">First name</label>\n        <input id="first" />\n      </div>\n      <button type="button" style={{ minHeight: 44 }}>Join</button>\n    </form>\n  )\n}\n`,
        },
      ],
    },
    {
      id: 'ux-3',
      title: 'Colour People Can Read',
      minutes: 16,
      uses: ['ux-1', 'js-3'],
      steps: [
        {
          kind: 'concept',
          title: 'Contrast is a number',
          eli5: "Pale grey words on white are like **whispering in a loud room**. Some people catch it, many don't. Contrast is the volume.",
          body: `
**Contrast ratio** compares how light two colours are. It runs from 1 (identical) to 21 (black on white). The accessibility standard, WCAG level AA, asks for:

- normal text: at least **4.5**
- large text (about 24px, or 19px bold): at least **3**

This helps people with weaker eyesight, and everyone holding a phone in the sun.

## A simple palette
- one **neutral** family (background, borders, text) for most of the screen
- one **accent** for the main action and links
- **status** colours: red for errors, green for success

## Never colour alone
Around 1 in 12 men have some colour blindness. A red border needs words or an icon too: "Email is missing".
`,
        },
        {
          kind: 'visual',
          title: 'Grey text, getting readable',
          frames: [
            {
              caption: 'Light grey on white. Trendy, and hard to read.',
              lanes: [
                { title: 'Text on white', items: ['#bbbbbb'], highlight: [0] },
                { title: 'Ratio', items: ['1.9'] },
                { title: 'Needs 4.5', items: ['✘ fails'] },
              ],
            },
            {
              caption: 'A bit darker. Better, still not enough for body text.',
              lanes: [
                { title: 'Text on white', items: ['#bbbbbb', '#888888'], highlight: [1] },
                { title: 'Ratio', items: ['1.9', '3.5'] },
                { title: 'Needs 4.5', items: ['✘ fails', '✘ large text only'] },
              ],
            },
            {
              caption: 'Still a soft grey, and now everyone can read it.',
              lanes: [
                { title: 'Text on white', items: ['#bbbbbb', '#888888', '#666666'], highlight: [2] },
                { title: 'Ratio', items: ['1.9', '3.5', '5.7'] },
                { title: 'Needs 4.5', items: ['✘ fails', '✘ large text only', '✔ passes'] },
              ],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'A form marks mistakes only by turning the box border red. Who struggles?',
          options: [
            'Nobody',
            'People who cannot easily tell red from the normal border, or who use a screen reader',
            'Only people on phones',
            'Only people with old browsers',
          ],
          answer: 1,
          explain: 'Colour by itself is easy to miss, and a screen reader says nothing about a border. Add a sentence that says what is wrong.',
        },
        {
          kind: 'code',
          lang: 'javascript',
          title: 'Guided: compute the ratio',
          instructions: `
\`luminance(hex)\` is written for you. It returns how light a colour is, from 0 (black) to 1 (white).

Finish \`contrast(a, b)\` with the official formula:
\`\`\`
(lighter + 0.05) / (darker + 0.05)
\`\`\`
Colours can come in either order, so use \`Math.max\` and \`Math.min\`.
`,
          starter: `function luminance(hex) {\n  const [r, g, b] = [1, 3, 5].map((i) => {\n    const c = parseInt(hex.slice(i, i + 2), 16) / 255\n    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4\n  })\n  return 0.2126 * r + 0.7152 * g + 0.0722 * b\n}\n\nfunction contrast(a, b) {\n  const la = luminance(a)\n  const lb = luminance(b)\n  // return lighter + 0.05 divided by darker + 0.05\n}\n\nconsole.log(contrast('#000000', '#ffffff'))\n`,
          tests: `test('black on white is 21', () => expect(Math.round(contrast('#000000', '#ffffff'))).toBe(21))
test('order does not matter', () => expect(Math.round(contrast('#ffffff', '#000000'))).toBe(21))
test('same colour is 1', () => expect(contrast('#4338ca', '#4338ca')).toBe(1))
test('soft grey passes AA', () => expect(contrast('#666666', '#ffffff') >= 4.5).toBe(true))`,
          hint: 'return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)',
          solution: `function luminance(hex) {\n  const [r, g, b] = [1, 3, 5].map((i) => {\n    const c = parseInt(hex.slice(i, i + 2), 16) / 255\n    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4\n  })\n  return 0.2126 * r + 0.7152 * g + 0.0722 * b\n}\n\nfunction contrast(a, b) {\n  const la = luminance(a)\n  const lb = luminance(b)\n  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)\n}\n`,
        },
        {
          kind: 'code',
          lang: 'javascript',
          title: 'Your turn: pick readable text',
          instructions: `
\`contrast(a, b)\` is ready to use. Write two functions:

1. \`textOn(background)\` returns \`'#ffffff'\` or \`'#000000'\`, whichever has **more contrast** on that background.
2. \`failing(pairs)\` takes \`[{ name, text, background }]\` and returns the **names** whose contrast is under \`4.5\`.

This is a real audit tool. You could run it on any AI-made design.
`,
          setup: `function luminance(hex) { const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
function contrast(a, b) { const la = luminance(a), lb = luminance(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05) }`,
          starter: `function textOn(background) {\n  \n}\n\nfunction failing(pairs) {\n  \n}\n\nconsole.log(textOn('#ffe066'))\n`,
          tests: `test('black text on yellow', () => expect(textOn('#ffe066')).toBe('#000000'))
test('white text on dark purple', () => expect(textOn('#2d1b69')).toBe('#ffffff'))
test('finds the unreadable pairs', () => expect(failing([
  { name: 'body', text: '#222222', background: '#ffffff' },
  { name: 'hint', text: '#bbbbbb', background: '#ffffff' },
  { name: 'button', text: '#ffffff', background: '#ffcc00' },
])).toEqual(['hint', 'button']))
test('nothing failing gives an empty list', () => expect(failing([])).toEqual([]))`,
          hint: "textOn: compare contrast('#ffffff', background) with contrast('#000000', background). failing: filter, then map to the name.",
          solution: `function textOn(background) {\n  return contrast('#ffffff', background) > contrast('#000000', background) ? '#ffffff' : '#000000'\n}\n\nfunction failing(pairs) {\n  return pairs.filter((p) => contrast(p.text, p.background) < 4.5).map((p) => p.name)\n}\n`,
        },
      ],
    },
    {
      id: 'ux-4',
      title: 'Every Screen Has Four Faces',
      minutes: 16,
      uses: ['ux-1', 'react-2', 'react-6'],
      steps: [
        {
          kind: 'concept',
          title: 'Loading, empty, error, ready',
          eli5: 'A shop isn\'t only "open with full shelves". It can be **opening, empty or closed for a leak**. Each needs a different sign on the door.',
          body: `
AI (and most beginners) design the **perfect** screen: data loaded, five nice items. Real people meet all four:

1. **Loading**: "Loading your quests…" so it doesn't look broken
2. **Empty**: say what goes here and offer the first step: "No quests yet. **Add your first quest**"
3. **Error**: what happened, and what to do: "We couldn't load your quests. **Try again**"
4. **Ready**: the one everybody designs

## Good messages
- Say what happened in plain words. No "Error 500".
- Say what to do next.
- Never blame the person.

> When you ask AI for a screen, ask for all four states by name. This one habit makes your apps feel finished.
`,
        },
        {
          kind: 'visual',
          title: 'One screen, four faces',
          code: `if (loading) return <Loading />
if (error) return <Problem />
if (quests.length === 0) return <Empty />
return <QuestList />`,
          frames: [
            {
              line: 1,
              caption: 'The request is still travelling. Without this, people see a blank page and leave.',
              lanes: [
                { title: 'What we know', items: ['loading: yes'] },
                { title: 'Person sees', items: ['Loading your quests…'], highlight: [0] },
              ],
            },
            {
              line: 2,
              caption: 'The wifi dropped. Say so, and offer a way forward.',
              lanes: [
                { title: 'What we know', items: ['loading: no', 'error: yes'] },
                { title: 'Person sees', items: ["We couldn't load your quests.", '[ Try again ]'], highlight: [1] },
              ],
            },
            {
              line: 3,
              caption: 'It worked, and there is nothing yet. Every new user sees this **first**.',
              lanes: [
                { title: 'What we know', items: ['loading: no', 'error: no', 'quests: 0'] },
                { title: 'Person sees', items: ['No quests yet.', '[ Add your first quest ]'], highlight: [1] },
              ],
            },
            {
              line: 4,
              caption: 'Finally, the screen everybody remembers to design.',
              lanes: [
                { title: 'What we know', items: ['loading: no', 'error: no', 'quests: 2'] },
                { title: 'Person sees', items: ['Slay the bug', 'Read a book'], highlight: [0, 1] },
              ],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'Which error message is best?',
          options: [
            '"Error: 500 Internal Server Error"',
            '"Oops! Something went wrong :("',
            '"We couldn\'t save your quest. Check your connection and try again."',
            '"You did something wrong"',
          ],
          answer: 2,
          explain: 'It says what failed and what to do. The others are jargon, vague, or blame the person.',
        },
        {
          kind: 'code',
          lang: 'react',
          title: 'Build all four faces',
          instructions: `
Finish \`QuestScreen\`. Check in this order:

1. \`loading\` → \`<p>Loading your quests…</p>\`
2. \`error\` → a \`<p>\` saying \`We couldn't load your quests.\` and a \`<button>\` saying \`Try again\` that calls \`onRetry\`
3. no quests → a \`<p>\` saying \`No quests yet.\` and a \`<button>\` saying \`Add your first quest\`
4. otherwise → the \`<ul>\` that's already there

The buttons in \`App\` let you flip between faces.
`,
          starter: `function QuestScreen({ loading, error, quests, onRetry }) {\n  // 1. loading?\n  // 2. error?\n  // 3. empty?\n  return (\n    <ul>\n      {quests.map((q) => <li key={q}>{q}</li>)}\n    </ul>\n  )\n}\n\nconst FACES = {\n  loading: { loading: true, error: false, quests: [] },\n  error: { loading: false, error: true, quests: [] },\n  empty: { loading: false, error: false, quests: [] },\n  ready: { loading: false, error: false, quests: ['Slay the bug', 'Read a book'] },\n}\n\nfunction App() {\n  const [face, setFace] = useState('loading')\n  return (\n    <div>\n      <nav>\n        {Object.keys(FACES).map((f) => (\n          <button key={f} id={f} onClick={() => setFace(f)}>{f}</button>\n        ))}\n      </nav>\n      <main>\n        <QuestScreen {...FACES[face]} onRetry={() => setFace('ready')} />\n      </main>\n    </div>\n  )\n}\n`,
          tests: `test('shows loading', () => expect(text('main p')).toBe('Loading your quests…'))
test('shows the error with a way out', async () => { await click($('#error')); expect(text('main p')).toBe("We couldn't load your quests."); expect(text('main button')).toBe('Try again') })
test('try again works', async () => { await click($('#error')); await click($('main button')); expect($$('main li').length).toBe(2) })
test('shows the empty screen with a first step', async () => { await click($('#empty')); expect(text('main p')).toBe('No quests yet.'); expect(text('main button')).toBe('Add your first quest') })
test('shows the list when ready', async () => { await click($('#ready')); expect($$('main li').length).toBe(2); expect($$('main p').length).toBe(0) })`,
          hint: "if (loading) return <p>Loading your quests…</p>. For two elements, wrap them in <div>…</div>. In JSX text, the apostrophe in couldn't is fine.",
          solution: `function QuestScreen({ loading, error, quests, onRetry }) {\n  if (loading) return <p>Loading your quests…</p>\n  if (error) {\n    return (\n      <div>\n        <p>We couldn't load your quests.</p>\n        <button onClick={onRetry}>Try again</button>\n      </div>\n    )\n  }\n  if (quests.length === 0) {\n    return (\n      <div>\n        <p>No quests yet.</p>\n        <button>Add your first quest</button>\n      </div>\n    )\n  }\n  return (\n    <ul>\n      {quests.map((q) => <li key={q}>{q}</li>)}\n    </ul>\n  )\n}\n\nconst FACES = {\n  loading: { loading: true, error: false, quests: [] },\n  error: { loading: false, error: true, quests: [] },\n  empty: { loading: false, error: false, quests: [] },\n  ready: { loading: false, error: false, quests: ['Slay the bug', 'Read a book'] },\n}\n\nfunction App() {\n  const [face, setFace] = useState('loading')\n  return (\n    <div>\n      <nav>\n        {Object.keys(FACES).map((f) => (\n          <button key={f} id={f} onClick={() => setFace(f)}>{f}</button>\n        ))}\n      </nav>\n      <main>\n        <QuestScreen {...FACES[face]} onRetry={() => setFace('ready')} />\n      </main>\n    </div>\n  )\n}\n`,
        },
      ],
    },
    {
      id: 'ux-5',
      title: 'Forms People Can Finish',
      minutes: 18,
      uses: ['ux-2', 'ux-4', 'react-5'],
      steps: [
        {
          kind: 'concept',
          title: 'Every field is a small cost',
          eli5: 'A form is a **conversation at a counter**. Ask only what you need, one thing at a time, and if something is wrong, say it kindly and point to it.',
          body: `
## Before you style it
**Remove fields.** Do you need their phone number today? Each extra box makes a few more people give up.

## Then the basics
- **A real label** above every box. Grey text inside the box disappears as soon as you type.
- **The right type**: \`type="email"\` brings up the @ keyboard on phones.
- **Errors next to the box**, saying how to fix it.
- **Don't shout early.** Check when they leave the box or press the button, not on the first letter.
- **Keep what they typed.** Wiping a form after one mistake is the fastest way to lose someone.
- **Buttons say what happens**: "Create account", not "Submit".

## For screen readers
Connect the message to the box:
\`\`\`
<input id="email" aria-invalid={true} aria-describedby="email-error" />
<p id="email-error">Enter an email like name@example.com</p>
\`\`\`
`,
        },
        {
          kind: 'quiz',
          prompt: 'Someone fills in 8 boxes and presses the button. One is wrong. What should happen?',
          options: [
            'Clear the form so they can start fresh',
            'Show "Invalid input" at the top',
            'Keep everything, mark the one box, and say how to fix it',
            'Send it anyway',
          ],
          answer: 2,
          explain: 'Keep their work, point at the exact problem, and explain the fix. They are ten seconds from done.',
        },
        {
          kind: 'quiz',
          prompt: 'A box shows "Email" in grey inside it, with no label. What goes wrong?',
          options: [
            'Nothing, it is cleaner',
            'The word vanishes while typing, so people forget what the box was for',
            'It loads slower',
            'React gives an error',
          ],
          answer: 1,
          explain: 'That grey text is a placeholder: good for an example like "name@example.com", bad as the only label.',
        },
        {
          kind: 'code',
          lang: 'react',
          title: 'A form that helps',
          instructions: `
The state is set up. Make the form kind:

1. Connect the label: \`htmlFor="email"\`
2. When \`error\` is not empty, show \`<p id="email-error">{error}</p>\` under the box
3. Add \`aria-invalid={error !== ''}\` to the box
4. In \`handleSubmit\`: if the email has no \`@\`, set the error to \`Enter an email like name@example.com\`. Otherwise clear the error and call \`setDone(true)\`
5. The button should say \`Create account\`
`,
          starter: `function App() {\n  const [email, setEmail] = useState('')\n  const [error, setError] = useState('')\n  const [done, setDone] = useState(false)\n\n  function handleSubmit(e) {\n    e.preventDefault()\n    // check the email here\n  }\n\n  if (done) return <h2>Welcome aboard!</h2>\n\n  return (\n    <form onSubmit={handleSubmit} noValidate>\n      <label>Email</label>\n      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />\n      <button>Submit</button>\n    </form>\n  )\n}\n`,
          tests: `test('label is connected to the box', () => expect($('label').htmlFor).toBe('email'))
test('no error before you try', () => expect($('#email-error')).toBe(null))
test('button says what happens', () => expect(text('button')).toBe('Create account'))
test('explains the mistake next to the box', async () => { await type($('#email'), 'ada'); await click($('button')); expect(text('#email-error')).toBe('Enter an email like name@example.com'); expect($('#email').getAttribute('aria-invalid')).toBe('true') })
test('keeps what they typed', () => expect($('#email').value).toBe('ada'))
test('finishes when it is fixed', async () => { await type($('#email'), 'ada@example.com'); await click($('button')); expect(text('h2')).toBe('Welcome aboard!') })`,
          hint: "if (!email.includes('@')) { setError('Enter an email like name@example.com'); return }  Then setError(''); setDone(true). Show the message with {error && <p id=\"email-error\">{error}</p>}",
          solution: `function App() {\n  const [email, setEmail] = useState('')\n  const [error, setError] = useState('')\n  const [done, setDone] = useState(false)\n\n  function handleSubmit(e) {\n    e.preventDefault()\n    if (!email.includes('@')) {\n      setError('Enter an email like name@example.com')\n      return\n    }\n    setError('')\n    setDone(true)\n  }\n\n  if (done) return <h2>Welcome aboard!</h2>\n\n  return (\n    <form onSubmit={handleSubmit} noValidate>\n      <label htmlFor="email">Email</label>\n      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={error !== ''} aria-describedby="email-error" />\n      {error && <p id="email-error">{error}</p>}\n      <button>Create account</button>\n    </form>\n  )\n}\n`,
        },
      ],
    },
    {
      id: 'ux-6',
      title: 'Think in Journeys, Not Screens',
      minutes: 14,
      uses: ['ux-4', 'ux-5', 'ac-2'],
      steps: [
        {
          kind: 'concept',
          title: 'Follow one person all the way',
          eli5: 'Designing screens one by one is like **designing rooms without hallways**. Each looks great, and nobody can find the kitchen.',
          body: `
Before any screen, write the journey as one line:

> **Who** wants **what**, and **how many steps** does it take?

"Sam, on a bus, wants to log today's workout." Now you know it must work one-handed, on a phone, in seconds.

## Five checks that catch most problems
1. **Can they see what's happening?** Pressing a button should change something within a moment.
2. **Can they undo it?** "Deleted. **Undo**" is kinder than "Are you sure?" every time.
3. **Does it use their words?** "Workouts", not "Entities".
4. **Is it consistent?** Same thing, same word, same place.
5. **Is it the fewest steps?** Fill in what you already know.

## Watch one person
Ask a friend to do one task. Say nothing. Where they pause is your to-do list. Even a handful of people will show you the biggest problems.
`,
        },
        {
          kind: 'visual',
          title: 'Cutting a journey down',
          frames: [
            {
              caption: 'Sam wants to log a workout. The first version takes seven steps.',
              lanes: [
                { title: 'Steps', items: ['Open app', 'Menu', 'Workouts', 'Add new', 'Pick date', 'Pick type', 'Save'], highlight: [0, 1, 2, 3, 4, 5, 6] },
                { title: 'What we learned', items: [] },
              ],
            },
            {
              caption: "It's nearly always **today**. Fill the date in, and let Sam change it if needed.",
              lanes: [
                { title: 'Steps', items: ['Open app', 'Menu', 'Workouts', 'Add new', 'Pick type', 'Save'] },
                { title: 'What we learned', items: ['Date is usually today'], highlight: [0] },
              ],
            },
            {
              caption: 'Logging is why people open the app, so put the button on the first screen.',
              lanes: [
                { title: 'Steps', items: ['Open app', 'Log workout', 'Pick type', 'Save'], highlight: [1] },
                { title: 'What we learned', items: ['Date is usually today', 'Logging is the main job'] },
              ],
            },
            {
              caption: 'Sam does the same three workouts. Show them as buttons that save in one tap, with Undo.',
              lanes: [
                { title: 'Steps', items: ['Open app', 'Tap "Run"'], highlight: [1] },
                { title: 'What we learned', items: ['Date is usually today', 'Logging is the main job', 'Same 3 workouts'] },
              ],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'Watching a friend use your app, they pause for 10 seconds looking for the save button. What do you do?',
          options: [
            'Tell them where it is',
            'Stay quiet, note it, and make the button easier to find',
            'Decide they are bad with computers',
            'Add a tutorial video',
          ],
          answer: 1,
          explain: 'You will not be there to help real users. The pause is the most useful thing you will learn all day.',
        },
        {
          kind: 'quiz',
          prompt: 'People sometimes delete a note by accident. What is usually the best fix?',
          options: ['Ask "Are you sure?" twice', 'Remove the delete button', 'Delete straight away and show "Note deleted. Undo"', 'Send a warning email'],
          answer: 2,
          explain:
            'People learn to click through "Are you sure?" without reading. Undo is faster for everyone and rescues the accidents. Keep confirmation for things that truly cannot be undone.',
        },
        {
          kind: 'explain',
          prompt: 'Pick an app you use every day. Describe one journey in it, and one step you would remove or change.',
          keyPoints: [
            'Names a person and what they want',
            'Counts or lists the real steps',
            'Finds one pause, repeat or unclear word',
            'Suggests a change and why it helps that person',
          ],
        },
      ],
    },
    {
      id: 'ux-7',
      title: 'BOSS: Rescue the AI-Made Screen',
      boss: true,
      minutes: 25,
      uses: ['ux-2', 'ux-3', 'ux-4', 'ux-5', 'ac-5'],
      steps: [
        {
          kind: 'concept',
          title: 'Give it a design review',
          eli5: 'You are the **head chef tasting a dish** before it leaves the kitchen. It is edible. Is it *good*?',
          body: `
Run any screen through this list:

1. **Purpose**: is the main action the loudest thing?
2. **Space**: do gaps show what belongs together?
3. **Contrast**: can everyone read it?
4. **States**: loading, empty, error?
5. **Words**: do the buttons say what happens?
6. **Phone**: do the buttons fit a thumb?

## Why AI screens look alike
Asked for "a nice landing page", AI gives you the average of every landing page: a purple gradient, three cards, an emoji on each. To stand out, bring what it can't guess: who it's for, one bold choice, and real content in place of filler.
`,
        },
        {
          kind: 'code',
          lang: 'react',
          title: 'Fix six problems',
          instructions: `
This task list "works". It fails the review six ways. Fix them:

1. The \`h1\` is tiny. Make it at least \`24\`
2. \`.hint\` is unreadable. Use \`#5b5b6b\`
3. The add button says \`OK\`. Make it say \`Add task\`
4. The add button is too short for a thumb. Use \`minHeight: 44\`
5. With no tasks there's just a blank space. Show \`<p className="empty">No tasks yet. Add your first one above.</p>\`
6. The box has no label. Add \`<label htmlFor="task">New task</label>\`
`,
          starter: `function App() {\n  const [tasks, setTasks] = useState([])\n  const [draft, setDraft] = useState('')\n\n  function add() {\n    if (draft.trim() === '') return\n    setTasks([...tasks, draft.trim()])\n    setDraft('')\n  }\n\n  return (\n    <div style={{ display: 'grid', gap: 16, maxWidth: 300 }}>\n      <h1 style={{ fontSize: 14, margin: 0 }}>Today</h1>\n      <p className="hint" style={{ color: '#cccccc', margin: 0 }}>Three small wins beat one big plan.</p>\n      <input id="task" value={draft} onChange={(e) => setDraft(e.target.value)} />\n      <button className="add" onClick={add}>OK</button>\n      <ul>\n        {tasks.map((t) => <li key={t}>{t}</li>)}\n      </ul>\n    </div>\n  )\n}\n`,
          tests: `test('the title leads', () => expect(parseFloat(getComputedStyle($('h1')).fontSize) >= 24).toBe(true))
test('the hint is readable', () => expect(getComputedStyle($('.hint')).color).toBe('rgb(91, 91, 107)'))
test('the button says what happens', () => expect(text('.add')).toBe('Add task'))
test('the button fits a thumb', () => expect($('.add').getBoundingClientRect().height >= 44).toBe(true))
test('the box has a label', () => expect([$('label')?.htmlFor, text('label')]).toEqual(['task', 'New task']))
test('an empty list explains itself', () => expect(text('.empty')).toBe('No tasks yet. Add your first one above.'))
test('the empty message leaves once there is a task', async () => { await type($('#task'), 'Stretch'); await click($('.add')); expect($('.empty')).toBe(null); expect(text('li')).toBe('Stretch') })`,
          hint: 'For the empty message: {tasks.length === 0 ? <p className="empty">…</p> : <ul>…</ul>}',
          solution: `function App() {\n  const [tasks, setTasks] = useState([])\n  const [draft, setDraft] = useState('')\n\n  function add() {\n    if (draft.trim() === '') return\n    setTasks([...tasks, draft.trim()])\n    setDraft('')\n  }\n\n  return (\n    <div style={{ display: 'grid', gap: 16, maxWidth: 300 }}>\n      <h1 style={{ fontSize: 28, margin: 0 }}>Today</h1>\n      <p className="hint" style={{ color: '#5b5b6b', margin: 0 }}>Three small wins beat one big plan.</p>\n      <label htmlFor="task">New task</label>\n      <input id="task" value={draft} onChange={(e) => setDraft(e.target.value)} />\n      <button className="add" style={{ minHeight: 44 }} onClick={add}>Add task</button>\n      {tasks.length === 0 ? (\n        <p className="empty">No tasks yet. Add your first one above.</p>\n      ) : (\n        <ul>\n          {tasks.map((t) => <li key={t}>{t}</li>)}\n        </ul>\n      )}\n    </div>\n  )\n}\n`,
        },
        {
          kind: 'explain',
          prompt:
            'Write the request you would send an AI to design a screen for your own app. Make it specific enough that it could not produce an average one.',
          keyPoints: [
            'Who it is for and where they are',
            'The one main action',
            'All four states by name',
            'Rules for spacing, colour and contrast',
            'One bold, specific choice and real content',
          ],
        },
      ],
    },
  ],
  comingSoon: [
    'Typography: choosing and pairing fonts',
    'Motion that explains instead of decorating',
    'Building a small design system',
    'Dark mode done properly',
  ],
}
