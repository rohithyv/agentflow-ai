import { parser } from '@lezer/python'

export const samples = [
  {
    title: 'Average of an empty list',
    source: `def calculate_average(numbers):
    total = sum(numbers)
    count = len(numbers)
    return total / count


scores = []
average = calculate_average(scores)
print(f"Average: {average}")`,
    plan: 'Check the divisor and define a result for empty input.',
    bug: 'An empty list sets count to zero. Division raises ZeroDivisionError.',
    fix: (code: string) => code.replace('    total = sum(numbers)', '    if not numbers:\n        return 0.0\n    total = sum(numbers)'),
    review: 'The guard returns 0.0 for empty input. Confirm that zero is the intended default.'
  },
  {
    title: 'Missing colon',
    source: 'def double(value)\n    return value * 2\n\nprint(double(4))',
    plan: 'Inspect the function header and preserve the calculation.',
    bug: 'The function definition needs a colon before the body.',
    fix: (code: string) => code.replace('def double(value)', 'def double(value):'),
    review: 'The header now ends with a colon. The multiplication is unchanged.'
  },
  {
    title: 'Off-by-one index',
    source: 'def show_items(items):\n    for i in range(len(items) + 1):\n        print(items[i])',
    plan: 'Compare the loop bounds with the valid list indices.',
    bug: 'The last iteration accesses items[len(items)], raising IndexError.',
    fix: (code: string) => code.replace('range(len(items) + 1)', 'range(len(items))'),
    review: 'The exclusive bound now stops the loop before the first invalid index.'
  }
]

export function syntax(code: string) {
  if (!code.trim()) return 'Empty response'
  let error = ''
  parser.parse(code).iterate({enter(node) {
    if (!error && node.type.isError)
      error = 'Syntax error near line ' + code.slice(0, node.from).split('\n').length
  }})
  return error
}

export const roles = ['Planner','Tester','Developer','Reviewer'] as const
export type Role = typeof roles[number]
export type Step = { role: Role, text: string, issue?: string }
export type State = { source: string, code: string, originalIssue: string, steps: Step[], active?: Role, status: 'running'|'blocked'|'complete' }
export type Agent = (role: Role, state: State) => Promise<string>

export const demo: Agent = async (role, {source}) => {
  const s = samples.find(x => x.source === source)
  if (!s) throw Error('Select a sample or use Live AI for custom code.')
  switch (role) {
    case 'Planner': return s.plan
    case 'Tester': return s.bug
    case 'Developer': return s.fix(s.source)
    case 'Reviewer': return s.review
  }
}

export async function run(source: string, agent: Agent, update: (s: State)=>void = ()=>{}) {
  const state: State = { source, originalIssue: syntax(source), code:'', steps:[], status:'running', active:'Planner' }
  let attempts = 0
  while (state.active) {
    update({...state})
    const role: Role = state.active
    const text = (await agent(role, state)).trim()
    const step: Step = {role, text}
    if (role === 'Developer') {
      attempts++
      state.code = text
      step.issue = syntax(text)
      state.active = !step.issue ? 'Reviewer' : attempts < 2 ? 'Developer' : undefined
      if (!state.active) state.status = 'blocked'
    } else {
      if (!text) throw Error(role + ' returned no analysis.')
      if (role === 'Reviewer') {
        state.active = undefined
        state.status = 'complete'
      } else state.active = role === 'Planner' ? 'Tester' : 'Developer'
    }
    state.steps = [...state.steps, step]
  }
  return state
}
