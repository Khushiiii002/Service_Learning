import { activities, type Activity, readItems } from '../worksheets';

describe('teacher activity inputs', () => {
  for (const kind of Object.keys(activities) as Activity[]) {
    it('loads a usable example for '+kind, () => {
      expect(readItems(kind,activities[kind].sample).length).toBeGreaterThan(0);
      expect(readItems(kind,'')).toEqual([]);
    });
  }
  it('preserves digit order and accepts only printable ten-frame counts', () => {
    expect(readItems('numbers','007')).toEqual(['0','0','7']);
    expect(readItems('frames','0, 10')).toEqual(['0','10']);
    expect(readItems('frames','11')).toEqual([]);
  });
  it('validates custom matching and comparison pairs', () => {
    expect(readItems('pairs',' dog = kennel ')).toEqual(['dog=kennel']);
    expect(readItems('pairs',' dog = ')).toEqual([]);
    expect(readItems('bigger','3 3')).toEqual([]);
  });
});
