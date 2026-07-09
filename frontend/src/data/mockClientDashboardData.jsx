// TEMPORARY: hardcoded placeholder data for the client dashboard UI.
// Replace with real API calls once the KYC case/upload endpoints exist.

export const mockStats = [
    { key: 'total', label: 'Total Uploads', value: 1721, trend: '+12%', trendPositive: true, color: '#0363DC' },
    { key: 'pending', label: 'Pending', value: 143, color: '#D97706' },
    { key: 'inProgress', label: 'In Progress', value: 87, color: '#0363DC' },
    { key: 'completed', label: 'Completed', value: 1394, trend: '+8%', trendPositive: true, color: '#16A34A' },
    { key: 'attention', label: 'Requires Attention', value: 97, color: '#DC2626' },
];

export const mockActivity = [
    { id: 1, type: 'completed', title: 'Verification Completed', time: '09:42', detail: 'VRQ-8820 — CLI-ZBR-0088 passed all checks.' },
    { id: 2, type: 'warning', title: 'Additional Information Requested', time: '08:15', detail: 'VRQ-8839 — Client GVB-0034 needs updated proof of address.' },
    { id: 3, type: 'info', title: 'Verification Started', time: '07:58', detail: 'VRQ-8841 — KYC processing initiated for FCB-0091.' },
    { id: 4, type: 'info', title: 'Files Uploaded', time: '07:30', detail: 'kyc_batch_aug01.csv — 312 records queued for processing.' },
    { id: 5, type: 'rejected', title: 'Verification Rejected', time: 'Yesterday', detail: 'VRQ-8815 — AML check failed; records returned to client.' },
    { id: 6, type: 'completed', title: 'Verification Completed', time: 'Yesterday', detail: 'VRQ-8811 — CLI-TPN-0099 identity confirmed.' },
];

export const mockTrend = [
    { day: 'Mon', uploads: 210, completed: 180 },
    { day: 'Tue', uploads: 260, completed: 230 },
    { day: 'Wed', uploads: 190, completed: 175 },
    { day: 'Thu', uploads: 300, completed: 250 },
    { day: 'Fri', uploads: 280, completed: 260 },
    { day: 'Sat', uploads: 150, completed: 140 },
    { day: 'Sun', uploads: 120, completed: 115 },
];

export const mockRecentUploads = [
    { id: 'UPL-2291', fileName: 'kyc_batch_aug01.csv', date: '2026-07-08', records: 312, status: 'Processing', progress: 64 },
    { id: 'UPL-2290', fileName: 'individual_docs_bulk.zip', date: '2026-07-07', records: 48, status: 'Completed', progress: 100 },
    { id: 'UPL-2289', fileName: 'corp_verification_q3.csv', date: '2026-07-06', records: 120, status: 'Requires Attention', progress: 40 },
    { id: 'UPL-2288', fileName: 'kyc_batch_jul30.csv', date: '2026-07-01', records: 275, status: 'Completed', progress: 100 },
];