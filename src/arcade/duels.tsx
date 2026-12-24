import type { ReactNode } from 'react'

/* oxlint-disable react/only-export-components -- this is content, not a component file */

/**
 * Pairs of tiny pretend screens. Both show the same content; one has a single design problem,
 * marked with `mk-flaw` so it can be pointed at once you've picked.
 */
export interface Duel {
  id: string
  ask: string
  good: ReactNode
  bad: ReactNode
  /** Text versions of the two screens, for screen readers. */
  goodAlt: string
  badAlt: string
  rule: string
  why: string
}

const Btn = ({ kind = 'main', flaw, children }: { kind?: 'main' | 'quiet' | 'danger' | 'tiny'; flaw?: boolean; children: ReactNode }) => (
  <span className={`mk-btn mk-${kind} ${flaw ? 'mk-flaw' : ''}`}>{children}</span>
)
const Row = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`mk-row ${className}`}>{children}</div>

export const DUELS: Duel[] = [
  {
    id: 'one-main-button',
    ask: 'Which screen makes the next step obvious?',
    good: (
      <>
        <b>Your cart</b>
        <p>2 items · $48</p>
        <Btn>Check out</Btn>
        <Btn kind="quiet">Keep shopping</Btn>
      </>
    ),
    bad: (
      <>
        <b>Your cart</b>
        <p>2 items · $48</p>
        <div className="mk-flaw mk-stack">
          <Btn>Check out</Btn>
          <Btn>Keep shopping</Btn>
          <Btn>Save for later</Btn>
        </div>
      </>
    ),
    goodAlt: 'one strong Check out button and a quiet Keep shopping link',
    badAlt: 'three equally strong buttons',
    rule: 'One main button per screen',
    why: 'When everything shouts, nothing stands out. Make the most important action strong and the rest quiet.',
  },
  {
    id: 'label-spacing',
    ask: 'Which form is easier to read?',
    good: (
      <>
        <div className="mk-field">
          <small>Name</small>
          <span className="mk-input" />
        </div>
        <div className="mk-field" style={{ marginTop: 14 }}>
          <small>Email</small>
          <span className="mk-input" />
        </div>
      </>
    ),
    bad: (
      <>
        <div className="mk-field" style={{ gap: 12 }}>
          <small>Name</small>
          <span className="mk-input" />
          <small className="mk-flaw">Email</small>
          <span className="mk-input" />
        </div>
      </>
    ),
    goodAlt: 'each label sits close to its own box',
    badAlt: 'labels float halfway between two boxes',
    rule: 'Things that belong together sit together',
    why: 'On the weaker one, "Email" is the same distance from both boxes, so your eye has to guess. Small gap inside a group, bigger gap between groups.',
  },
  {
    id: 'contrast',
    ask: 'Which one can you read outside in the sun?',
    good: (
      <>
        <b>Flight LX 38</b>
        <p style={{ color: '#4b5168' }}>Gate B22 · boards 14:05</p>
        <Btn>Show ticket</Btn>
      </>
    ),
    bad: (
      <>
        <b>Flight LX 38</b>
        <p className="mk-flaw" style={{ color: '#c3c8d8' }}>
          Gate B22 · boards 14:05
        </p>
        <Btn>Show ticket</Btn>
      </>
    ),
    goodAlt: 'dark grey gate and time',
    badAlt: 'very pale grey gate and time',
    rule: 'Text needs strong contrast',
    why: 'Pale grey looks elegant and nobody can read it. Aim for a contrast of at least 4.5 to 1 for normal text.',
  },
  {
    id: 'error-help',
    ask: 'Which error helps you fix it?',
    good: (
      <div className="mk-field">
        <small>Email</small>
        <span className="mk-input is-bad">sam.mail.com</span>
        <small style={{ color: '#b3261e' }}>Add an @, like sam@mail.com</small>
      </div>
    ),
    bad: (
      <div className="mk-field">
        <small>Email</small>
        <span className="mk-input is-bad">sam.mail.com</span>
        <small className="mk-flaw" style={{ color: '#b3261e' }}>
          Error 422: invalid input
        </small>
      </div>
    ),
    goodAlt: 'the message says to add an @ sign, with an example',
    badAlt: 'the message says Error 422, invalid input',
    rule: 'Say how to fix it',
    why: 'A good error says what is wrong and what to do next, in normal words. Error numbers are for programmers.',
  },
  {
    id: 'empty-state',
    ask: 'You just signed up. Which empty screen is better?',
    good: (
      <div className="mk-center">
        <b>No projects yet</b>
        <p>Your projects will show up here.</p>
        <Btn>Start a project</Btn>
      </div>
    ),
    bad: (
      <>
        <b>Projects</b>
        <div className="mk-flaw mk-blank" />
      </>
    ),
    goodAlt: 'says there are no projects yet and offers a Start a project button',
    badAlt: 'a title above a blank space',
    rule: 'Empty is a screen too',
    why: 'A blank page looks broken. Every new user sees the empty screen first, so tell them what goes here and give them the first step.',
  },
  {
    id: 'alignment',
    ask: 'Which one feels tidier?',
    good: (
      <>
        <b>Weekly plan</b>
        <p>Three workouts and one rest day.</p>
        <p>Starts on Monday.</p>
        <Btn>Join</Btn>
      </>
    ),
    bad: (
      <>
        <b>Weekly plan</b>
        <div className="mk-flaw">
          <p style={{ textAlign: 'center' }}>Three workouts and one rest day.</p>
          <p style={{ textAlign: 'right' }}>Starts on Monday.</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Btn>Join</Btn>
        </div>
      </>
    ),
    goodAlt: 'everything lines up on the left',
    badAlt: 'lines are left, centered and right',
    rule: 'Pick one edge and stick to it',
    why: 'Your eye follows an invisible line down the left side. Break that line and the page feels messy, even if you cannot say why.',
  },
  {
    id: 'button-words',
    ask: 'Which question can you answer fastest?',
    good: (
      <>
        <b>Delete this photo?</b>
        <p>You can't get it back.</p>
        <Row>
          <Btn kind="quiet">Keep photo</Btn>
          <Btn kind="danger">Delete photo</Btn>
        </Row>
      </>
    ),
    bad: (
      <>
        <b>Are you sure?</b>
        <p>This action will be performed.</p>
        <Row className="mk-flaw">
          <Btn kind="quiet">No</Btn>
          <Btn kind="danger">OK</Btn>
        </Row>
      </>
    ),
    goodAlt: 'buttons say Keep photo and Delete photo',
    badAlt: 'buttons say No and OK',
    rule: 'Buttons say what they do',
    why: 'People skip the text and read the buttons. "Delete photo" makes sense on its own. "OK" does not.',
  },
  {
    id: 'tap-size',
    ask: 'Which one is easier to use with your thumb?',
    good: (
      <>
        <b>Rate your trip</b>
        <Row>
          <Btn kind="quiet">Bad</Btn>
          <Btn kind="quiet">Okay</Btn>
          <Btn kind="quiet">Great</Btn>
        </Row>
      </>
    ),
    bad: (
      <>
        <b>Rate your trip</b>
        <Row className="mk-flaw mk-tight">
          <Btn kind="tiny">Bad</Btn>
          <Btn kind="tiny">Okay</Btn>
          <Btn kind="tiny">Great</Btn>
        </Row>
      </>
    ),
    goodAlt: 'three large buttons with space between them',
    badAlt: 'three tiny buttons packed together',
    rule: 'Make it thumb-sized',
    why: 'A thumb covers about 44 pixels. Smaller or tightly packed buttons mean tapping the wrong one.',
  },
  {
    id: 'price-column',
    ask: 'In which list can you compare prices faster?',
    good: (
      <div className="mk-table">
        <span>Coffee</span>
        <span>$4.50</span>
        <span>Sandwich</span>
        <span>$12.00</span>
        <span>Water</span>
        <span>$2.25</span>
      </div>
    ),
    bad: (
      <div className="mk-flaw">
        <p>Coffee $4.50</p>
        <p>Sandwich $12.00</p>
        <p>Water $2.25</p>
      </div>
    ),
    goodAlt: 'prices line up in a column on the right',
    badAlt: 'prices come right after each name, so they start in different places',
    rule: 'Line numbers up on the right',
    why: 'When the digits stack, the biggest number sticks out at once. Scattered numbers have to be read one by one.',
  },
  {
    id: 'loading',
    ask: 'The page is still loading. Which one feels faster?',
    good: (
      <>
        <b>Messages</b>
        <span className="mk-skel" />
        <span className="mk-skel" style={{ width: '80%' }} />
        <span className="mk-skel" style={{ width: '60%' }} />
      </>
    ),
    bad: (
      <>
        <b>Messages</b>
        <p className="mk-flaw">No messages</p>
      </>
    ),
    goodAlt: 'grey placeholder bars where messages will be',
    badAlt: 'the text No messages while it is still loading',
    rule: 'Loading is not the same as empty',
    why: 'Saying "No messages" before they arrive is a small lie that scares people. Placeholder bars show that something is coming.',
  },
  {
    id: 'type-sizes',
    ask: 'Which card looks more professional?',
    good: (
      <>
        <b style={{ fontSize: 19 }}>Jazz night</b>
        <p>Friday at 8 pm</p>
        <p>Blue Room, Main Street</p>
      </>
    ),
    bad: (
      <div className="mk-flaw">
        <b style={{ fontSize: 15, color: '#8a2be2' }}>Jazz night</b>
        <p style={{ fontSize: 21, color: '#b3261e', fontFamily: 'Georgia, serif' }}>Friday at 8 pm</p>
        <p style={{ fontSize: 11, color: '#0b7a3b', fontStyle: 'italic' }}>Blue Room, Main Street</p>
      </div>
    ),
    goodAlt: 'one large title, and two lines in the same normal size',
    badAlt: 'three sizes, three colors and two typefaces',
    rule: 'Fewer styles, clearer order',
    why: 'Size and color should mean something. Two sizes and one text color are enough here: big for the name, normal for the details.',
  },
  {
    id: 'color-only',
    ask: 'Which one works for someone who is color-blind?',
    good: (
      <div className="mk-table">
        <span>Website</span>
        <span style={{ color: '#0b7a3b' }}>✓ Working</span>
        <span>Payments</span>
        <span style={{ color: '#b3261e' }}>✕ Down</span>
      </div>
    ),
    bad: (
      <div className="mk-table">
        <span>Website</span>
        <span className="mk-flaw mk-dot" style={{ background: '#0b7a3b' }} />
        <span>Payments</span>
        <span className="mk-flaw mk-dot" style={{ background: '#b3261e' }} />
      </div>
    ),
    goodAlt: 'status shown with a symbol and a word',
    badAlt: 'status shown only by a green or red dot',
    rule: 'Never rely on color alone',
    why: 'About 1 in 12 men see red and green as nearly the same. Add a word or a symbol and everybody gets it.',
  },
]
