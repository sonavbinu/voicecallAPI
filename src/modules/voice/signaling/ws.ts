import { Server } from 'socket.io';
import http from 'http';
import { mediasoupManager } from '../mediasoupManager';

export function initVoiceSocket(server: http.Server) {
  const io = new Server(server, { path: '/ws/voice' });

  io.on('connection', socket => {
    socket.on('join', async ({ callId, userId }) => {
      // init provider if needed
      await mediasoupManager.init();
      // create or fetch transport and respond with transport info
    });

    socket.on('createTransport', async (data, cb) => {
      const transportInfo = await mediasoupManager.createWebRtcTransport();
      cb(transportInfo);
    });

    socket.on('produce', async (data, cb) => {
      const producerId = await mediasoupManager.createProducer(
        data.transportId,
        data.rtpParameters
      );
      socket.to(data.callId).emit('newProducer', { producerId });
      cb({ id: producerId });
    });

    // add more event handlers for consume/connectTransport/disconnect
  });

  return io;
}
