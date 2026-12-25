import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import test from 'node:test'
import { linkForTransfer, readTransfer } from './arrival-transfer.mjs'

const p = 'https://www.florian.bruniaux.com'
const g = 'https://cc.bruniaux.com'
const w = 'https://cowork.bruniaux.com'
const start = 1800000000000
const now = start + 300000
const item = { token:'ref:google', at:start }
const script = readFileSync(new URL('./restore-anchor.js',import.meta.url),'utf8')
function open(url:string, referrer:string, at = now) {
  const view = { location:new URL(url), document:{referrer} }
  const history = { state: { previous:1 }, replaceState(state:unknown, _:string, href:string) {
    assert.equal(state,this.state)
    view.location.href=href
  } }
  runInNewContext(script,{window:view,location:view.location,history,URL})
  const result = readTransfer(view,at)
  assert.equal(readTransfer(view,at),undefined)
  return { href:view.location.href, result }
}

for (const [from,to,third] of [[g,p,w],[p,g,w],[w,g,p],[g,w,p],[p,w,g],[w,p,g]]) {
  test('preserve source, expiry, campaign and anchor from ' + from + ' to ' + to, () => {
    for (const suffix of ['','?utm_source=cc-guide&x=%20#training-in-house','#a%20b&c','#raw#second']) {
      const url = to + '/guides/' + suffix
      const next = linkForTransfer(from,url,item,now)!
      assert.deepEqual(open(next,from),{href:url,result:item})
      assert.equal(open(next,from+'.invalid/').result,undefined)
      assert.equal(open(next,'').result,undefined)
      assert.equal(open(next,to).result,undefined)
      const onward = linkForTransfer(to,third+'/',open(next,from).result,now+1000)!
      assert.deepEqual(open(onward,to,now+1000).result,item)
      assert.equal(linkForTransfer(third,from+'/',item,start+1800000),undefined)
      assert.equal(open(next,from,now+60000).result,undefined)
      assert.equal(open(next,from,now-1000).result,undefined)
      assert.equal(open(next.replace('ref:google','ref:secret'),from).result,undefined)
      const back = linkForTransfer(to,from+'/',open(next,from).result,now+1000)!
      assert.deepEqual(open(back,to,now+1000).result,item)
    }
  })
}
test('reject invalid sources, arbitrary targets, expired records and downloads',()=>{
  for (const target of [p+'/',g+'.invalid/',g+':444/',g+'/api/subscribe/',g+'/guide.pdf',g+'/index.html','mailto:a@example.com','http://cc.bruniaux.com/','https://me@cc.bruniaux.com/']) {
    assert.equal(linkForTransfer(p,target,item,now),undefined)
  }
  for(const entry of [undefined,{...item,token:'ref:secret'},{...item,at:now+1},{...item,at:now-1800000}]) {
    assert.equal(linkForTransfer(p,g+'/',entry,now),undefined)
  }
  assert.equal(open(g+'/#heading',p).href,g+'/#heading')
  assert.equal(open(g+'/#_arrival=bad&heading',p).href,g+'/#heading')
  const last = linkForTransfer(p,g+'/',item,start+1799000)!
  assert.equal(open(last,p,start+1800000).result,undefined)
})
