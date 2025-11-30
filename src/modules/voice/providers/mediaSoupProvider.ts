import { VoiceProvider } from '../types';
import { mediasoupManager } from '../mediasoupManager';

export const mediasoupProvider: VoiceProvider = {
  init: async () => await mediasoupManager.init(),
  createRoom: async (roomId: string) => {
    /* create router/room mapping */
  },
  createTransport: async (roomId: string) =>
    mediaManager.createWebRtcTransport(),
  connectTransport: async (roomId, transportId, dtls) => {
    /* connect transport */
  },
  produce: async (roomId, transportId, rtpParameters) => {
    /* produce */ return 'producerId';
  },
  consume: async (roomId, transportId, producerId, rtpCapabilities) => {
    /* consume */ return { id: 'consumerId', rtpParameters: {} };
  },
  endCall: async callId => {
    /* close transports & release resources */
  },
};
