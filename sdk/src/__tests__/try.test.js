import tryJS, { setting } from '../js-tracker/try'
import { isFunction } from '../js-tracker/util'

describe('tryJS.wrap', () => {
  it('should wrap a function', () => {
    const fn = function () { return 42 }
    const wrapped = tryJS.wrap(fn)
    expect(typeof wrapped).toBe('function')
    expect(wrapped()).toBe(42)
  })

  it('should return non-functions as-is', () => {
    expect(tryJS.wrap('string')).toBe('string')
    expect(tryJS.wrap(123)).toBe(123)
    expect(tryJS.wrap(null)).toBe(null)
    expect(tryJS.wrap(undefined)).toBe(undefined)
  })

  it('should cache wrapped version on _wrapped property', () => {
    const fn = function () {}
    const wrapped1 = tryJS.wrap(fn)
    const wrapped2 = tryJS.wrap(fn)
    expect(wrapped1).toBe(wrapped2)
  })

  it('should call error handler on exception', () => {
    const errorHandler = jest.fn()
    setting({ handleTryCatchError: errorHandler })

    const error = new Error('test error')
    const fn = function () { throw error }
    const wrapped = tryJS.wrap(fn)

    expect(() => wrapped()).toThrow('test error')
    expect(errorHandler).toHaveBeenCalledWith(error)
  })

  it('should set window.ignoreError to true on exception', () => {
    const errorHandler = jest.fn()
    setting({ handleTryCatchError: errorHandler })

    window.ignoreError = false
    const fn = function () { throw new Error('err') }
    const wrapped = tryJS.wrap(fn)

    expect(() => wrapped()).toThrow()
    expect(window.ignoreError).toBe(true)
  })

  it('should preserve this context', () => {
    setting({ handleTryCatchError: jest.fn() })

    const obj = {
      value: 'hello',
      fn: function () { return this.value }
    }
    obj.fn = tryJS.wrap(obj.fn)
    expect(obj.fn()).toBe('hello')
  })

  it('should pass arguments through', () => {
    setting({ handleTryCatchError: jest.fn() })

    const fn = function (a, b) { return a + b }
    const wrapped = tryJS.wrap(fn)
    expect(wrapped(3, 4)).toBe(7)
  })
})

describe('tryJS.wrapArgs', () => {
  it('should wrap function arguments', () => {
    const innerFn = jest.fn()
    const outerFn = function (callback) {
      callback()
    }

    const wrappedOuter = tryJS.wrapArgs(outerFn)
    wrappedOuter(innerFn)

    expect(innerFn).toHaveBeenCalled()
  })

  it('should not wrap non-function arguments', () => {
    const fn = function (a, b) { return [a, b] }
    const wrapped = tryJS.wrapArgs(fn)
    const result = wrapped('hello', 42)
    expect(result).toEqual(['hello', 42])
  })

  it('should wrap only function arguments with try-catch', () => {
    const errorHandler = jest.fn()
    setting({ handleTryCatchError: errorHandler })

    const fn = function (callback) {
      return callback()
    }
    const wrappedFn = tryJS.wrapArgs(fn)

    const err = new Error('callback error')
    expect(() => wrappedFn(() => { throw err })).toThrow('callback error')
    expect(errorHandler).toHaveBeenCalledWith(err)
  })
})

describe('setting', () => {
  it('should update config with provided options', () => {
    const handler = jest.fn()
    setting({ handleTryCatchError: handler })

    const fn = function () { throw new Error('test') }
    const wrapped = tryJS.wrap(fn)

    // Reset _wrapped cache
    delete fn._wrapped
    const rewrapped = tryJS.wrap(fn)

    expect(() => rewrapped()).toThrow()
    expect(handler).toHaveBeenCalled()
  })
})
