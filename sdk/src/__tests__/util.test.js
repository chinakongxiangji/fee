import { debounce, merge, isFunction, arrayFrom } from '../js-tracker/util'

describe('debounce', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('should delay function execution', () => {
    const func = jest.fn()
    const debounced = debounce(func, 100)

    debounced('arg1')
    expect(func).not.toHaveBeenCalled()

    jest.advanceTimersByTime(100)
    expect(func).toHaveBeenCalledTimes(1)
  })

  it('should reset timer on subsequent calls', () => {
    const func = jest.fn()
    const debounced = debounce(func, 100)

    debounced()
    jest.advanceTimersByTime(50)
    debounced()
    jest.advanceTimersByTime(50)
    expect(func).not.toHaveBeenCalled()

    jest.advanceTimersByTime(50)
    expect(func).toHaveBeenCalledTimes(1)
  })

  it('should call callback after func execution', () => {
    const func = jest.fn()
    const callback = jest.fn()
    const debounced = debounce(func, 100, callback)

    debounced()
    jest.advanceTimersByTime(100)

    expect(func).toHaveBeenCalledTimes(1)
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('should pass arguments to the debounced function', () => {
    const func = jest.fn()
    const debounced = debounce(func, 100)

    debounced([{ type: 1, desc: 'error' }])
    jest.advanceTimersByTime(100)

    expect(func).toHaveBeenCalledWith([{ type: 1, desc: 'error' }])
  })

  it('should not call callback if not provided', () => {
    const func = jest.fn()
    const debounced = debounce(func, 100)

    debounced()
    jest.advanceTimersByTime(100)

    expect(func).toHaveBeenCalledTimes(1)
  })
})

describe('merge', () => {
  it('should merge source properties into dest', () => {
    const src = { a: 1, b: 2 }
    const dest = { c: 3 }
    const result = merge(src, dest)

    expect(result).toEqual({ a: 1, b: 2, c: 3 })
  })

  it('should overwrite existing properties in dest', () => {
    const src = { a: 'new' }
    const dest = { a: 'old', b: 'keep' }
    const result = merge(src, dest)

    expect(result).toEqual({ a: 'new', b: 'keep' })
  })

  it('should return the dest object', () => {
    const src = { x: 1 }
    const dest = { y: 2 }
    const result = merge(src, dest)

    expect(result).toBe(dest)
  })

  it('should handle empty source', () => {
    const dest = { a: 1 }
    const result = merge({}, dest)

    expect(result).toEqual({ a: 1 })
  })

  it('should handle empty dest', () => {
    const src = { a: 1 }
    const result = merge(src, {})

    expect(result).toEqual({ a: 1 })
  })
})

describe('isFunction', () => {
  it('should return true for regular functions', () => {
    expect(isFunction(function () {})).toBe(true)
  })

  it('should return true for arrow functions', () => {
    expect(isFunction(() => {})).toBe(true)
  })

  it('should return false for objects', () => {
    expect(isFunction({})).toBe(false)
  })

  it('should return false for arrays', () => {
    expect(isFunction([])).toBe(false)
  })

  it('should return false for strings', () => {
    expect(isFunction('function')).toBe(false)
  })

  it('should return false for numbers', () => {
    expect(isFunction(123)).toBe(false)
  })

  it('should return false for null', () => {
    expect(isFunction(null)).toBe(false)
  })

  it('should return false for undefined', () => {
    expect(isFunction(undefined)).toBe(false)
  })
})

describe('arrayFrom', () => {
  it('should convert arguments object to array', () => {
    function test () {
      return arrayFrom(arguments)
    }
    const result = test(1, 2, 3)
    expect(result).toEqual([1, 2, 3])
    expect(Array.isArray(result)).toBe(true)
  })

  it('should convert NodeList-like object to array', () => {
    const arrayLike = { 0: 'a', 1: 'b', 2: 'c', length: 3 }
    const result = arrayFrom(arrayLike)
    expect(result).toEqual(['a', 'b', 'c'])
  })

  it('should handle empty array-like', () => {
    const arrayLike = { length: 0 }
    const result = arrayFrom(arrayLike)
    expect(result).toEqual([])
  })
})
