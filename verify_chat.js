import { io } from "socket.io-client";

const socket1 = io("http://localhost:3000");
const socket2 = io("http://localhost:3000");

let step = 0;
let roomId = '';

socket1.on('connect', () => {
    console.log('Client 1 connected');
    socket1.emit('createRoom', { username: 'Player1' });
});

socket1.on('gameState', (state) => {
    if (step === 0) {
        roomId = state.roomId;
        console.log('Client 1 created room:', roomId);
        step = 1;
        socket2.emit('joinRoom', { roomId, username: 'Player2' });
    }
});

socket2.on('gameState', (state) => {
    if (step === 1 && state.players.length === 2) {
        console.log('Client 2 joined room');
        step = 2;
        setTimeout(() => {
            console.log('Client 1 sending chat...');
            socket1.emit('sendChat', { roomId, message: 'Hello World' });
        }, 500);
    }
});

socket2.on('chatMessage', (msg) => {
    console.log('Client 2 received chat:', msg);
    if (msg.message === 'Hello World' && msg.username === 'Player1') {
        console.log('Chat verified!');
        step = 3;
        setTimeout(() => {
            console.log('Client 2 sending emoji...');
            socket2.emit('sendEmoji', { roomId, emoji: '👍' }); 
        }, 500);
    }
});

socket1.on('emojiReaction', (data) => {
    console.log('Client 1 received emoji:', data);
    if (data.emoji === '👍') {
        console.log('Emoji verified!');
        process.exit(0);
    }
});

setTimeout(() => {
    console.error('Timeout waiting for verification');
    process.exit(1);
}, 10000);
