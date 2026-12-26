import test from 'node:test'
import assert from 'node:assert/strict'
import {demo, roles, run, samples, syntax} from './workflow.ts'

test('all samples complete in order and parse',async()=>{
  assert.ok(syntax(samples[1].source))
  const repairs = ['    if not numbers:\n        return 0.0\n    total = sum(numbers)', 'def double(value):', '    for i in range(len(items)):']
  for(const [i,s] of samples.entries()){
    const state=await run(s.source,demo)
    assert.deepEqual(state.steps.map(s=>s.role),roles)
    assert.equal(state.status,'complete')
    assert.notEqual(state.code,s.source)
    assert.ok(state.code.includes(repairs[i]))
    assert.equal(syntax(state.code),'')
  }
})
for(const success of [true,false]){
  test('one retry then '+(success?'review':'block'),async()=>{
    const state=await run('x =',async(role,s)=>{
      if(role!=='Developer')return 'Analysis'
      return success && s.steps.at(-1)?.issue?'x = 1':'def broken(:'
    })
    assert.equal(state.status,success?'complete':'blocked')
    assert.deepEqual(state.steps.map(s=>s.role),['Planner','Tester','Developer','Developer',...(success?['Reviewer']:[])])
  })
}
