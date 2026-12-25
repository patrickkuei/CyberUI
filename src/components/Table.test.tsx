import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Table from './Table';
import type { TableColumn, TableRowData } from './Table';

const COLUMNS: TableColumn[] = [
  { key: 'callsign', header: 'Callsign' },
  { key: 'status', header: 'Status', align: 'center' },
];

const DATA: TableRowData[] = [
  { callsign: 'Ghost', status: 'Online' },
  { callsign: 'Wraith', status: 'Offline' },
  { callsign: 'Case', status: 'Online' },
];

describe('Table sort state and row attributes', () => {
  it('exposes ariaSort on the header cell of that column only', () => {
    render(<Table columns={[{ ...COLUMNS[0], ariaSort: 'descending' }, COLUMNS[1]]} data={DATA} />);
    expect(screen.getByRole('columnheader', { name: 'Callsign' })).toHaveAttribute('aria-sort', 'descending');
    expect(screen.getByRole('columnheader', { name: 'Status' })).not.toHaveAttribute('aria-sort');
  });

  it('puts getRowProps attributes on the matching row', () => {
    render(
      <Table
        columns={COLUMNS}
        data={DATA}
        getRowProps={(row, index) => ({
          'data-testid': `unit-${index}`,
          'aria-current': row.callsign === 'Wraith' || undefined,
        })}
      />
    );
    expect(screen.getByTestId('unit-1')).toHaveTextContent('Wraith');
    expect(screen.getByTestId('unit-1')).toHaveAttribute('aria-current', 'true');
    expect(screen.getByTestId('unit-0')).not.toHaveAttribute('aria-current');
  });

  it('merges the row className, letting it win over the striped tint', () => {
    render(
      <Table columns={COLUMNS} data={DATA} variant="striped" getRowProps={() => ({ className: 'bg-accent/20' })} />
    );
    const row = screen.getAllByRole('row')[2];
    expect(row).toHaveClass('bg-accent/20', 'border-b');
    expect(row).not.toHaveClass('bg-surface/40');
  });

  it('keeps onRowClick working and lets tabIndex be overridden for a roving tab stop', () => {
    const onRowClick = vi.fn();
    render(
      <Table
        columns={COLUMNS}
        data={DATA}
        onRowClick={onRowClick}
        getRowProps={(_row, index) => ({ tabIndex: index === 0 ? 0 : -1 })}
      />
    );
    const rows = screen.getAllByRole('row').slice(1);
    expect(rows.map((row) => row.tabIndex)).toEqual([0, -1, -1]);
    fireEvent.keyDown(rows[1], { key: 'Enter' });
    expect(onRowClick).toHaveBeenCalledWith(DATA[1], 1);
  });

  it('renders the same rows when getRowProps is not given', () => {
    render(<Table columns={COLUMNS} data={DATA} />);
    expect(screen.getAllByRole('row')[1].getAttributeNames()).toEqual(['class']);
  });
});

