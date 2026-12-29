export interface CompareRow {
  label: string;
  /** The number and its unit, as written. */
  measured: string;
  notes: string[];
  result?: string;
  /** The row to notice. */
  marked: boolean;
  /** The length of the row's line, as a percentage of the longest one. */
  length: number;
}

const measurement = /^([\d,]*\.?\d+)\s*(.*)$/;

/**
 * Reads the lines of a `compare` block: `label | number | notes | result`. Notes and the result may
 * be left out, and `*` before the label marks the row to notice, which is the last one otherwise.
 * Throws when a row has no number, or a number in another unit than the first row.
 */
export function parseCompare(source: string): CompareRow[] {
  const rows = source
    .trim()
    .split('\n')
    .map((line, index) => {
      const marked = line.trimStart().startsWith('*');
      const cells = line.split('|').map((cell) => cell.trim());
      const [first = '', measured = '', ...rest] = cells;
      const label = first.replace(/^\*\s*/, '');
      const [, number, unit = ''] = measurement.exec(measured) ?? [];
      if (label === '' || number === undefined) {
        throw new Error(`compare block, line ${index + 1}: write "label | number | result"`);
      }
      const result = rest.at(-1);
      return {
        label,
        measured,
        size: Number(number.replaceAll(',', '')),
        unit,
        notes: rest.slice(0, -1),
        marked,
        ...(result ? { result } : {}),
      };
    });

  const unit = rows[0]?.unit;
  const longest = Math.max(...rows.map((row) => row.size)) || 1;
  const someMarked = rows.some((row) => row.marked);
  return rows.map(({ size, unit: ownUnit, marked, ...row }, index) => {
    if (ownUnit !== unit) {
      throw new Error(
        `compare block, line ${index + 1}: "${row.measured}" is not in the unit of the first line`,
      );
    }
    return {
      ...row,
      marked: someMarked ? marked : index === rows.length - 1,
      length: Math.round((size / longest) * 1000) / 10,
    };
  });
}
