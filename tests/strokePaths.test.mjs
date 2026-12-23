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
    let previousEnd = null
    for (const segment of segments) {
      assert.match(segment.d, /^M\s/)
      assert.match(segment.d, /[LCAQ]/, `${char}: 笔画必须包含实际路径`)
      // All stored commands use absolute coordinates. A non-lift segment must
      // start at the previous segment's endpoint.
      const coords = segment.d.match(/-?\d+(?:\.\d+)?/g).map(Number)
      const start = coords.slice(0, 2)
      if (previousEnd && !segment.lift) assert.deepEqual(start, previousEnd, `${char} 连笔断开`)
      previousEnd = coords.slice(-2)
      assert.equal(typeof segment.lift, 'boolean')
    }
  }
})

test('多笔字母保留正确的提笔位置', () => {
  const multi = Object.entries(strokePaths)
    .filter(([, g]) => g.segments.filter(s => s.lift).length > 1)
    .map(([char]) => char).sort()
  assert.deepEqual(multi, ['ญ', 'ฐ', 'ศ', 'ษ', 'ส'].sort())
})


test('ณ 包含完整的右侧闭环和向上竖画，且一笔连写', () => {
  const g = strokePaths['ณ']
  assert.equal(g.segments.filter(s => s.lift).length, 1)
  assert.ok(g.bbox.maxX >= 5)
  assert.ok(g.segments.some(s => s.d.includes('A 0.5 0.5 0 0 1 5 3.5')))
  assert.equal(g.segments.at(-1).d, 'M 4 3.5 L 4 0')
})

test('ศ 的第二笔从实际斜线起点开始，不含零长路径', () => {
  const g = strokePaths['ศ']
  assert.equal(g.segments.filter(s => s.lift).length, 2)
  assert.deepEqual(g.segments.at(-1), { d: 'M 2.5 2.125 L 3.75 1', lift: true })
})

test('ฮ 使用紧凑回锋和右上挑尾，避免顶部出现额外的大闭环', () => {
  const g = strokePaths['ฮ']
  const body = strokePaths['อ'].segments.slice(0, 5)
  assert.deepEqual(g.segments.slice(0, 5), body)
  assert.equal(g.segments.filter(s => s.lift).length, 1)
  assert.equal(g.segments.at(-3).d, 'M 2.3 0.5 C 1.65 0.5 0.95 0.68 0.95 0.85')
  assert.equal(g.segments.at(-2).d, 'M 0.95 0.85 C 0.95 0.7 1.65 0.6 2.3 0.6')
  assert.equal(g.segments.at(-1).d, 'M 2.3 0.6 C 2.85 0.6 3.45 0.78 3.45 0.12')
  assert.equal(g.bbox.maxX, 3.45)
})
