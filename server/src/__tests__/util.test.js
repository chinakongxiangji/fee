import Util from '~/src/library/utils/modules/util'

// Only test functions that don't depend on external services
const { urlParse, handleEmptyData, objectToArray, compare, sleep } = Util

describe('urlParse', () => {
  it('should parse query params from url', () => {
    const result = urlParse('http://example.com?name=test&age=20')
    expect(result).toEqual({ name: 'test', age: '20' })
  })

  it('should handle url with no params', () => {
    const result = urlParse('http://example.com')
    expect(result).toEqual({})
  })

  it('should handle url with single param', () => {
    const result = urlParse('http://example.com?key=value')
    expect(result).toEqual({ key: 'value' })
  })

  it('should decode URI components', () => {
    const result = urlParse('http://example.com?name=%E4%B8%AD%E6%96%87&val=hello%20world')
    expect(result).toEqual({ name: '中文', val: 'hello world' })
  })

  it('should handle url with hash and params', () => {
    const result = urlParse('http://example.com?a=1&b=2#hash')
    expect(result.a).toBe('1')
  })

  it('should handle empty string', () => {
    const result = urlParse('')
    expect(result).toEqual({})
  })
})

describe('handleEmptyData', () => {
  it('should remove undefined values', () => {
    const result = handleEmptyData({ a: 1, b: undefined })
    expect(result).toEqual({ a: 1 })
  })

  it('should remove null values', () => {
    const result = handleEmptyData({ a: 'hello', b: null })
    expect(result).toEqual({ a: 'hello' })
  })

  it('should remove empty string values', () => {
    const result = handleEmptyData({ a: 'test', b: '' })
    expect(result).toEqual({ a: 'test' })
  })

  it('should keep zero values removed (falsy)', () => {
    const result = handleEmptyData({ a: 1, b: 0 })
    expect(result).toEqual({ a: 1 })
  })

  it('should return empty object for empty input', () => {
    const result = handleEmptyData({})
    expect(result).toEqual({})
  })

  it('should return empty object for no arguments', () => {
    const result = handleEmptyData()
    expect(result).toEqual({})
  })

  it('should keep truthy values intact', () => {
    const result = handleEmptyData({ a: 1, b: 'text', c: true, d: [1] })
    expect(result).toEqual({ a: 1, b: 'text', c: true, d: [1] })
  })
})

describe('objectToArray', () => {
  it('should convert object to key-value pair array', () => {
    const result = objectToArray({ a: 1, b: 2 })
    expect(result).toEqual([
      { key: 'a', value: 1 },
      { key: 'b', value: 2 }
    ])
  })

  it('should handle empty object', () => {
    const result = objectToArray({})
    expect(result).toEqual([])
  })

  it('should handle single property object', () => {
    const result = objectToArray({ name: 'test' })
    expect(result).toEqual([{ key: 'name', value: 'test' }])
  })

  it('should handle nested object values', () => {
    const result = objectToArray({ a: { nested: true } })
    expect(result).toEqual([{ key: 'a', value: { nested: true } }])
  })
})

describe('compare', () => {
  it('should sort objects by property in descending order', () => {
    const arr = [{ count: 1 }, { count: 3 }, { count: 2 }]
    const sorted = arr.sort(compare('count'))
    expect(sorted).toEqual([{ count: 3 }, { count: 2 }, { count: 1 }])
  })

  it('should handle equal values', () => {
    const arr = [{ count: 2 }, { count: 2 }]
    const sorted = arr.sort(compare('count'))
    expect(sorted).toEqual([{ count: 2 }, { count: 2 }])
  })

  it('should handle negative values', () => {
    const arr = [{ val: -1 }, { val: 5 }, { val: -3 }]
    const sorted = arr.sort(compare('val'))
    expect(sorted).toEqual([{ val: 5 }, { val: -1 }, { val: -3 }])
  })
})

describe('sleep', () => {
  it('should return a promise', () => {
    const result = sleep(0)
    expect(result).toBeInstanceOf(Promise)
  })

  it('should resolve after specified time', async () => {
    const start = Date.now()
    await sleep(50)
    const elapsed = Date.now() - start
    expect(elapsed).toBeGreaterThanOrEqual(40)
  })
})
