import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:3000';
const USERNAME = 'NewbiePlayer';

console.log('--- STARTING TUTORIAL TEST ---');

const client = io(SOCKET_URL, {
    transports: ['websocket'],
    reconnection: false
});

client.on('connect', () => {
    console.log('Connected:', client.id);
    console.log('Requesting Tutorial...');
    client.emit('startTutorial', { username: USERNAME });
});

let turnCount = 0;

client.on('gameState', (state) => {
    // console.log('State received:', state.roomId);
    if (state.isTutorial) {
        const myId = client.id;
        const current = state.currentRound?.currentPlayerId;
        const phase = state.currentRound?.phase;
        
        console.log(`[DEBUG] Tutorial Active. Phase: ${phase}, MyID: ${myId}, Current: ${current}`);
        
        if (current === myId) {
            console.log('--- IT IS MY TURN ---');
            if (state.tutorialHint) {
                console.log('🎉 SUCCESS: Received Hint:', state.tutorialHint);
                client.disconnect();
                process.exit(0);
            } else {
                console.log('WARNING: My turn but no hint received yet.');
             }
        }
    } else {
        console.log('[DEBUG] isTutorial is FALSE!');
    }
});

client.on('error', (err) => {
    console.error('Error:', err);
    process.exit(1);
});

// Timeout
setTimeout(() => {
    console.log('TIMEOUT: Did not receive hint in time.');
    // process.exit(1); 
}, 10000);
