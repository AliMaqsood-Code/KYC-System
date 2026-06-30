import { useState, useEffect, useCallback } from 'react';
import { Search, Pencil, Power } from 'lucide-react';
import Table from '../../components/ui/table';
import Pagination from '../../components/ui/pagination';
import AgentStatusBadge from '../../components/admin/agentStatusBadge';
import EditAgentModal from '../../components/admin/editAgentModal';
import ConfirmDialog from '../../components/admin/confirmDialog';
import useAuthStore from '../../store/authStore';
import { getAgentsRequest, toggleAgentStatusRequest } from '../../api/admin';

const ROLE_LABELS = {
    admin: 'Administrator',
    senior_agent: 'Senior Agent',
    agent: 'Agent',
    trainee: 'Trainee',
};

const ACCOUNT_STATUS_OPTIONS = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
];

const AGENT_STATUS_OPTIONS = [
    { value: 'idle', label: 'Idle' },
    { value: 'break', label: 'Break' },
    { value: 'lunch', label: 'Lunch' },
    { value: 'offline', label: 'Offline' },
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

const AllAgents = () => {
    const setNotification = useAuthStore((state) => state.setNotification);

    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });

    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('');
    const [accountStatusFilter, setAccountStatusFilter] = useState('');
    const [agentStatusFilter, setAgentStatusFilter] = useState('');

    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(20);
    const [sortBy, setSortBy] = useState('status_updated_at');
    const [order, setOrder] = useState('asc');

    const [editingAgent, setEditingAgent] = useState(null);
    const [confirmTarget, setConfirmTarget] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(search), 300);
        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        setPage(1);
    }, [debouncedSearch, roleFilter, accountStatusFilter, agentStatusFilter]);

    const fetchAgents = useCallback(async () => {
        setLoading(true);
        try {
            const res = await getAgentsRequest({
                page,
                limit,
                search: debouncedSearch || undefined,
                role: roleFilter || undefined,
                status: accountStatusFilter || undefined,
                agentStatus: agentStatusFilter || undefined,
                sortBy,
                order,
            });
            setAgents(res.data.agents);
            setPagination(res.data.pagination);
        } catch (err) {
            setNotification(err.response?.data?.message || 'Failed to load agents', 'error');
        } finally {
            setLoading(false);
        }
    }, [page, limit, debouncedSearch, roleFilter, accountStatusFilter, agentStatusFilter, sortBy, order, setNotification]);

    useEffect(() => {
        fetchAgents();
    }, [fetchAgents]);

    const handleSortChange = (key) => {
        if (sortBy === key) {
            setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortBy(key);
            setOrder('asc');
        }
    };

    const handleEditSuccess = (updated) => {
        setAgents((prev) => prev.map((a) => (a.id === updated.id ? { ...a, ...updated } : a)));
    };

    const handleToggleStatus = async () => {
        if (!confirmTarget) return;
        const newStatus = confirmTarget.status === 'active' ? 'inactive' : 'active';

        setActionLoading(true);
        try {
            await toggleAgentStatusRequest(confirmTarget.id, newStatus);
            setNotification(`Agent ${newStatus === 'active' ? 'activated' : 'deactivated'} successfully`, 'success');
            setAgents((prev) =>
                prev.map((a) => (a.id === confirmTarget.id ? { ...a, status: newStatus } : a))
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
            key: 'role',
            label: 'Role',
            sortable: true,
            render: (row) => ROLE_LABELS[row.role] || row.role,
        },
        {
            key: 'status_updated_at',
            label: 'Agent Status',
            sortable: true,
            render: (row) => <AgentStatusBadge status={row.agent_status} updatedAt={row.status_updated_at} />,
        },
        {
            key: 'status',
            label: 'Account Status',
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
            key: 'last_login_at',
            label: 'Last Login',
            sortable: true,
            render: (row) => row.last_login_at ? new Date(row.last_login_at).toLocaleString() : '—',
        },
        {
            key: 'actions',
            label: '',
            width: '90px',
            render: (row) => (
                <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                        onClick={() => setEditingAgent(row)}
                        title="Edit"
                        style={{
                            width: '30px', height: '30px', borderRadius: '6px',
                            border: '1px solid #D1D5DB', backgroundColor: '#ffffff',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#373E48',
                        }}
                    >
                        <Pencil size={14} />
                    </button>
                    <button
                        onClick={() => setConfirmTarget(row)}
                        title={row.status === 'active' ? 'Deactivate' : 'Activate'}
                        style={{
                            width: '30px', height: '30px', borderRadius: '6px',
                            border: '1px solid #D1D5DB', backgroundColor: '#ffffff',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: row.status === 'active' ? '#DC2626' : '#16A34A',
                        }}
                    >
                        <Power size={14} />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div>
            <h2 style={{ color: '#062252', fontSize: '22px', fontWeight: 700, margin: '0 0 6px 0' }}>
                All Agents
            </h2>
            <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 24px 0' }}>
                Manage agent accounts, roles, and access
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

                <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} style={selectStyle}>
                    <option value="">All Roles</option>
                    {Object.entries(ROLE_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                    ))}
                </select>

                <select value={accountStatusFilter} onChange={(e) => setAccountStatusFilter(e.target.value)} style={selectStyle}>
                    <option value="">All Account Statuses</option>
                    {ACCOUNT_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>

                <select value={agentStatusFilter} onChange={(e) => setAgentStatusFilter(e.target.value)} style={selectStyle}>
                    <option value="">All Agent Statuses</option>
                    {AGENT_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            <Table
                columns={columns}
                data={agents}
                loading={loading}
                sortBy={sortBy}
                order={order}
                onSortChange={handleSortChange}
                emptyMessage="No agents found."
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

            <EditAgentModal
                open={!!editingAgent}
                agent={editingAgent}
                onClose={() => setEditingAgent(null)}
                onSuccess={handleEditSuccess}
            />

            <ConfirmDialog
                open={!!confirmTarget}
                title={confirmTarget?.status === 'active' ? 'Deactivate Agent' : 'Activate Agent'}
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

export default AllAgents;