import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:3000';
const USERNAME = 'BigSpender';

console.log('--- STARTING SHOP TEST ---');

const client = io(SOCKET_URL, {
    transports: ['websocket'],
    reconnection: false
});

client.on('connect_error', (err) => {
    console.error('Connection Error:', err.message);
});

client.on('connect', () => {
    console.log('Connected:', client.id);
    client.emit('createRoom', { username: USERNAME });
});

let roomId = null;
let initialCoins = null;

client.on('gameState', (state) => {
    roomId = state.roomId;
    const me = state.players.find(p => p.id === client.id);
    
    if (initialCoins === null) {
        initialCoins = me.coins;
        console.log(`Initial Balance: ${initialCoins}`);
        
        // Buy Item (Cost 500) - assuming 'skin_neon' exists and costs 500 as per plan
        console.log('Buying "skin_neon" for 500...');
        client.emit('buyItem', { roomId, itemId: 'skin_neon', cost: 500 });
    } else {
        // State update after purchase?
        console.log(`Updated Balance: ${me.coins}`);
        console.log(`Inventory:`, me.inventory);
        
        if (me.coins === initialCoins - 500 && me.inventory.includes('skin_neon')) {
            console.log('--- TEST PASSED: Item bought and balance deducted ---');
            client.disconnect();
            process.exit(0);
        }
    }
});

client.on('purchaseSuccess', (data) => {
    console.log('Purchase Success Event:', data);
});

client.on('error', (err) => {
    console.error('Error:', err);
    process.exit(1);
});
