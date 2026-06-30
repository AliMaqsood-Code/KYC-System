import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, limit, onPageChange, onLimitChange }) => {
    const limitOptions = [10, 20, 50];

    const goTo = (page) => {
        if (page < 1 || page > totalPages || page === currentPage) return;
        onPageChange(page);
    };

    const getPageNumbers = () => {
        const pages = [];
        const range = 1;

        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= currentPage - range && i <= currentPage + range)) {
                pages.push(i);
            } else if (pages[pages.length - 1] !== '...') {
                pages.push('...');
            }
        }
        return pages;
    };

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px',
            fontFamily: "'DM Sans', sans-serif",
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '13px', color: '#6B7280' }}>Rows per page</span>
                <select
                    value={limit}
                    onChange={(e) => onLimitChange(Number(e.target.value))}
                    style={{
                        height: '32px',
                        borderRadius: '6px',
                        border: '1px solid #D1D5DB',
                        padding: '0 8px',
                        fontSize: '13px',
                        color: '#373E48',
                        backgroundColor: '#ffffff',
                        cursor: 'pointer',
                        fontFamily: "'DM Sans', sans-serif",
                    }}
                >
                    {limitOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                    ))}
                </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button
                    onClick={() => goTo(currentPage - 1)}
                    disabled={currentPage === 1}
                    style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '6px',
                        border: '1px solid #D1D5DB',
                        backgroundColor: '#ffffff',
                        cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                        opacity: currentPage === 1 ? 0.4 : 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <ChevronLeft size={15} />
                </button>

                {getPageNumbers().map((p, i) =>
                    p === '...' ? (
                        <span key={`dots-${i}`} style={{ padding: '0 6px', color: '#9CA3AF', fontSize: '13px' }}>...</span>
                    ) : (
                        <button
                            key={p}
                            onClick={() => goTo(p)}
                            style={{
                                minWidth: '32px',
                                height: '32px',
                                borderRadius: '6px',
                                border: '1px solid',
                                borderColor: p === currentPage ? '#0363DC' : '#D1D5DB',
                                backgroundColor: p === currentPage ? '#0363DC' : '#ffffff',
                                color: p === currentPage ? '#ffffff' : '#373E48',
                                fontSize: '13px',
                                fontWeight: 600,
                                cursor: 'pointer',
                                fontFamily: "'DM Sans', sans-serif",
                            }}
                        >
                            {p}
                        </button>
                    )
                )}

                <button
                    onClick={() => goTo(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '6px',
                        border: '1px solid #D1D5DB',
                        backgroundColor: '#ffffff',
                        cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                        opacity: currentPage === totalPages ? 0.4 : 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <ChevronRight size={15} />
                </button>
            </div>
        </div>
    );
};

export default Pagination;