describe('Table', () => {
  it('renders headers and row cells without crashing', () => {
    render(<Table columns={COLUMNS} data={DATA} />);
    expect(screen.getByRole('columnheader', { name: 'Callsign' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Status' })).toBeInTheDocument();
    expect(screen.getByText('Ghost')).toBeInTheDocument();
    expect(screen.getByText('Wraith')).toBeInTheDocument();
    expect(screen.getByText('Case')).toBeInTheDocument();
  });

  it('renders one row per data entry', () => {
    render(<Table columns={COLUMNS} data={DATA} />);
    expect(screen.getAllByRole('row')).toHaveLength(DATA.length + 1); // + header row
  });

  it('uses a custom render function to compute cell content', () => {
    const columns: TableColumn[] = [
      { key: 'callsign', header: 'Callsign' },
      { key: 'status', header: 'Status', render: (row) => `[${row.status}]` },
    ];
    render(<Table columns={columns} data={DATA} />);
    expect(screen.getByText('[Offline]')).toBeInTheDocument();
    expect(screen.getAllByText('[Online]')).toHaveLength(2);
  });

  it('renders emptyMessage when data is empty', () => {
    render(<Table columns={COLUMNS} data={[]} />);
    expect(screen.getByText('No data available.')).toBeInTheDocument();
  });

  it('renders a custom emptyMessage', () => {
    render(<Table columns={COLUMNS} data={[]} emptyMessage="No operatives deployed." />);
    expect(screen.getByText('No operatives deployed.')).toBeInTheDocument();
  });

  it('renders a caption when provided', () => {
    render(<Table columns={COLUMNS} data={DATA} caption="Active Field Operatives" />);
    expect(screen.getByText('Active Field Operatives')).toBeInTheDocument();
  });

  it.each([
    ['sm', 'h-28'],
    ['md', 'h-40'],
    ['lg', 'h-48'],
  ] as const)('gives the empty state a %s-sized height and the no-signal hatch', (size, heightClass) => {
    render(<Table columns={COLUMNS} data={[]} size={size} />);
    const emptyCell = screen.getByText('No data available.').closest('td');
    expect(emptyCell).toHaveClass(heightClass, 'bg-no-signal');
  });

  it('renders a React node as emptyMessage', () => {
    render(<Table columns={COLUMNS} data={[]} emptyMessage={<button type="button">Deploy operative</button>} />);
    expect(screen.getByRole('button', { name: 'Deploy operative' })).toBeInTheDocument();
  });

  it.each(['sm', 'md', 'lg'] as const)('pads the caption like the cells at size %s', (size) => {
    render(<Table columns={COLUMNS} data={DATA} caption="Active Field Operatives" size={size} />);
    const caption = screen.getByText('Active Field Operatives');
    const headerCell = screen.getByRole('columnheader', { name: 'Callsign' });
    const padding = (el: HTMLElement) => [...el.classList].filter((c) => /^p[xy]-/.test(c));
    expect(padding(caption)).not.toHaveLength(0);
    expect(padding(caption)).toEqual(padding(headerCell));
  });

  it('sets aria-label on the table when no caption is given', () => {
    render(<Table columns={COLUMNS} data={DATA} ariaLabel="Operative roster" />);
    expect(screen.getByRole('table')).toHaveAttribute('aria-label', 'Operative roster');
  });

  it('does not set aria-label when a caption is present', () => {
    render(<Table columns={COLUMNS} data={DATA} caption="Roster" ariaLabel="Operative roster" />);
    expect(screen.getByRole('table')).not.toHaveAttribute('aria-label');
  });

  it('is not focusable and has no click handler by default', () => {
    render(<Table columns={COLUMNS} data={DATA} />);
    const dataRows = screen.getAllByRole('row').slice(1);
    for (const row of dataRows) {
      expect(row).not.toHaveAttribute('tabindex');
    }
  });

  it('fires onRowClick on click and makes rows keyboard-focusable', () => {
    const handleClick = vi.fn();
    render(<Table columns={COLUMNS} data={DATA} onRowClick={handleClick} />);
    const dataRows = screen.getAllByRole('row').slice(1);
    fireEvent.click(dataRows[0]);
    expect(handleClick).toHaveBeenCalledWith(DATA[0], 0);
    for (const row of dataRows) {
      expect(row).toHaveAttribute('tabindex', '0');
    }
  });

  it('fires onRowClick on Enter and Space when a row has focus', () => {
    const handleClick = vi.fn();
    render(<Table columns={COLUMNS} data={DATA} onRowClick={handleClick} />);
    const dataRows = screen.getAllByRole('row').slice(1);
    fireEvent.keyDown(dataRows[1], { key: 'Enter' });
    expect(handleClick).toHaveBeenCalledWith(DATA[1], 1);
    fireEvent.keyDown(dataRows[2], { key: ' ' });
    expect(handleClick).toHaveBeenCalledWith(DATA[2], 2);
  });

  it('ignores other keys when onRowClick is set', () => {
    const handleClick = vi.fn();
    render(<Table columns={COLUMNS} data={DATA} onRowClick={handleClick} />);
    const dataRows = screen.getAllByRole('row').slice(1);
    fireEvent.keyDown(dataRows[0], { key: 'Tab' });
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('leaves Enter/Space alone for controls rendered inside a cell', () => {
    const handleRowClick = vi.fn();
    const columns: TableColumn[] = [
      ...COLUMNS,
      { key: 'actions', header: 'Actions', render: () => <button type="button">Purge</button> },
      { key: 'note', header: 'Note', render: () => <input aria-label="Field note" /> },
    ];
    render(<Table columns={columns} data={DATA} onRowClick={handleRowClick} />);

    const [button] = screen.getAllByRole('button', { name: 'Purge' });
    const [input] = screen.getAllByRole('textbox', { name: 'Field note' });
    // fireEvent returns false when the event was preventDefault()-ed
    expect(fireEvent.keyDown(button, { key: 'Enter' })).toBe(true);
    expect(fireEvent.keyDown(button, { key: ' ' })).toBe(true);
    expect(fireEvent.keyDown(input, { key: ' ' })).toBe(true);
    expect(handleRowClick).not.toHaveBeenCalled();
  });

  it('tints only odd rows when variant is striped', () => {
    const { rerender } = render(<Table columns={COLUMNS} data={DATA} variant="striped" />);
    const dataRows = () => screen.getAllByRole('row').slice(1);
    expect(dataRows().map((row) => row.classList.contains('bg-surface/40'))).toEqual([false, true, false]);

    rerender(<Table columns={COLUMNS} data={DATA} />);
    expect(dataRows().some((row) => row.classList.contains('bg-surface/40'))).toBe(false);
  });

  it('applies column align to header and body cells, and width to the header', () => {
    const columns: TableColumn[] = [
      { key: 'callsign', header: 'Callsign', width: '40%' },
      { key: 'status', header: 'Status', align: 'right' },
    ];
    render(<Table columns={columns} data={DATA} />);

    const callsignHeader = screen.getByRole('columnheader', { name: 'Callsign' });
    expect(callsignHeader).toHaveClass('text-left');
    expect(callsignHeader).toHaveStyle({ width: '40%' });
    expect(screen.getByRole('columnheader', { name: 'Status' })).toHaveClass('text-right');
    expect(screen.getAllByText('Online')[0].closest('td')).toHaveClass('text-right');
  });

  it('uses getRowId for row keys instead of index when provided', () => {
    const getRowId = vi.fn((row: TableRowData) => row.callsign as string);
    render(<Table columns={COLUMNS} data={DATA} getRowId={getRowId} />);
    expect(getRowId).toHaveBeenCalledTimes(DATA.length);
  });

  it('applies responsive size prop without crashing', () => {
    render(<Table columns={COLUMNS} data={DATA} size={{ base: 'sm', md: 'lg' }} />);
    expect(screen.getByText('Ghost')).toBeInTheDocument();
  });

  it('renders scope="col" on header cells', () => {
    render(<Table columns={COLUMNS} data={DATA} />);
    expect(screen.getByRole('columnheader', { name: 'Callsign' })).toHaveAttribute('scope', 'col');
  });

  it('gives clickable rows an accent focus-visible style', () => {
    render(<Table columns={COLUMNS} data={DATA} onRowClick={() => {}} />);
    const firstRow = screen.getAllByRole('row')[1];
    expect(firstRow).toHaveClass('focus-visible:outline-none');
    expect(firstRow).toHaveClass('focus-visible:shadow-[inset_0_0_0_2px_var(--color-accent)]');
  });
});

describe('Table with a typed row interface', () => {
  // An `interface` (unlike a `type` alias) has no implicit index signature,
  // so this only compiles because Table is generic over the row type.
  interface Operative {
    id: number;
    callsign: string;
    lastSeen: Date;
  }

  const OPERATIVES: Operative[] = [
    { id: 7, callsign: 'Ghost', lastSeen: new Date(2045, 0, 2) },
    { id: 9, callsign: 'Wraith', lastSeen: new Date(2045, 5, 17) },
  ];

  const OPERATIVE_COLUMNS: TableColumn<Operative>[] = [
    { key: 'callsign', header: 'Callsign' },
    { key: 'lastSeen', header: 'Last seen', render: (row) => `${row.lastSeen.getFullYear()}` },
  ];

  it('renders keyed and render-function columns from typed rows', () => {
    render(<Table columns={OPERATIVE_COLUMNS} data={OPERATIVES} />);
    expect(screen.getByText('Ghost')).toBeInTheDocument();
    expect(screen.getAllByText('2045')).toHaveLength(2);
  });

  it('passes the typed row to getRowId and onRowClick', () => {
    const getRowId = vi.fn((row: Operative) => row.id);
    const handleClick = vi.fn((row: Operative) => row.id);
    render(
      <Table columns={OPERATIVE_COLUMNS} data={OPERATIVES} getRowId={getRowId} onRowClick={handleClick} />
    );
    fireEvent.click(screen.getAllByRole('row')[2]);
    expect(handleClick).toHaveReturnedWith(9);
    expect(getRowId).toHaveBeenCalledWith(OPERATIVES[0], 0);
  });

  it('rejects a key whose value is not renderable unless the column has render', () => {
    const columns: TableColumn<Operative>[] = [
      // @ts-expect-error — a Date can't be rendered as a cell, so `lastSeen` needs a render function
      { key: 'lastSeen', header: 'Last seen' },
      // @ts-expect-error — `rank` isn't a property of Operative
      { key: 'rank', header: 'Rank' },
      { key: 'rank', header: 'Rank', render: () => 'Unranked' }, // any column id is fine with render
    ];
    expect(columns).toHaveLength(3);
  });
});
