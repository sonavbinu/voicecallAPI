export interface VoiceProvider {
  init(): Promise<void>;
  createRoom(roomId: string): Promise<void>;
  createTransport(roomId: string): Promise<TransportInfo>;
  connectTransport(
    roomId: string,
    transportId: string,
    dtlsParameters: any
  ): Promise<void>;
  produce(
    roomId: string,
    transportId: string,
    rtpParameters: any
  ): Promise<string>;
  consume(
    roomId: string,
    transportId: string,
    producerId: string,
    rtpCapabilities: any
  ): Promise<ConsumerInfo>;
  endCall(callId: string): Promise<void>;
}
