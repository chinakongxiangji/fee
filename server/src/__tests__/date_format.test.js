import DATE_FORMAT from '~/src/constants/date_format'

describe('DATE_FORMAT UNIT constants', () => {
  it('should have all time unit values', () => {
    expect(DATE_FORMAT.UNIT.YEAR).toBe('year')
    expect(DATE_FORMAT.UNIT.MONTH).toBe('month')
    expect(DATE_FORMAT.UNIT.DAY).toBe('day')
    expect(DATE_FORMAT.UNIT.HOUR).toBe('hour')
    expect(DATE_FORMAT.UNIT.MINUTE).toBe('minute')
    expect(DATE_FORMAT.UNIT.SECOND).toBe('second')
    expect(DATE_FORMAT.UNIT.MILLSECOND).toBe('millsecond')
  })
})

describe('DATABASE_BY_* constants', () => {
  it('should have correct format strings', () => {
    expect(DATE_FORMAT.DATABASE_BY_YEAR).toBe('YYYY')
    expect(DATE_FORMAT.DATABASE_BY_MONTH).toBe('YYYY-MM')
    expect(DATE_FORMAT.DATABASE_BY_DAY).toBe('YYYY-MM-DD')
    expect(DATE_FORMAT.DATABASE_BY_HOUR).toBe('YYYY-MM-DD_HH')
    expect(DATE_FORMAT.DATABASE_BY_MINUTE).toBe('YYYY-MM-DD_HH:mm')
    expect(DATE_FORMAT.DATABASE_BY_SECOND).toBe('YYYY-MM-DD_HH:mm:ss')
    expect(DATE_FORMAT.DATABASE_BY_MILLSECOND).toBe('YYYY-MM-DD_HH:mm:ss.SSS')
  })
})

describe('SQL_GROUP_BY_* constants', () => {
  it('should have correct SQL format strings', () => {
    expect(DATE_FORMAT.SQL_GROUP_BY_YEAR).toBe('%Y')
    expect(DATE_FORMAT.SQL_GROUP_BY_MONTH).toBe('%Y-%m')
    expect(DATE_FORMAT.SQL_GROUP_BY_DAY).toBe('%Y-%m-%d')
    expect(DATE_FORMAT.SQL_GROUP_BY_HOUR).toBe('%Y-%m-%d %H')
    expect(DATE_FORMAT.SQL_GROUP_BY_MINUTE).toBe('%Y-%m-%d %H:%i')
    expect(DATE_FORMAT.SQL_GROUP_BY_SECOND).toBe('%Y-%m-%d %H:%i:%s')
    expect(DATE_FORMAT.SQL_GROUP_BY_MILLSECOND).toBe('%Y-%m-%d %H:%i:%s.%f')
  })
})

describe('DISPLAY_BY_* constants', () => {
  it('should have correct display format strings', () => {
    expect(DATE_FORMAT.DISPLAY_BY_YEAR).toBe('YYYY')
    expect(DATE_FORMAT.DISPLAY_BY_MONTH).toBe('YYYY-MM')
    expect(DATE_FORMAT.DISPLAY_BY_DAY).toBe('YYYY-MM-DD')
    expect(DATE_FORMAT.DISPLAY_BY_HOUR).toBe('YYYY-MM-DD HH')
    expect(DATE_FORMAT.DISPLAY_BY_MINUTE).toBe('YYYY-MM-DD HH:mm')
    expect(DATE_FORMAT.DISPLAY_BY_SECOND).toBe('YYYY-MM-DD HH:mm:ss')
    expect(DATE_FORMAT.DISPLAY_BY_MILLSECOND).toBe('YYYY-MM-DD HH:mm:ss.SSS')
  })
})

