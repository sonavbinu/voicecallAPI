import { VoiceProvider } from '../types';
import { mediasoupProvider } from '../providers/mediaSoupProvider';

export const CallService = (provider: VoiceProvider = mediasoupProvider) => {
  const createCall = async ({ from, to }: { from: string; to: string }) => {
    const callId = 'generate-uuid';
    await provider.createRoom(callId);

    return { id: callId, from, to, status: 'ringing' };
  };
  const getCall = async (callId: string) => {
    return { id: callId, status: 'in-progress' };
  };
  const endCall = async (callId: string) => {
    await provider.endCall(callId);
  };
  return {
    createCall,
    getCall,
    endCall,
  };
};
