import DatabaseUtil from '~/src/library/utils/modules/database'
import DATE_FORMAT from '~/src/constants/date_format'
import moment from 'moment'

const { computePercent, paddingTimeList, getDatabaseTimeList, getTableNameListInRange } = DatabaseUtil

describe('computePercent', () => {
  it('should compute percentage correctly', () => {
    const result = computePercent(1, 4)
    expect(result).toBe('25%')
  })

  it('should compute percentage with decimals', () => {
    const result = computePercent(1, 3)
    expect(result).toBe('33.33%')
  })

  it('should return "-" for zero dividend in percent mode', () => {
    expect(computePercent(0, 10)).toBe('-')
  })

  it('should return "-" for zero divisor in percent mode', () => {
    expect(computePercent(10, 0)).toBe('-')
  })

  it('should return "-" for negative dividend in percent mode', () => {
    expect(computePercent(-1, 10)).toBe('-')
  })

  it('should return "-" for negative divisor in percent mode', () => {
    expect(computePercent(10, -1)).toBe('-')
  })

  it('should return 0 for zero dividend in decimal mode', () => {
    expect(computePercent(0, 10, false)).toBe(0)
  })

  it('should return 0 for zero divisor in decimal mode', () => {
    expect(computePercent(10, 0, false)).toBe(0)
  })

  it('should compute decimal correctly', () => {
    const result = computePercent(1, 4, false)
    expect(result).toBe(0.25)
  })

  it('should handle string inputs', () => {
    const result = computePercent('10', '20')
    expect(result).toBe('50%')
  })

  it('should return "-" for NaN dividend', () => {
    expect(computePercent('abc', 10)).toBe('-')
  })

  it('should return "-" for Infinity dividend', () => {
    expect(computePercent(Infinity, 10)).toBe('-')
  })

  it('should return 100% for equal positive values', () => {
    expect(computePercent(5, 5)).toBe('100%')
  })

  it('should return 0 for NaN in decimal mode', () => {
    expect(computePercent('abc', 10, false)).toBe(0)
  })
})

describe('paddingTimeList', () => {
  it('should pad hourly time list with default records', () => {
    const startAt = moment('2020-01-01 00:00', 'YYYY-MM-DD HH:mm').unix()
    const endAt = moment('2020-01-01 02:00', 'YYYY-MM-DD HH:mm').unix()
    const result = paddingTimeList([], startAt, endAt, DATE_FORMAT.UNIT.HOUR)
    expect(result.length).toBe(3) // 00, 01, 02
    expect(result[0]).toHaveProperty('index')
  })

  it('should use existing records where available', () => {
    const startAt = moment('2020-01-01 00:00', 'YYYY-MM-DD HH:mm').unix()
    const endAt = moment('2020-01-01 02:00', 'YYYY-MM-DD HH:mm').unix()
    const hourOneTs = moment('2020-01-01 01:00', 'YYYY-MM-DD HH:mm').unix()
    const records = [{ index: hourOneTs, count: 42 }]
    const result = paddingTimeList(records, startAt, endAt, DATE_FORMAT.UNIT.HOUR)
    const matchedRecord = result.find(r => r.index === hourOneTs)
    expect(matchedRecord.count).toBe(42)
  })

  it('should pad minute time list', () => {
    const startAt = moment('2020-01-01 00:00', 'YYYY-MM-DD HH:mm').unix()
    const endAt = moment('2020-01-01 00:04', 'YYYY-MM-DD HH:mm').unix()
    const result = paddingTimeList([], startAt, endAt, DATE_FORMAT.UNIT.MINUTE)
    expect(result.length).toBe(5) // 00, 01, 02, 03, 04
  })

  it('should pad daily time list', () => {
    const startAt = moment('2020-01-01', 'YYYY-MM-DD').unix()
    const endAt = moment('2020-01-03', 'YYYY-MM-DD').unix()
    const result = paddingTimeList([], startAt, endAt, DATE_FORMAT.UNIT.DAY)
    expect(result.length).toBe(3)
  })

  it('should return empty array for unsupported type', () => {
    const startAt = moment('2020-01-01', 'YYYY-MM-DD').unix()
    const endAt = moment('2020-01-03', 'YYYY-MM-DD').unix()
    const result = paddingTimeList([], startAt, endAt, 'unsupported')
    expect(result).toEqual([])
  })

  it('should merge default record properties into placeholder', () => {
    const startAt = moment('2020-01-01 00:00', 'YYYY-MM-DD HH:mm').unix()
    const endAt = moment('2020-01-01 00:00', 'YYYY-MM-DD HH:mm').unix()
    const defaultRec = { count: 0, name: 'default' }
    const result = paddingTimeList([], startAt, endAt, DATE_FORMAT.UNIT.HOUR, defaultRec)
    expect(result[0]).toHaveProperty('count', 0)
    expect(result[0]).toHaveProperty('name', 'default')
    expect(result[0]).toHaveProperty('index')
  })
})

