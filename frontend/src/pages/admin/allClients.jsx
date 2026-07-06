import { useState, useEffect, useCallback } from 'react';
import { Search } from 'lucide-react';
import Table from '../../components/ui/table';
import Pagination from '../../components/ui/pagination';
import useAuthStore from '../../store/authStore';
import ConfirmDialog from '../../components/admin/confirmDialog';
import { getClientsRequest, toggleClientStatusRequest } from '../../api/admin';

const ACCOUNT_STATUS_OPTIONS = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
];

const selectStyle = {
    height: '38px',
    borderRadius: '6px',
    border: '1px solid #D1D5DB',
    padding: '0 10px',
    fontSize: '13.5px',
    color: '#373E48',
    backgroundColor: '#ffffff',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
};

const AllClients = () => {
    const setNotification = useAuthStore((state) => state.setNotification);

    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });

    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(20);
    const [sortBy, setSortBy] = useState('full_name');
    const [order, setOrder] = useState('asc');

    const [confirmTarget, setConfirmTarget] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(search), 300);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        setPage(1);
    }, [debouncedSearch, statusFilter]);

    const fetchClients = useCallback(async () => {
        setLoading(true);
        try {
            const res = await getClientsRequest({
                page,
                limit,
                search: debouncedSearch || undefined,
                status: statusFilter || undefined,
                sortBy,
                order,
            });
            setClients(res.data.clients);
            setPagination(res.data.pagination);
        } catch (err) {
            setNotification(err.response?.data?.message || 'Failed to load clients', 'error');
        } finally {
            setLoading(false);
        }
    }, [page, limit, debouncedSearch, statusFilter, sortBy, order, setNotification]);

    useEffect(() => {
        fetchClients();
    }, [fetchClients]);

    const handleSortChange = (key) => {
        if (sortBy === key) {
            setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortBy(key);
            setOrder('asc');
        }
    };

    const handleToggleStatus = async () => {
        if (!confirmTarget) return;
        const newStatus = confirmTarget.status === 'active' ? 'inactive' : 'active';

        setActionLoading(true);
        try {
            await toggleClientStatusRequest(confirmTarget.id, newStatus);
            setNotification(`Client ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`, 'success');
            setClients((prev) =>
                prev.map((c) => (c.id === confirmTarget.id ? { ...c, status: newStatus } : c))
            );
            setConfirmTarget(null);
        } catch (err) {
            setNotification(err.response?.data?.message || 'Something went wrong', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    const columns = [
        {
            key: 'full_name',
            label: 'Name',
            sortable: true,
            render: (row) => (
                <div>
                    <div style={{ fontWeight: 600, color: '#062252' }}>{row.full_name}</div>
                    <div style={{ fontSize: '12.5px', color: '#9CA3AF' }}>{row.email}</div>
                </div>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            sortable: true,
            render: (row) => (
                <span
                    style={{
                        padding: '4px 10px',
                        borderRadius: '5px',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        backgroundColor: row.status === 'active' ? '#DCFCE7' : '#FEE2E2',
                        color: row.status === 'active' ? '#16A34A' : '#DC2626',
                    }}
                >
                    {row.status === 'active' ? 'Active' : 'Inactive'}
                </span>
            ),
        },
        {
            key: 'created_by_name',
            label: 'Added By',
            render: (row) => row.created_by_name || '—',
        },
        {
            key: 'last_login_at',
            label: 'Last Login',
            sortable: true,
            render: (row) => row.last_login_at ? new Date(row.last_login_at).toLocaleString() : 'Never',
        },
        {
            key: 'created_at',
            label: 'Created',
            sortable: true,
            render: (row) => new Date(row.created_at).toLocaleDateString(),
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (row) => (
                <button
                    onClick={() => setConfirmTarget(row)}
                    style={{
                        border: '1px solid #D1D5DB',
                        backgroundColor: '#ffffff',
                        color: row.status === 'active' ? '#DC2626' : '#16A34A',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        padding: '6px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                    }}
                >
                    {row.status === 'active' ? 'Deactivate' : 'Activate'}
                </button>
            ),
        },
    ];

    return (
        <div>
            <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>
                All Clients
            </h2>
            <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 24px 0' }}>
                View and manage client portal accounts
            </p>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: '1', minWidth: '220px', maxWidth: '320px' }}>
                    <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                    <input
                        type="text"
                        placeholder="Search by name or email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            width: '100%',
                            height: '38px',
                            border: '1px solid #D1D5DB',
                            borderRadius: '6px',
                            padding: '0 12px 0 32px',
                            fontSize: '13.5px',
                            outline: 'none',
                            boxSizing: 'border-box',
                            fontFamily: "'DM Sans', sans-serif",
                        }}
                    />
                </div>

                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={selectStyle}>
                    <option value="">All Statuses</option>
                    {ACCOUNT_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            <Table
                columns={columns}
                data={clients}
                loading={loading}
                sortBy={sortBy}
                order={order}
                onSortChange={handleSortChange}
                emptyMessage="No clients found."
            />

            {!loading && pagination.totalPages > 1 && (
                <Pagination
                    currentPage={page}
                    totalPages={pagination.totalPages}
                    limit={limit}
                    onPageChange={setPage}
                    onLimitChange={(newLimit) => { setLimit(newLimit); setPage(1); }}
                />
            )}

            <ConfirmDialog
                open={!!confirmTarget}
                title={confirmTarget?.status === 'active' ? 'Deactivate Client' : 'Activate Client'}
                message={
                    confirmTarget?.status === 'active'
                        ? `Are you sure you want to deactivate ${confirmTarget?.full_name}? They will be logged out immediately.`
                        : `Are you sure you want to activate ${confirmTarget?.full_name}? They will regain access immediately.`
                }
                confirmLabel={confirmTarget?.status === 'active' ? 'Deactivate' : 'Activate'}
                variant={confirmTarget?.status === 'active' ? 'danger' : 'primary'}
                loading={actionLoading}
                onConfirm={handleToggleStatus}
                onCancel={() => setConfirmTarget(null)}
            />
        </div>
    );
};

export default AllClients;