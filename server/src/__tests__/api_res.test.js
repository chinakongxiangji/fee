import API_RES from '~/src/constants/api_res'

describe('showResult', () => {
  it('should return standard result object', () => {
    const result = API_RES.showResult({ items: [1, 2] }, 'ok', 0)
    expect(result).toEqual({
      code: 0,
      action: 'success',
      data: { items: [1, 2] },
      msg: 'ok',
      url: ''
    })
  })

  it('should use default values', () => {
    const result = API_RES.showResult({ test: 1 })
    expect(result.msg).toBe('')
    expect(result.code).toBe(0)
    expect(result.action).toBe('success')
    expect(result.url).toBe('')
  })

  it('should accept custom action and url', () => {
    const result = API_RES.showResult({}, 'redirect msg', 302, 'redirect', '/home')
    expect(result.action).toBe('redirect')
    expect(result.url).toBe('/home')
    expect(result.code).toBe(302)
  })
})

describe('showError', () => {
  it('should return error result with default values', () => {
    const result = API_RES.showError()
    expect(result.code).toBe(10000)
    expect(result.action).toBe('alert')
    expect(result.msg).toBe('')
    expect(result.data).toEqual({})
  })

  it('should return error with custom message and code', () => {
    const result = API_RES.showError('Something failed', 50001)
    expect(result.msg).toBe('Something failed')
    expect(result.code).toBe(50001)
    expect(result.action).toBe('alert')
  })

  it('should accept custom data and action', () => {
    const result = API_RES.showError('err', 10001, { detail: 'info' }, 'redirect')
    expect(result.data).toEqual({ detail: 'info' })
    expect(result.action).toBe('redirect')
  })
})

describe('redirectTo', () => {
  it('should return redirect result', () => {
    const result = API_RES.redirectTo('/dashboard', 'Redirecting')
    expect(result.action).toBe('redirect')
    expect(result.url).toBe('/dashboard')
    expect(result.msg).toBe('Redirecting')
  })

  it('should use default values', () => {
    const result = API_RES.redirectTo()
    expect(result.url).toBe('')
    expect(result.msg).toBe('')
    expect(result.action).toBe('redirect')
    expect(result.code).toBe(10000)
  })
})

describe('needLoginIn', () => {
  it('should return login action with default message', () => {
    const result = API_RES.needLoginIn()
    expect(result.action).toBe('login')
    expect(result.msg).toBe('请先登录')
    expect(result.url).toBe('/login')
    expect(result.code).toBe(10000)
  })

  it('should accept custom message', () => {
    const result = API_RES.needLoginIn('Please sign in')
    expect(result.msg).toBe('Please sign in')
    expect(result.action).toBe('login')
  })
})

describe('noPrivilege', () => {
  it('should return forbidden action with default message', () => {
    const result = API_RES.noPrivilege()
    expect(result.action).toBe('forbitan')
    expect(result.msg).toBe('没有权限')
    expect(result.code).toBe(10000)
  })

  it('should accept custom message', () => {
    const result = API_RES.noPrivilege('Access denied')
    expect(result.msg).toBe('Access denied')
    expect(result.action).toBe('forbitan')
  })
})

describe('Action type constants', () => {
  it('should have correct constant values', () => {
    expect(API_RES.ACTION_TYPE_SUCCESS).toBe('success')
    expect(API_RES.ACTION_TYPE_ALERT).toBe('alert')
    expect(API_RES.ACTION_TYPE_REDIRECT).toBe('redirect')
    expect(API_RES.ACTION_TYPE_LOGIN).toBe('login')
    expect(API_RES.ACTION_TYPE_FORBIDDEN).toBe('forbitan')
  })
})
