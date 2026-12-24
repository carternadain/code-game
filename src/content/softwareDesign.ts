import type { Realm } from '../types'

/** Software design: shaping data and code so features are easy to add and hard to break. */
export const softwareDesign: Realm = {
  id: 'software',
  name: 'Blueprint Room',
  topic: 'Software Design & Choosing Data Structures',
  icon: '📐',
  glyph: 'PLAN',
  color: '#6c5ce7',
  when: 'Month 6',
  blurb: 'The decisions you make before any code: what the data looks like, which structure fits, where to split things, and how to explain the trade-offs.',
  lessons: [
    {
      id: 'sw-1',
      title: 'Start With the Data',
      minutes: 16,
      uses: ['js-4', 'sql-3', 'ac-2'],
      steps: [
        {
          kind: 'concept',
          title: 'Get the nouns right and the code gets easy',
          eli5: 'Data is the **foundation of the house**. You can repaint a wall any day. Moving the foundation means lifting the whole house.',
          body: `
Before you ask AI to build anything, find the **nouns** in the idea:

> "**Members** book **classes**. A class has a **teacher** and a limit."

Then answer three things for each:

1. **What do we store?** Class: title, start time, limit.
2. **How do they connect?** One teacher has many classes. Members and classes are many-to-many, so you need something in between: a **booking**.
3. **Where is the truth?** Each fact lives in **one** place.

## The copy trap
If you copy the teacher's name into every class, a name change means updating 200 rows, and missing one. Store \`teacherId\` and look the name up.

## The calculated trap
Don't store "spots left". You can work it out: limit minus bookings. Stored copies go stale.
`,
        },
        {
          kind: 'visual',
          title: 'From a sentence to a shape',
          frames: [
            {
              caption: 'The idea in plain words. Underline the nouns.',
              lanes: [
                { title: 'Idea', items: ['Members book classes', 'A class has a teacher', 'A class has a limit'], highlight: [0, 1, 2] },
                { title: 'Shape', items: [] },
              ],
            },
            {
              caption: 'Each noun becomes a thing we store.',
              lanes: [
                { title: 'Idea', items: ['Members book classes', 'A class has a teacher', 'A class has a limit'] },
                { title: 'Shape', items: ['member: id, name', 'teacher: id, name', 'class: id, title, limit'], highlight: [0, 1, 2] },
              ],
            },
            {
              caption: 'One teacher, many classes: the class remembers its teacher by id.',
              lanes: [
                { title: 'Idea', items: ['Members book classes', 'A class has a teacher', 'A class has a limit'], highlight: [1] },
                { title: 'Shape', items: ['member: id, name', 'teacher: id, name', 'class: id, title, limit, teacherId'], highlight: [2] },
              ],
            },
            {
              caption: 'Many members, many classes: that needs a middle piece, the **booking**.',
              lanes: [
                { title: 'Idea', items: ['Members book classes', 'A class has a teacher', 'A class has a limit'], highlight: [0] },
                {
                  title: 'Shape',
                  items: ['member: id, name', 'teacher: id, name', 'class: id, title, limit, teacherId', 'booking: memberId, classId'],
                  highlight: [3],
                },
              ],
            },
            {
              caption: '"Spots left" is **not** stored. Count the bookings and it can never be wrong.',
              lanes: [
                { title: 'Question', items: ['Spots left in yoga?'], highlight: [0] },
                { title: 'Answer', items: ['limit 10', 'minus 7 bookings', '= 3'], highlight: [2] },
              ],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'The AI gives each order a `customerEmail`, `customerName` and `customerPhone`. What do you ask?',
          options: [
            '"Can you add the customer\'s address too?"',
            '"Should an order store a customerId, so those details live in one place?"',
            '"Can you rename them?"',
            'Nothing, more data is better',
          ],
          answer: 1,
          explain:
            'Copied details drift apart. (One good exception: the price paid **should** be copied onto the order, because it must not change when the product price does.)',
        },
        {
          kind: 'code',
          lang: 'javascript',
          title: 'Guided: spots left',
          instructions: `
Data is split into \`classes\` and \`bookings\`. Write \`spotsLeft(classId, classes, bookings)\`.

1. find the class (done for you)
2. count the bookings with that \`classId\`
3. return the limit minus the count
`,
          starter: `function spotsLeft(classId, classes, bookings) {\n  const theClass = classes.find((c) => c.id === classId)\n  // count the bookings, then subtract\n}\n\nconsole.log(spotsLeft(1, [{ id: 1, title: 'Yoga', limit: 3 }], [{ memberId: 7, classId: 1 }]))\n`,
          tests: `const classes = [{ id: 1, title: 'Yoga', limit: 3 }, { id: 2, title: 'Boxing', limit: 1 }]
const bookings = [{ memberId: 7, classId: 1 }, { memberId: 8, classId: 1 }, { memberId: 7, classId: 2 }]
test('counts only that class', () => expect(spotsLeft(1, classes, bookings)).toBe(1))
test('a full class has 0', () => expect(spotsLeft(2, classes, bookings)).toBe(0))
test('no bookings yet', () => expect(spotsLeft(1, classes, [])).toBe(3))`,
          hint: 'const taken = bookings.filter((b) => b.classId === classId).length; return theClass.limit - taken',
          solution: `function spotsLeft(classId, classes, bookings) {\n  const theClass = classes.find((c) => c.id === classId)\n  const taken = bookings.filter((b) => b.classId === classId).length\n  return theClass.limit - taken\n}\n`,
        },
        {
          kind: 'code',
          lang: 'javascript',
          title: 'Your turn: untangle the copies',
          instructions: `
An AI stored orders with the customer copied into each one:
\`\`\`
{ id: 1, total: 20, customerEmail: 'ada@x.com', customerName: 'Ada' }
\`\`\`
Write \`splitOrders(flat)\` that returns \`{ customers, orders }\`:

- \`customers\`: each email **once**, as \`{ id, email, name }\`, with ids 1, 2, 3… in the order they first appear
- \`orders\`: \`{ id, total, customerId }\`
`,
          starter: `function splitOrders(flat) {\n  const customers = []\n  const orders = []\n  \n  return { customers, orders }\n}\n`,
          tests: `const flat = [
  { id: 1, total: 20, customerEmail: 'ada@x.com', customerName: 'Ada' },
  { id: 2, total: 5, customerEmail: 'bo@x.com', customerName: 'Bo' },
  { id: 3, total: 9, customerEmail: 'ada@x.com', customerName: 'Ada' },
]
test('each customer appears once', () => expect(splitOrders(flat).customers).toEqual([{ id: 1, email: 'ada@x.com', name: 'Ada' }, { id: 2, email: 'bo@x.com', name: 'Bo' }]))
test('orders point at customers', () => expect(splitOrders(flat).orders).toEqual([{ id: 1, total: 20, customerId: 1 }, { id: 2, total: 5, customerId: 2 }, { id: 3, total: 9, customerId: 1 }]))
test('empty in, empty out', () => expect(splitOrders([])).toEqual({ customers: [], orders: [] }))`,
          hint: 'For each order: look for a customer with that email. If there is none, create one with id customers.length + 1 and push it. Then push the order with customerId.',
          solution: `function splitOrders(flat) {\n  const customers = []\n  const orders = []\n  for (const o of flat) {\n    let customer = customers.find((c) => c.email === o.customerEmail)\n    if (!customer) {\n      customer = { id: customers.length + 1, email: o.customerEmail, name: o.customerName }\n      customers.push(customer)\n    }\n    orders.push({ id: o.id, total: o.total, customerId: customer.id })\n  }\n  return { customers, orders }\n}\n`,
        },
      ],
    },
    {
      id: 'sw-2',
      title: 'Which Data Structure? Ask What You Do Most',
      minutes: 20,
      uses: ['sw-1', 'dsa-1', 'dsa-2', 'dsa-ll'],
      steps: [
        {
          kind: 'concept',
          title: 'Choose by the question you ask most',
          eli5: "You don't pick a container by looking at the thing. You pick by **how you'll reach for it**. Spices go in a rack, coats on hooks, dirty plates in a stack.",
          body: `
AI usually reaches for a plain list. Often fine. Your job is to notice when it isn't. Ask: **what will we do most often?**

- "Show them in order" → **array**
- "Find one by its id" → **Map** (or an object)
- "Have I seen this before?" → **Set**
- "First come, first served" → **queue**
- "Undo the last thing" → **stack**
- "Always take the most urgent" → **heap** (priority queue)
- "Folders inside folders" → **tree**
- "Who is connected to whom?" → **graph**

## When does it matter?
With 20 items, anything works. With 100,000, searching a list inside a loop can turn a blink into minutes.

> The smell to look for in AI code: \`.find()\`, \`.includes()\` or \`.filter()\` **inside a loop**.
`,
        },
        {
          kind: 'visual',
          title: 'A list searched inside a loop',
          code: `for (const order of orders) {
  const c = customers.find(
    (c) => c.id === order.customerId
  )
}`,
          frames: [
            {
              line: 1,
              caption: 'Take the first order. We need its customer.',
              lanes: [
                { title: 'Order', items: ['customer 4'], highlight: [0] },
                { title: 'Customers (list)', items: ['1', '2', '3', '4'], layout: 'row' },
                { title: 'Looks so far', items: ['0'] },
              ],
            },
            {
              line: 2,
              caption: '`find` starts at the beginning and checks each one.',
              lanes: [
                { title: 'Order', items: ['customer 4'] },
                { title: 'Customers (list)', items: ['1', '2', '3', '4'], layout: 'row', highlight: [0, 1, 2, 3] },
                { title: 'Looks so far', items: ['4'] },
              ],
            },
            {
              line: 1,
              caption: 'Next order: start from the beginning **again**.',
              lanes: [
                { title: 'Order', items: ['customer 3'], highlight: [0] },
                { title: 'Customers (list)', items: ['1', '2', '3', '4'], layout: 'row', highlight: [0, 1, 2] },
                { title: 'Looks so far', items: ['7'] },
              ],
            },
            {
              caption: 'Now use a **Map**: one labelled drawer per id. Build it once.',
              lanes: [
                { title: 'Order', items: ['customer 4'] },
                { title: 'Customers (Map)', items: ['1 → Ada', '2 → Bo', '3 → Cy', '4 → Di'], highlight: [0, 1, 2, 3] },
                { title: 'Looks so far', items: ['0'] },
              ],
            },
            {
              caption: 'Each order opens exactly one drawer. With 10,000 orders and 10,000 customers: about 10,000 looks instead of up to 100 million.',
              lanes: [
                { title: 'Order', items: ['customer 4'] },
                { title: 'Customers (Map)', items: ['1 → Ada', '2 → Bo', '3 → Cy', '4 → Di'], highlight: [3] },
                { title: 'Looks so far', items: ['1'], highlight: [0] },
              ],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'A photo editor needs an Undo button. Which structure?',
          options: ['Set', 'Stack', 'Queue', 'Graph'],
          answer: 1,
          explain: 'Undo removes the **most recent** change first: last in, first out. That is a stack.',
        },
        {
          kind: 'quiz',
          prompt: 'You process sign-up emails and must never email the same address twice. Which structure answers "have I already sent this one"?',
          options: ['Array', 'Stack', 'Set', 'Tree'],
          answer: 2,
          explain: 'A Set answers "is it in here?" in one step, however big it gets.',
        },
        {
          kind: 'quiz',
          prompt: 'A hospital waiting room treats the most urgent patient next, not the first to arrive. Which structure?',
          options: ['Queue', 'Heap (priority queue)', 'Array sorted once in the morning', 'Set'],
          answer: 1,
          explain: 'New patients keep arriving. A heap always hands you the most urgent one quickly, without re-sorting everybody.',
        },
        {
          kind: 'code',
          lang: 'javascript',
          title: "Speed up the AI's code",
          instructions: `
The AI wrote \`attachNames\`. It's correct but slow: it searches the customer list again for every order.

Rewrite it with a \`Map\`:
1. build \`new Map()\` from customer id to name, **once**
2. look each order up with \`.get()\`

A test counts how often you read from the customer list, so \`.find()\` in the loop won't pass.
`,
          starter: `function attachNames(orders, customers) {\n  return orders.map((order) => {\n    const customer = customers.find((c) => c.id === order.customerId)\n    return { id: order.id, name: customer.name }\n  })\n}\n`,
          tests: `test('still gives the right answer', () => expect(attachNames([{ id: 1, customerId: 2 }, { id: 2, customerId: 1 }], [{ id: 1, name: 'Ada' }, { id: 2, name: 'Bo' }])).toEqual([{ id: 1, name: 'Bo' }, { id: 2, name: 'Ada' }]))
test('does not search the list again and again', () => {
  let reads = 0
  const customers = Array.from({ length: 300 }, (_, i) => ({ get id() { reads++; return i }, name: 'c' + i }))
  const orders = Array.from({ length: 300 }, (_, i) => ({ id: i, customerId: 299 - i }))
  const out = attachNames(orders, customers)
  expect(out[0].name).toBe('c299')
  expect(reads).toBeLessThan(1000)
})`,
          hint: 'const names = new Map(customers.map((c) => [c.id, c.name])) goes above the loop. Then name: names.get(order.customerId)',
          solution: `function attachNames(orders, customers) {\n  const names = new Map(customers.map((c) => [c.id, c.name]))\n  return orders.map((order) => ({ id: order.id, name: names.get(order.customerId) }))\n}\n`,
        },
      ],
    },
    {
      id: 'sw-3',
      title: 'Split It So It Can Change',
      minutes: 18,
      uses: ['sw-1', 'ac-5', 'test-1'],
      steps: [
        {
          kind: 'concept',
          title: 'One reason to change',
          eli5: "A good kitchen has **stations**: chopping, cooking, plating. If one person does it all in one bowl, you can't change the sauce without redoing the salad.",
          body: `
AI is happy to write one 200-line function that checks, calculates, saves and emails. It works today. Next month you change the email and break the price.

## Three questions for any piece of code
1. **Can I say what it does without "and"?** "Works out the total **and** saves it **and** sends an email" is three pieces.
2. **Can I test it alone?** If you need a database to test a sum, the sum is in the wrong place.
3. **If this changes, what else must?** The shorter the list, the better. This is called **low coupling**.

## A shape that works almost everywhere
- **Rules** in the middle: plain functions, data in, answer out
- **Outside world** at the edges: database, network, clock, email

Hand the outside pieces *in* as arguments. Then a test can hand in a fake one.

> Don't split too early. Two clear lines don't need their own file. Split when a piece has its own reason to change.
`,
        },
        {
          kind: 'visual',
          title: 'Untangling one big function',
          frames: [
            {
              caption: 'One function does everything. Changing any line risks all of it.',
              lanes: [{ title: 'checkout()', items: ['add up prices', 'apply discount', 'save to database', 'send email'], highlight: [0, 1, 2, 3] }],
            },
            {
              caption: 'Which parts are **rules**? They only need data in and give an answer out.',
              lanes: [{ title: 'checkout()', items: ['add up prices', 'apply discount', 'save to database', 'send email'], highlight: [0, 1] }],
            },
            {
              caption: 'Move them out. You can test them in a millisecond, with nothing installed.',
              lanes: [
                { title: 'priceOrder() : rules', items: ['add up prices', 'apply discount'], highlight: [0, 1] },
                { title: 'checkout()', items: ['priceOrder()', 'save to database', 'send email'] },
              ],
            },
            {
              caption: 'Hand the outside pieces in. The real app passes the real ones, and a test passes fakes.',
              lanes: [
                { title: 'priceOrder() : rules', items: ['add up prices', 'apply discount'] },
                { title: 'checkout(order, { save, email })', items: ['priceOrder()', 'save(…)', 'email(…)'], highlight: [1, 2] },
              ],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'Which function is easiest to test?',
          options: [
            'One that reads the price from the live database',
            'One that takes items and returns a total',
            'One that checks the current time inside',
            'One that sends an email and returns nothing',
          ],
          answer: 1,
          explain: 'Data in, answer out. No setup, no waiting, and the same answer every time.',
        },
        {
          kind: 'code',
          lang: 'javascript',
          title: 'Split the checkout',
          instructions: `
Split this tangle into two functions:

1. \`priceOrder(items)\`: **rules only**. Add up \`price * qty\`, and take 10% off when the total is **100 or more**. Returns the number.
2. \`checkout(items, { save, email })\`: calls \`priceOrder\`, then \`save(total)\`, then \`email('Your total is ' + total)\`, and returns the total.

The starter calls \`realDatabase\`, which doesn't exist here. That's exactly why it can't be tested.
`,
          starter: `function checkout(items) {\n  let total = 0\n  for (const item of items) total += item.price * item.qty\n  if (total >= 100) total = total * 0.9\n  realDatabase.save(total)\n  realMailer.send('Your total is ' + total)\n  return total\n}\n`,
          tests: `test('rules work on their own', () => expect(priceOrder([{ price: 10, qty: 2 }, { price: 5, qty: 1 }])).toBe(25))
test('discount starts at exactly 100', () => expect(priceOrder([{ price: 50, qty: 2 }])).toBe(90))
test('checkout saves and emails through what you hand it', () => {
  const calls = []
  const total = checkout([{ price: 10, qty: 1 }], { save: (t) => calls.push(['save', t]), email: (m) => calls.push(['email', m]) })
  expect(total).toBe(10)
  expect(calls).toEqual([['save', 10], ['email', 'Your total is 10']])
})`,
          hint: 'Move the loop and the discount into priceOrder and return total. Then function checkout(items, { save, email }) { const total = priceOrder(items); save(total); … }',
          solution: `function priceOrder(items) {\n  let total = 0\n  for (const item of items) total += item.price * item.qty\n  return total >= 100 ? total * 0.9 : total\n}\n\nfunction checkout(items, { save, email }) {\n  const total = priceOrder(items)\n  save(total)\n  email('Your total is ' + total)\n  return total\n}\n`,
        },
      ],
    },
    {
      id: 'sw-4',
      title: 'Make Mistakes Impossible',
      minutes: 16,
      uses: ['sw-1', 'ts-3', 'ux-4'],
      steps: [
        {
          kind: 'concept',
          title: "If it can't happen, make it unwritable",
          eli5: "A plug that **only fits one way** needs no warning sticker. Good design means the wrong way doesn't fit.",
          body: `
AI often models a screen like this:
\`\`\`
{ loading: boolean, error?: string, quests?: Quest[] }
\`\`\`
That allows nonsense: loading **and** failed **and** full of data. Every part of the app now has to guess which one wins.

Describe only the situations that are real:
\`\`\`
type QuestView =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; quests: string[] }
\`\`\`
Now \`message\` exists **only** when there's an error, and TypeScript stops you reading it anywhere else. This is a **discriminated union**.

## Why this matters more with AI
Types are rules the computer checks on every change, by you or by AI. A strong type catches a wrong edit in a second, before you even read it.
`,
        },
        {
          kind: 'quiz',
          prompt: 'With `{ loading: boolean, error?: string, data?: string[] }`, which of these can the code create by accident?',
          options: ['Only sensible states', 'loading true, with an error, and with data at the same time', 'Nothing, booleans are safe', 'It will not compile'],
          answer: 1,
          explain: 'Three separate switches make eight combinations. Only a few make sense, and nothing stops the rest.',
        },
        {
          kind: 'code',
          lang: 'typescript',
          title: 'Guided: describe the screen',
          instructions: `
\`QuestView\` has two situations. Add the third, then handle it.

1. Add \`| { status: 'error'; message: string }\` to the type
2. In \`describe\`, add a case for \`'error'\` that returns \`'Problem: ' + view.message\`
`,
          starter: `type QuestView =\n  | { status: 'loading' }\n  | { status: 'ready'; quests: string[] }\n\nfunction describe(view: QuestView): string {\n  switch (view.status) {\n    case 'loading':\n      return 'Loading…'\n    case 'ready':\n      return view.quests.length + ' quests'\n  }\n}\n\nconsole.log(describe({ status: 'loading' }))\n`,
          tests: `test('loading', () => expect(describe({ status: 'loading' })).toBe('Loading…'))
test('ready', () => expect(describe({ status: 'ready', quests: ['a', 'b'] })).toBe('2 quests'))
test('error shows its message', () => expect(describe({ status: 'error', message: 'No wifi' })).toBe('Problem: No wifi'))`,
          hint: "case 'error': return 'Problem: ' + view.message",
          solution: `type QuestView =\n  | { status: 'loading' }\n  | { status: 'error'; message: string }\n  | { status: 'ready'; quests: string[] }\n\nfunction describe(view: QuestView): string {\n  switch (view.status) {\n    case 'loading':\n      return 'Loading…'\n    case 'error':\n      return 'Problem: ' + view.message\n    case 'ready':\n      return view.quests.length + ' quests'\n  }\n}\n`,
        },
        {
          kind: 'code',
          lang: 'typescript',
          title: 'Your turn: an order that makes sense',
          instructions: `
An order is one of:
- \`'cart'\`, nothing extra
- \`'paid'\`, with \`paidAt: string\`
- \`'shipped'\`, with \`paidAt: string\` **and** \`tracking: string\`

1. Write the \`Order\` type as a union on \`status\`
2. Write \`ship(order, tracking)\`: a paid order becomes shipped and keeps its \`paidAt\`. Anything else is returned unchanged

Notice you can't build a shipped order without a tracking code.
`,
          starter: `// type Order = ...\n\nfunction ship(order: Order, tracking: string): Order {\n  \n}\n`,
          tests: `test('a paid order ships', () => expect(ship({ status: 'paid', paidAt: 'Monday' }, 'T1')).toEqual({ status: 'shipped', paidAt: 'Monday', tracking: 'T1' }))
test('a cart cannot ship', () => expect(ship({ status: 'cart' }, 'T1')).toEqual({ status: 'cart' }))
test('shipping twice keeps the first tracking code', () => expect(ship({ status: 'shipped', paidAt: 'Monday', tracking: 'T1' }, 'T2')).toEqual({ status: 'shipped', paidAt: 'Monday', tracking: 'T1' }))`,
          hint: "if (order.status !== 'paid') return order. After that line TypeScript knows order.paidAt exists.",
          solution: `type Order =\n  | { status: 'cart' }\n  | { status: 'paid'; paidAt: string }\n  | { status: 'shipped'; paidAt: string; tracking: string }\n\nfunction ship(order: Order, tracking: string): Order {\n  if (order.status !== 'paid') return order\n  return { status: 'shipped', paidAt: order.paidAt, tracking }\n}\n`,
        },
      ],
    },
    {
      id: 'sw-5',
      title: 'Trade-offs and the One-Page Design',
      minutes: 14,
      uses: ['sw-2', 'sw-3', 'ac-4'],
      steps: [
        {
          kind: 'concept',
          title: 'There is no best, only best for this',
          eli5: "A **sports car or a van?** Neither is better. It depends whether you're racing or moving house. Good engineers say what they're moving.",
          body: `
Ask AI "what's the best database?" and you get a confident answer to a question that has none. Ask instead: **best for what, and what do we give up?**

## The one-page design
Write it before a big feature. It takes ten minutes, and it doubles as an excellent request for AI:

1. **Problem**: who is stuck, and on what?
2. **Not doing**: what we're leaving out on purpose
3. **Data**: the nouns and how they connect
4. **Options**: at least two, with what each one costs
5. **Choice**: which, and **why**
6. **Risks**: what breaks first, and how we'd know

## Two rules of thumb
- **Easy to undo? Decide fast.** Hard to undo (your data's shape, a public API)? Slow down.
- **Start boring.** One app and one database carry you a very long way.
`,
        },
        {
          kind: 'visual',
          title: 'Weighing two options',
          frames: [
            {
              caption: 'Problem: people want to know when someone replies to them.',
              lanes: [
                { title: 'Option A: ask every 30 seconds', items: [] },
                { title: 'Option B: live connection', items: [] },
                { title: 'We need', items: ['Replies within a minute', 'Built by one person'], highlight: [0, 1] },
              ],
            },
            {
              caption: 'What does each one give you?',
              lanes: [
                { title: 'Option A: ask every 30 seconds', items: ['+ an hour of work', '+ hard to break'], highlight: [0, 1] },
                { title: 'Option B: live connection', items: ['+ instant'], highlight: [0] },
                { title: 'We need', items: ['Replies within a minute', 'Built by one person'] },
              ],
            },
            {
              caption: 'And what does each one **cost**?',
              lanes: [
                { title: 'Option A: ask every 30 seconds', items: ['+ an hour of work', '+ hard to break', '- up to 30s late'], highlight: [2] },
                { title: 'Option B: live connection', items: ['+ instant', '- reconnect logic', '- more to run'], highlight: [1, 2] },
                { title: 'We need', items: ['Replies within a minute', 'Built by one person'] },
              ],
            },
            {
              caption: '30 seconds is inside "a minute", so A wins **here**. For a chat app, B would win. Write the reason down.',
              lanes: [
                { title: 'Option A: ask every 30 seconds', items: ['+ an hour of work', '+ hard to break', '- up to 30s late', 'CHOSEN'], highlight: [3] },
                { title: 'Option B: live connection', items: ['+ instant', '- reconnect logic', '- more to run'] },
                { title: 'We need', items: ['Replies within a minute', 'Built by one person'], highlight: [0] },
              ],
            },
          ],
        },
        {
          kind: 'quiz',
          prompt: 'For your first app, the AI suggests eight microservices, a message queue and Kubernetes. What do you say?',
          options: [
            'Great, that is what big companies use',
            '"What problem do we have today that one app and one database can\'t handle?"',
            '"Can we make it ten?"',
            '"Use a different cloud"',
          ],
          answer: 1,
          explain: 'Each extra piece is something to run, pay for and debug. Add it when a real problem asks for it.',
        },
        {
          kind: 'quiz',
          prompt: 'Which decision deserves the most careful thought?',
          options: ['The colour of a button', 'The name of a local variable', 'How customer data is structured', 'Which icon to use'],
          answer: 2,
          explain: "You can change a button in seconds. Changing the shape of data means moving everyone's real data safely.",
        },
        {
          kind: 'explain',
          prompt: 'Write a one-page design for a feature you want. Cover the problem, what you are not doing, the data, two options and your choice.',
          keyPoints: [
            'A real person with a real problem',
            'Something left out on purpose',
            'The nouns and how they connect',
            'Two options with a cost for each',
            'A choice with a reason tied to the problem',
          ],
        },
      ],
    },
    {
      id: 'sw-6',
      title: 'BOSS: Design a Booking System',
      boss: true,
      minutes: 30,
      uses: ['sw-1', 'sw-2', 'sw-3', 'sw-5'],
      steps: [
        {
          kind: 'concept',
          title: 'The brief',
          eli5: 'You are the **architect**. The brief is plain English. Turn it into data, pick the structures, then build the core.',
          body: `
A gym needs class bookings:

- A class has a **limit**.
- A member can't book the **same class twice**.
- When it's full, people join a **waiting list**, first come, first served.
- When someone cancels, the **first** person waiting gets the spot.

Before you code, decide:
- "Is this member already in?" Which structure?
- "Who has waited longest?" Which structure?
`,
        },
        {
          kind: 'quiz',
          prompt: 'Which pair of structures fits?',
          options: ['Two stacks', 'A Set for who is in, a queue for who is waiting', 'A tree and a graph', 'A Set for who is waiting, a stack for who is in'],
          answer: 1,
          explain:
            '"Already in?" is a membership question: Set. "First come, first served" is a queue. An array with `push` and `shift` works fine as a queue at this size.',
        },
        {
          kind: 'code',
          lang: 'javascript',
          title: 'Build the core',
          instructions: `
Write \`createClass(limit)\`. It returns an object with:

- \`book(member)\` → \`'booked'\`, \`'waiting'\` when full, or \`'already in'\` if they're booked **or** waiting
- \`cancel(member)\` → removes them from either place. If that frees a spot, the first person waiting moves in. Returns the name of whoever moved in, or \`null\`
- \`status()\` → \`{ booked: [...], waiting: [...] }\`
`,
          starter: `function createClass(limit) {\n  const booked = new Set()\n  let waiting = []\n\n  return {\n    book(member) {\n      \n    },\n    cancel(member) {\n      \n    },\n    status() {\n      return { booked: [...booked], waiting: [...waiting] }\n    },\n  }\n}\n`,
          tests: `test('books until full, then waits', () => { const c = createClass(1); expect([c.book('Ada'), c.book('Bo')]).toEqual(['booked', 'waiting']) })
test('no double booking', () => { const c = createClass(2); c.book('Ada'); expect(c.book('Ada')).toBe('already in'); expect(c.status().booked).toEqual(['Ada']) })
test('no double waiting', () => { const c = createClass(1); c.book('Ada'); c.book('Bo'); expect(c.book('Bo')).toBe('already in') })
test('first in line gets the free spot', () => { const c = createClass(1); c.book('Ada'); c.book('Bo'); c.book('Cy'); expect(c.cancel('Ada')).toBe('Bo'); expect(c.status()).toEqual({ booked: ['Bo'], waiting: ['Cy'] }) })
test('leaving the waiting list moves nobody', () => { const c = createClass(1); c.book('Ada'); c.book('Bo'); expect(c.cancel('Bo')).toBe(null); expect(c.status()).toEqual({ booked: ['Ada'], waiting: [] }) })
test('cancelling with nobody waiting', () => { const c = createClass(1); c.book('Ada'); expect(c.cancel('Ada')).toBe(null); expect(c.status().booked).toEqual([]) })
test('a stranger cancelling changes nothing', () => { const c = createClass(1); c.book('Ada'); c.book('Bo'); expect(c.cancel('Zed')).toBe(null); expect(c.status()).toEqual({ booked: ['Ada'], waiting: ['Bo'] }) })`,
          hint: 'cancel: if (!booked.has(member)) { waiting = waiting.filter((m) => m !== member); return null }. Otherwise booked.delete(member), const next = waiting.shift(), and if there is one, booked.add(next).',
          solution: `function createClass(limit) {\n  const booked = new Set()\n  let waiting = []\n\n  return {\n    book(member) {\n      if (booked.has(member) || waiting.includes(member)) return 'already in'\n      if (booked.size < limit) {\n        booked.add(member)\n        return 'booked'\n      }\n      waiting.push(member)\n      return 'waiting'\n    },\n    cancel(member) {\n      if (!booked.has(member)) {\n        waiting = waiting.filter((m) => m !== member)\n        return null\n      }\n      booked.delete(member)\n      const next = waiting.shift()\n      if (next === undefined) return null\n      booked.add(next)\n      return next\n    },\n    status() {\n      return { booked: [...booked], waiting: [...waiting] }\n    },\n  }\n}\n`,
        },
        {
          kind: 'explain',
          prompt:
            'Two people press "Book" on the last spot at the same moment. What could go wrong once this runs on a real server, and what would you ask for?',
          keyPoints: [
            'Both requests can see one spot left before either saves',
            'The class ends up over its limit',
            'The database has to enforce it: a transaction, a lock or a constraint',
            'Test it by sending two requests at once',
          ],
        },
      ],
    },
  ],
  comingSoon: ['Design patterns worth knowing (and skipping)', 'Refactoring old code safely', 'Designing an API others will use'],
}
