/** One round of Bug Hunt: code an "AI" wrote, with one bad line to find. */
export interface Bug {
  id: string
  level: 1 | 2 | 3
  /** What the AI was asked to do. The bug is wherever the code doesn't do this. */
  ask: string
  code: string
  /** 1-based lines that count as finding it. The first one is the line `fix` replaces. */
  lines: number[]
  fix: string
  why: string
  /** JS that is true with the fix and false (or throws) without it. The validator runs both. */
  check?: string
}

export const BUGS: Bug[] = [
  // ---------- Level 1: one clear mistake ----------
  {
    id: 'loop-end',
    level: 1,
    ask: 'Add up all the prices.',
    code: `function total(prices) {
  let sum = 0
  for (let i = 0; i <= prices.length; i++) {
    sum = sum + prices[i]
  }
  return sum
}`,
    lines: [3],
    fix: '  for (let i = 0; i < prices.length; i++) {',
    why: 'With 3 prices the spots are 0, 1 and 2. `<=` also visits spot 3, which is empty, and adding an empty spot gives NaN.',
    check: 'total([1, 2, 3]) === 6',
  },
  {
    id: 'one-equals',
    level: 1,
    ask: 'Only admins may open the page.',
    code: `function canOpen(role) {
  if (role = 'admin') {
    return true
  }
  return false
}`,
    lines: [2],
    fix: "  if (role === 'admin') {",
    why: 'One `=` means "put this value in". So everybody becomes an admin! Comparing needs `===`.',
    check: "canOpen('guest') === false && canOpen('admin') === true",
  },
  {
    id: 'no-return',
    level: 1,
    ask: 'Give back double the number.',
    code: `function double(n) {
  const result = n * 2
  result
}`,
    lines: [3],
    fix: '  return result',
    why: 'The answer is worked out, then dropped on the floor. Without `return`, the function hands back undefined.',
    check: 'double(4) === 8',
  },
  {
    id: 'wrong-quotes',
    level: 1,
    ask: 'Greet the player by name.',
    code: `function greet(name) {
  const punctuation = '!'
  const hello = 'Welcome back, \${name}'
  return hello + punctuation
}`,
    lines: [3],
    fix: '  const hello = `Welcome back, ${name}`',
    why: 'Filling in `${name}` only works inside backticks. With normal quotes the player literally sees ${name} on the screen.',
    check: "greet('Sam') === 'Welcome back, Sam!'",
  },
  {
    id: 'age-edge',
    level: 1,
    ask: 'People who are 18 or older can sign up.',
    code: `function canSignUp(age) {
  if (age > 18) {
    return true
  }
  return false
}`,
    lines: [2],
    fix: '  if (age >= 18) {',
    why: '"18 or older" includes 18. `>` locks out everyone who is exactly 18. Always try the edge number.',
    check: 'canSignUp(18) === true && canSignUp(17) === false',
  },
  {
    id: 'discount',
    level: 1,
    ask: 'Return the price after the discount. 20% off $50 should be $40.',
    code: `function salePrice(price, percentOff) {
  const discount = price * (percentOff / 100)
  return discount
}`,
    lines: [3],
    fix: '  return price - discount',
    why: 'It returns how much you save ($10), not what you pay ($40). The example in the request catches this in one second.',
    check: 'salePrice(50, 20) === 40',
  },
  {
    id: 'last-item',
    level: 1,
    ask: 'Return the newest message (the last one in the list).',
    code: `function newest(messages) {
  const lastSpot = messages.length
  return messages[lastSpot]
}`,
    lines: [2, 3],
    fix: '  const lastSpot = messages.length - 1',
    why: 'Counting starts at 0, so a list of 3 ends at spot 2. `length` points one past the end.',
    check: "newest(['a', 'b', 'c']) === 'c'",
  },
  {
    id: 'average',
    level: 1,
    ask: 'Return the average score.',
    code: `function average(scores) {
  let sum = 0
  for (const score of scores) {
    sum += score
  }
  return sum / 2
}`,
    lines: [6],
    fix: '  return sum / scores.length',
    why: 'Dividing by 2 is only right when there are exactly 2 scores. It would even pass a lazy test with two numbers.',
    check: 'average([3, 6, 9]) === 6',
  },

  // ---------- Level 2: looks right, isn't ----------
  {
    id: 'sort-numbers',
    level: 2,
    ask: 'Return the scores from lowest to highest.',
    code: `function lowToHigh(scores) {
  const copy = [...scores]
  copy.sort()
  return copy
}`,
    lines: [3],
    fix: '  copy.sort((a, b) => a - b)',
    why: 'Plain `sort()` sorts like words, so 100 comes before 9. Numbers need `(a, b) => a - b`.',
    check: 'JSON.stringify(lowToHigh([9, 100, 20])) === "[9,20,100]"',
  },
  {
    id: 'shared-list',
    level: 2,
    ask: 'Return a new list with the tag added. Leave the original list alone.',
    code: `function addTag(tags, tag) {
  const next = tags
  next.push(tag)
  return next
}`,
    lines: [2],
    fix: '  const next = [...tags]',
    why: '`next = tags` is a second name for the same list, not a copy. So the original changes too. `[...tags]` makes a real copy.',
    check: "(() => { const a = ['x']; const b = addTag(a, 'y'); return a.length === 1 && b.length === 2 })()",
  },
  {
    id: 'text-number',
    level: 2,
    ask: 'The form gives the age as text, like "20". Return the age next year.',
    code: `function nextYear(ageText) {
  const age = ageText
  const older = age + 1
  return older
}`,
    lines: [2, 3],
    fix: '  const age = Number(ageText)',
    why: 'Text plus a number glues them together: "20" + 1 is "201". Turn form text into a number first.',
    check: "nextYear('20') === 21",
  },
  {
    id: 'curly-filter',
    level: 2,
    ask: 'Keep only the finished quests.',
    code: `function finished(quests) {
  const done = quests.filter((quest) => {
    quest.done === true
  })
  return done
}`,
    lines: [3],
    fix: '    return quest.done === true',
    why: 'Once an arrow function has `{ }`, it needs `return`. Without it, every quest gets "undefined", which counts as no, so the list is always empty.',
    check: 'finished([{ done: true }, { done: false }]).length === 1',
  },
  {
    id: 'no-await',
    level: 2,
    ask: "Load the user, then return the user's name.",
    code: `async function loadName(api) {
  const user = api.getUser()
  const name = user.name
  return name
}`,
    lines: [2],
    fix: '  const user = await api.getUser()',
    why: 'Loading takes time. Without `await` you get a promise (an "it\'s on the way" ticket), and a ticket has no name.',
    check: "(await loadName({ getUser: async () => ({ name: 'Sam' }) })) === 'Sam'",
  },
  {
    id: 'zero-default',
    level: 2,
    ask: 'Use 5 when no volume is set. 0 means mute and must stay 0.',
    code: `function getVolume(settings) {
  const saved = settings.volume
  const volume = saved || 5
  return volume
}`,
    lines: [3],
    fix: '  const volume = saved ?? 5',
    why: '`||` treats 0 as "nothing", so mute jumps to 5. `??` only steps in when the value is really missing.',
    check: 'getVolume({ volume: 0 }) === 0 && getVolume({}) === 5',
  },
  {
    id: 'search-case',
    level: 2,
    ask: 'Search names. Big and small letters should not matter.',
    code: `function search(names, typed) {
  const query = typed.toLowerCase()
  return names.filter((name) => {
    return name.includes(query)
  })
}`,
    lines: [4],
    fix: '    return name.toLowerCase().includes(query)',
    why: 'Only the typed text was made lowercase. "Sam" still has a big S, so searching "sam" finds nobody. Both sides must match.',
    check: "search(['Sam', 'Ana'], 'SAM').length === 1",
  },
  {
    id: 'some-every',
    level: 2,
    ask: 'The Send button works only when every field is filled in.',
    code: `function canSend(fields) {
  const isFilled = (text) => text.trim() !== ''
  return fields.some(isFilled)
}`,
    lines: [3],
    fix: '  return fields.every(isFilled)',
    why: '`some` means "at least one". One filled field would unlock the button. The request says every field.',
    check: "canSend(['hi', '']) === false && canSend(['hi', 'yo']) === true",
  },

  // ---------- Level 3: works in the demo, hurts later ----------
  {
    id: 'sql-injection',
    level: 3,
    ask: 'Find a user by the email they typed. Must be safe.',
    code: `async function findUser(db, email) {
  const clean = email.trim()
  const sql = \`SELECT * FROM users WHERE email = '\${clean}'\`
  const rows = await db.query(sql)
  return rows[0]
}`,
    lines: [3, 4],
    fix: "  const sql = { text: 'SELECT * FROM users WHERE email = $1', values: [clean] }",
    why: 'The typed text becomes part of the command, so someone can type SQL and read your whole database. This is SQL injection. Send the value separately.',
    check: "(await findUser({ query: async (q) => [typeof q === 'object' && !q.text.includes('OR')] }, \"x' OR '1'='1\")) === true",
  },
  {
    id: 'secret-key',
    level: 3,
    ask: 'Call the weather service from our web page. Keep our key private.',
    code: `// weather.js (runs in the visitor's browser)
const key = 'my-private-key-123'
const url = '/weather?city='

export async function getWeather(city) {
  const res = await fetch(url + city, { headers: { key } })
  return res.json()
}`,
    lines: [2, 6],
    fix: '// (key removed: our own server adds it before calling the service)',
    why: 'Anything in browser code can be read by any visitor. The key has to live on your server, which makes the call for you.',
  },
  {
    id: 'async-foreach',
    level: 3,
    ask: 'Save every photo, then return how many were saved.',
    code: `async function saveAll(photos, save) {
  let saved = 0
  photos.forEach(async (photo) => { await save(photo); saved++ })
  return saved
}`,
    lines: [3],
    fix: '  for (const photo of photos) { await save(photo); saved++ }',
    why: '`forEach` does not wait. The function returns 0 while photos are still uploading. A `for...of` loop with `await` really waits.',
    check: '(await saveAll([1, 2], async () => {})) === 2',
  },
  {
    id: 'swallowed-error',
    level: 3,
    ask: 'Return true only if the payment worked.',
    code: `async function pay(card, amount) {
  try {
    await card.charge(amount)
    return true
  } catch (error) {
    console.log('payment problem', error.message)
    return true
  }
}`,
    lines: [7],
    fix: '    return false',
    why: 'When the card is declined, the code still says it worked. You ship the order for free. Always read the error path.',
    check: "(await pay({ charge: async () => { throw new Error('declined') } }, 5)) === false",
  },
  {
    id: 'no-owner-check',
    level: 3,
    ask: 'Only the person who wrote a post can delete it.',
    code: `function deletePost(user, post, posts) {
  if (!user) {
    throw new Error('Please log in')
  }
  return posts.filter((p) => p.id !== post.id)
}`,
    lines: [2],
    fix: '  if (!user || user.id !== post.authorId) {',
    why: "It checks that you are logged in, not that the post is yours. Any user could delete anyone's post. Missing permission checks are the number 1 web security problem.",
    check:
      '(() => { try { deletePost({ id: 2 }, { id: 9, authorId: 1 }, [{ id: 9 }]); return false } catch { return deletePost({ id: 1 }, { id: 9, authorId: 1 }, [{ id: 9 }]).length === 0 } })()',
  },
  {
    id: 'splice-loop',
    level: 3,
    ask: 'Remove every finished task from the list.',
    code: `function clearDone(tasks) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done) {
      tasks.splice(i, 1)
    }
  }
  return tasks
}`,
    lines: [2, 4],
    fix: '  for (let i = tasks.length - 1; i >= 0; i--) {',
    why: 'Removing an item slides the rest left, and the loop steps over the next one. Two finished tasks in a row? One survives. Going backwards (or using `filter`) fixes it.',
    check: 'clearDone([{ done: true }, { done: true }]).length === 0',
  },
  {
    id: 'money-math',
    level: 3,
    ask: 'Check that two payments add up to the bill.',
    code: `function isPaid(first, second, bill) {
  const paid = first + second
  return paid === bill
}`,
    lines: [2, 3],
    fix: '  const paid = Math.round((first + second) * 100) / 100',
    why: 'Computers store decimals slightly off: 0.1 + 0.2 is 0.30000000000000004. Round to cents, or better, store money as whole cents.',
    check: 'isPaid(0.1, 0.2, 0.3) === true',
  },
  {
    id: 'month-zero',
    level: 3,
    ask: 'Return the date of Christmas for a year.',
    code: `function christmas(year) {
  const month = 12
  const day = 25
  return new Date(year, month, day)
}`,
    lines: [2, 4],
    fix: '  const month = 11',
    why: 'JavaScript counts months from 0, so December is 11. Month 12 quietly rolls over to January of the next year. No error, just a wrong date.',
    check: 'christmas(2026).getMonth() === 11 && christmas(2026).getFullYear() === 2026',
  },
  {
    id: 'inner-html',
    level: 3,
    ask: 'Show a comment that a visitor typed.',
    code: `function showComment(box, comment) {
  const text = comment.text.trim()
  box.className = 'comment'
  box.innerHTML = text
}`,
    lines: [4],
    fix: '  box.textContent = text',
    why: "A visitor could type HTML that runs code in everyone else's browser (called XSS). `textContent` shows it as plain, harmless text.",
    check: "(() => { const box = {}; showComment(box, { text: '<img>' }); return box.innerHTML === undefined && box.textContent === '<img>' })()",
  },
]
