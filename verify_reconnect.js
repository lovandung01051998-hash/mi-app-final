import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:3000';
const ROOM_ID = 'test-reconnect-' + Math.random().toString(36).substring(7);
const USERNAME = 'ReconnectPlayer';

console.log('--- STARTING RECONNECTION TEST ---');

// Client 1: Initial Connection
const client1 = io(SOCKET_URL);

client1.on('connect', () => {
    console.log('[1] Connected:', client1.id);
    console.log('[1] Creating room:', ROOM_ID);
    client1.emit('createRoom', { username: USERNAME });
});

client1.on('roomCreated', (data) => {
    console.log('[1] Room created:', data.roomId);
    if (data.roomId !== ROOM_ID) { // Should match if we forced it, but server generates ID usually? No, creates own. Wait.
        // Actually createRoom takes username, returns random ID. 
        // Let's adapt.
    }
});

// Wait for event, then disconnect and reconnect
client1.on('gameState', (state) => {
    console.log('[1] Received GameState. Players:', state.players.map(p => p.username));
    
    // Determine if this is the first time or reconnection
    if (client1.id === state.players[0].id) {
        console.log('[1] Initial state received. Disconnecting in 2s...');
        setTimeout(() => {
            console.log('[1] Disconnecting...');
            client1.disconnect();
            
            // Start Client 2 (Same User)
            startReconnection(state.roomId);
        }, 2000);
    }
});

function startReconnection(roomId) {
    console.log('[2] Starting reconnection client...');
    const client2 = io(SOCKET_URL);
    
    client2.on('connect', () => {
        console.log('[2] Connected:', client2.id);
        console.log('[2] Attempting to join existing room with SAME username...');
        client2.emit('joinRoom', { roomId, username: USERNAME });
    });

    client2.on('gameState', (state) => {
        console.log('[2] RECONNECTION SUCCESSFUL! GameState received.');
        console.log('[2] Players in room:', state.players.map(p => `${p.username} (${p.id})`));
        const me = state.players.find(p => p.username === USERNAME);
        if (me && me.id === client2.id) {
            console.log('[2] VERIFIED: My socket ID matches the player ID in state.');
            console.log('--- TEST PASSED ---');
            client2.disconnect();
            process.exit(0);
        } else {
            console.error('[2] FAILED: ID mismatch or player not found.');
            process.exit(1);
        }
    });

    client2.on('error', (err) => {
        console.error('[2] Error:', err);
    });
}
