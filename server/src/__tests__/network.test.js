import NetworkUtil from '~/src/library/utils/modules/network'

describe('getLocalIpList', () => {
  it('should return an array', () => {
    const result = NetworkUtil.getLocalIpList()
    expect(Array.isArray(result)).toBe(true)
  })

  it('should contain only IPv4 addresses', () => {
    const result = NetworkUtil.getLocalIpList()
    for (const ip of result) {
      expect(ip).toMatch(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/)
    }
  })

  it('should not contain internal addresses (127.x.x.x)', () => {
    const result = NetworkUtil.getLocalIpList()
    for (const ip of result) {
      expect(ip).not.toMatch(/^127\./)
    }
  })
})