describe('COMMAND_ARGUMENT_BY_* constants', () => {
  it('should have correct command argument format strings', () => {
    expect(DATE_FORMAT.COMMAND_ARGUMENT_BY_YEAR).toBe('YYYY')
    expect(DATE_FORMAT.COMMAND_ARGUMENT_BY_MONTH).toBe('YYYY-MM')
    expect(DATE_FORMAT.COMMAND_ARGUMENT_BY_DAY).toBe('YYYY-MM-DD')
    expect(DATE_FORMAT.COMMAND_ARGUMENT_BY_HOUR).toBe('YYYY-MM-DD HH')
    expect(DATE_FORMAT.COMMAND_ARGUMENT_BY_MINUTE).toBe('YYYY-MM-DD HH:mm')
    expect(DATE_FORMAT.COMMAND_ARGUMENT_BY_SECOND).toBe('YYYY-MM-DD HH:mm:ss')
    expect(DATE_FORMAT.COMMAND_ARGUMENT_BY_MILLSECOND).toBe('YYYY-MM-DD HH:mm:ss.SSS')
  })
})

describe('DATABASE_BY_UNIT mapping', () => {
  it('should map all units to correct database format', () => {
    expect(DATE_FORMAT.DATABASE_BY_UNIT[DATE_FORMAT.UNIT.YEAR]).toBe(DATE_FORMAT.DATABASE_BY_YEAR)
    expect(DATE_FORMAT.DATABASE_BY_UNIT[DATE_FORMAT.UNIT.MONTH]).toBe(DATE_FORMAT.DATABASE_BY_MONTH)
    expect(DATE_FORMAT.DATABASE_BY_UNIT[DATE_FORMAT.UNIT.DAY]).toBe(DATE_FORMAT.DATABASE_BY_DAY)
    expect(DATE_FORMAT.DATABASE_BY_UNIT[DATE_FORMAT.UNIT.HOUR]).toBe(DATE_FORMAT.DATABASE_BY_HOUR)
    expect(DATE_FORMAT.DATABASE_BY_UNIT[DATE_FORMAT.UNIT.MINUTE]).toBe(DATE_FORMAT.DATABASE_BY_MINUTE)
    expect(DATE_FORMAT.DATABASE_BY_UNIT[DATE_FORMAT.UNIT.SECOND]).toBe(DATE_FORMAT.DATABASE_BY_SECOND)
    expect(DATE_FORMAT.DATABASE_BY_UNIT[DATE_FORMAT.UNIT.MILLSECOND]).toBe(DATE_FORMAT.DATABASE_BY_MILLSECOND)
  })
})

describe('SQL_GROUP_BY_UNIT mapping', () => {
  it('should map all units to correct SQL group by format', () => {
    expect(DATE_FORMAT.SQL_GROUP_BY_UNIT[DATE_FORMAT.UNIT.YEAR]).toBe(DATE_FORMAT.SQL_GROUP_BY_YEAR)
    expect(DATE_FORMAT.SQL_GROUP_BY_UNIT[DATE_FORMAT.UNIT.MONTH]).toBe(DATE_FORMAT.SQL_GROUP_BY_MONTH)
    expect(DATE_FORMAT.SQL_GROUP_BY_UNIT[DATE_FORMAT.UNIT.DAY]).toBe(DATE_FORMAT.SQL_GROUP_BY_DAY)
    expect(DATE_FORMAT.SQL_GROUP_BY_UNIT[DATE_FORMAT.UNIT.HOUR]).toBe(DATE_FORMAT.SQL_GROUP_BY_HOUR)
    expect(DATE_FORMAT.SQL_GROUP_BY_UNIT[DATE_FORMAT.UNIT.MINUTE]).toBe(DATE_FORMAT.SQL_GROUP_BY_MINUTE)
    expect(DATE_FORMAT.SQL_GROUP_BY_UNIT[DATE_FORMAT.UNIT.SECOND]).toBe(DATE_FORMAT.SQL_GROUP_BY_SECOND)
    expect(DATE_FORMAT.SQL_GROUP_BY_UNIT[DATE_FORMAT.UNIT.MILLSECOND]).toBe(DATE_FORMAT.SQL_GROUP_BY_MILLSECOND)
  })
})
