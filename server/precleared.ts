import { PreclearedRecord } from '../src/types';
import { INITIAL_PRECLEARED_RECORDS } from '../src/data/seedData';

class PreclearedRegistry {
  private records: PreclearedRecord[] = [...INITIAL_PRECLEARED_RECORDS];

  public getAll(): PreclearedRecord[] {
    return [...this.records];
  }

  public add(record: Omit<PreclearedRecord, 'id'>): PreclearedRecord {
    const newRecord: PreclearedRecord = {
      ...record,
      id: `pre-${Date.now().toString(36)}`,
      key: record.key.toLowerCase().trim()
    };
    this.records.unshift(newRecord);
    return newRecord;
  }

  public findMatch(entityName: string): PreclearedRecord | null {
    const cleanName = entityName.toLowerCase().trim();
    for (const record of this.records) {
      if (cleanName === record.key.toLowerCase().trim()) {
        return record;
      }
      if (cleanName.includes(record.key.toLowerCase().trim()) || record.key.toLowerCase().trim().includes(cleanName)) {
        return record;
      }
      for (const alias of record.aliases) {
        const cleanAlias = alias.toLowerCase().trim();
        if (cleanName === cleanAlias || cleanName.includes(cleanAlias) || cleanAlias.includes(cleanName)) {
          return record;
        }
      }
    }
    return null;
  }
}

export const preclearedRegistry = new PreclearedRegistry();
