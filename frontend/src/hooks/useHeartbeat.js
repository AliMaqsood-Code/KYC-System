import { useEffect, useRef } from 'react';
import { heartbeatRequest } from '../api/status';

const HEARTBEAT_INTERVAL = 60 * 1000; // 1 minute
const CHANNEL_NAME = 'heartbeat_leader';

const useHeartbeat = (isAuthenticated) => {
    const isLeader = useRef(false);
    const intervalRef = useRef(null);
    const channelRef = useRef(null);

    const startBeating = () => {
        if (intervalRef.current) return;
        isLeader.current = true;
        heartbeatRequest().catch(() => {});
        intervalRef.current = setInterval(() => {
            heartbeatRequest().catch(() => {});
        }, HEARTBEAT_INTERVAL);
    };

    const stopBeating = () => {
        isLeader.current = false;
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    useEffect(() => {
        if (!isAuthenticated) return;

        const channel = new BroadcastChannel(CHANNEL_NAME);
        channelRef.current = channel;

        // announce presence to other tabs
        channel.postMessage('claim');

        // first tab to load becomes leader
        // if another tab claims leadership, step down
        channel.onmessage = (e) => {
            if (e.data === 'claim' && isLeader.current) {
                // someone else is claiming, step down and let them take over
                stopBeating();
            }
            if (e.data === 'leader_down' && !isLeader.current) {
                // previous leader closed, we take over
                channel.postMessage('claim');
                startBeating();
            }
        };

        // become leader immediately on first load
        startBeating();

        return () => {
            stopBeating();
            // notify other tabs this leader is gone
            channel.postMessage('leader_down');
            channel.close();
        };
    }, [isAuthenticated]);
};

export default useHeartbeat;