import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import Skeleton from './skeleton';

const Table = ({
    columns,
    data = [],
    loading = false,
    sortBy = null,
    order = 'asc',
    onSortChange,
    emptyMessage = 'No records found.',
    skeletonRows = 8,
}) => {
    const handleHeaderClick = (col) => {
        if (!col.sortable || !onSortChange) return;
        onSortChange(col.key);
    };

    const renderSortIcon = (col) => {
        if (!col.sortable) return null;
        if (sortBy !== col.key) {
            return <ChevronsUpDown size={13} strokeWidth={2} style={{ opacity: 0.35 }} />;
        }
        return order === 'asc'
            ? <ChevronUp size={13} strokeWidth={2.5} />
            : <ChevronDown size={13} strokeWidth={2.5} />;
    };

    return (
        <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid #D1D5DB',
            borderRadius: '10px',
            overflow: 'hidden',
        }}>
            <div style={{ overflowX: 'auto' }}>
                <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontFamily: "'DM Sans', sans-serif",
                }}>
                    <thead>
                        <tr style={{ backgroundColor: '#F4F5F7', borderBottom: '1px solid #D1D5DB' }}>
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    onClick={() => handleHeaderClick(col)}
                                    style={{
                                        textAlign: 'left',
                                        padding: '12px 16px',
                                        fontSize: '12.5px',
                                        fontWeight: 700,
                                        color: '#373E48',
                                        letterSpacing: '0.02em',
                                        whiteSpace: 'nowrap',
                                        width: col.width || 'auto',
                                        cursor: col.sortable ? 'pointer' : 'default',
                                        userSelect: 'none',
                                    }}
                                >
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                        {col.label}
                                        {renderSortIcon(col)}
                                    </span>
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            Array.from({ length: skeletonRows }).map((_, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid #F0F1F3' }}>
                                    {columns.map((col) => (
                                        <td key={col.key} style={{ padding: '14px 16px' }}>
                                            <Skeleton height="14px" width="80%" />
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    style={{
                                        padding: '40px 16px',
                                        textAlign: 'center',
                                        color: '#9CA3AF',
                                        fontSize: '14px',
                                    }}
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map((row, rowIndex) => (
                                <tr
                                    key={row.id || rowIndex}
                                    style={{
                                        borderBottom: '1px solid #F0F1F3',
                                        transition: 'background-color 0.1s ease',
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAFAFA'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    {columns.map((col) => (
                                        <td
                                            key={col.key}
                                            style={{
                                                padding: '14px 16px',
                                                fontSize: '14px',
                                                color: '#373E48',
                                            }}
                                        >
                                            {col.render ? col.render(row) : row[col.key]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;