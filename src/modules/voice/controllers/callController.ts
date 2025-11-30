import { error } from 'console';
import { getRandomValues } from 'crypto';
import { Request, Response } from 'express';
import { CallService } from '../services/callService';

const service = new CallService();

export async function createCall(req: Request, res: Response) {
  const { from, to } = req.body;

  try {
    const call = await service.createCall({ from, to });
    return res.status(201).json(call);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function getCall(req: Request, res: Response) {
  const callId = req.params.id;
  const call = await service.getCall(callId);
  if (!call) return res.status(404).json({ error: 'Not Found' });
  res.json(call);
}

export async function endCall(req: Request, res: Response) {
  const callId = req.params.id;
  await service.endCall(callId);
  res.status(204).end();
}

export default { createCall, getCall, endCall };
