import test from 'node:test'
import assert from 'node:assert/strict'
import { strokePaths } from '../src/data/strokePaths.js'

test('笔顺数据覆盖全部 44 个泰语辅音（含两个弃用辅音）', () => {
  const chars = Array.from({ length: 46 }, (_, i) => 0x0e01 + i)
    .filter(code => code !== 0x0e24 && code !== 0x0e26)
    .map(code => String.fromCodePoint(code))
  assert.deepEqual(Object.keys(strokePaths).sort(), chars.sort())
  for (const char of chars) {
    const { bbox, segments } = strokePaths[char]
    assert.ok(bbox.maxX > bbox.minX && bbox.maxY > bbox.minY, char)
    assert.ok(segments.length > 0 && segments[0].lift, char)
    for (const segment of segments) {
      assert.match(segment.d, /^M\s/)
      assert.equal(typeof segment.lift, 'boolean')
    }
  }
})

test('多笔字母保留源数据中的提笔位置', () => {
  const multi = Object.entries(strokePaths)
    .filter(([, g]) => g.segments.filter(s => s.lift).length > 1)
    .map(([char]) => char).sort()
  assert.deepEqual(multi, ['ญ', 'ฐ', 'ณ', 'ศ', 'ษ', 'ส'].sort())
})