describe('getDatabaseTimeList', () => {
  it('should return hourly formatted time list', () => {
    const startAt = moment('2020-01-01 00:00', 'YYYY-MM-DD HH:mm').unix()
    const endAt = moment('2020-01-01 02:00', 'YYYY-MM-DD HH:mm').unix()
    const result = getDatabaseTimeList(startAt, endAt, DATE_FORMAT.UNIT.HOUR)
    expect(result.length).toBe(3)
    expect(result[0]).toMatch(/^\d{4}-\d{2}-\d{2}_\d{2}$/)
  })

  it('should return minute formatted time list', () => {
    const startAt = moment('2020-01-01 00:00', 'YYYY-MM-DD HH:mm').unix()
    const endAt = moment('2020-01-01 00:02', 'YYYY-MM-DD HH:mm').unix()
    const result = getDatabaseTimeList(startAt, endAt, DATE_FORMAT.UNIT.MINUTE)
    expect(result.length).toBe(3)
    expect(result[0]).toMatch(/^\d{4}-\d{2}-\d{2}_\d{2}:\d{2}$/)
  })

  it('should return daily formatted time list', () => {
    const startAt = moment('2020-01-01', 'YYYY-MM-DD').unix()
    const endAt = moment('2020-01-03', 'YYYY-MM-DD').unix()
    const result = getDatabaseTimeList(startAt, endAt, DATE_FORMAT.UNIT.DAY)
    expect(result.length).toBe(3)
    expect(result[0]).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('should return empty array for unsupported type', () => {
    const startAt = moment('2020-01-01', 'YYYY-MM-DD').unix()
    const endAt = moment('2020-01-03', 'YYYY-MM-DD').unix()
    const result = getDatabaseTimeList(startAt, endAt, 'unsupported')
    expect(result).toEqual([])
  })
})

describe('getTableNameListInRange', () => {
  it('should return table names for a range within one month', () => {
    const startAt = moment('2020-01-01', 'YYYY-MM-DD').unix()
    const finishAt = moment('2020-01-31', 'YYYY-MM-DD').unix()
    const getTableFunc = (projectId, ts) => {
      return `t_${projectId}_${moment.unix(ts).format('YYYYMM')}`
    }
    const result = getTableNameListInRange(1, startAt, finishAt, getTableFunc)
    expect(result).toEqual(['t_1_202001'])
  })

  it('should return table names spanning multiple months', () => {
    const startAt = moment('2020-01-15', 'YYYY-MM-DD').unix()
    const finishAt = moment('2020-03-15', 'YYYY-MM-DD').unix()
    const getTableFunc = (projectId, ts) => {
      return `t_${projectId}_${moment.unix(ts).format('YYYYMM')}`
    }
    const result = getTableNameListInRange(1, startAt, finishAt, getTableFunc)
    expect(result).toEqual(['t_1_202001', 't_1_202002', 't_1_202003'])
  })

  it('should use provided projectId', () => {
    const startAt = moment('2020-01-01', 'YYYY-MM-DD').unix()
    const finishAt = moment('2020-01-31', 'YYYY-MM-DD').unix()
    const getTableFunc = (projectId, ts) => `project_${projectId}`
    const result = getTableNameListInRange(42, startAt, finishAt, getTableFunc)
    expect(result).toEqual(['project_42'])
  })
})
