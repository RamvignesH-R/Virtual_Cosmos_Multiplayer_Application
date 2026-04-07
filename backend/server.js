require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cosmos';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected to', MONGODB_URI))
  .catch(err => {
      console.log('MongoDB connection warning:', err.message);
      console.log('Failing over to in-memory mode safely.');
  });

const players = {}; 
const PROXIMITY_RADIUS = 150; 

const getRoomId = (id1, id2) => [id1, id2].sort().join('_');

io.on('connection', (socket) => {
  console.log('User connected socket ID:', socket.id);

  socket.on('join_cosmos', async (userData) => {
     players[socket.id] = {
         id: socket.id,
         username: userData.username,
         avatarSettings: userData.avatarSettings,
         x: Math.random() * 400 + 100,
         y: Math.random() * 400 + 100,
         activeChat: null
     };
     
     socket.emit('init_players', players);
     socket.broadcast.emit('player_joined', players[socket.id]);
     checkProximity(socket.id);
  });

  socket.on('move', (pos) => {
     if (players[socket.id]) {
         players[socket.id].x = pos.x;
         players[socket.id].y = pos.y;
         
         io.emit('player_moved', { id: socket.id, x: pos.x, y: pos.y });
         checkProximity(socket.id);
     }
  });

  socket.on('send_chat_message', (msg) => {
     // Ensure we broadcast to the actual socket room
     io.to(msg.roomId).emit('receive_chat_message', {
         sender: msg.sender,
         text: msg.text,
         timestamp: Date.now()
     });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    const p = players[socket.id];
    
    // Alert partner if they were in a chat
    if (p && p.activeChat) {
        io.to(p.activeChat).emit('chat_disconnected');
    }

    delete players[socket.id];
    io.emit('player_left', socket.id);
  });
});

function checkProximity(movedSocketId) {
    const p1 = players[movedSocketId];
    if (!p1) return;

    Object.keys(players).forEach(otherId => {
        if (otherId === movedSocketId) return;
        const p2 = players[otherId];
        
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const roomId = getRoomId(movedSocketId, otherId);

        if (distance < PROXIMITY_RADIUS) {
            if (p1.activeChat !== roomId) {
                p1.activeChat = roomId;
                p2.activeChat = roomId;
                
                const socket1 = io.sockets.sockets.get(movedSocketId);
                const socket2 = io.sockets.sockets.get(otherId);
                
                if (socket1) {
                    socket1.join(roomId);
                    socket1.emit('chat_connected', { roomId, partner: p2 });
                }
                if (socket2) {
                    socket2.join(roomId);
                    socket2.emit('chat_connected', { roomId, partner: p1 });
                }
            }
        } else {
            if (p1.activeChat === roomId) {
                p1.activeChat = null;
                p2.activeChat = null;
                
                const socket1 = io.sockets.sockets.get(movedSocketId);
                const socket2 = io.sockets.sockets.get(otherId);
                
                if (socket1) {
                    socket1.leave(roomId);
                    socket1.emit('chat_disconnected');
                }
                if (socket2) {
                    socket2.leave(roomId);
                    socket2.emit('chat_disconnected');
                }
            }
        }
    });
}

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Cosmos backend running on port ${PORT}`);
});
