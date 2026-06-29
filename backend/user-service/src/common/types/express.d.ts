import { SessionPayload } from '../common/interfaces/session-payload.interface';

declare global {
  namespace Express {
    interface Request {
      session?: SessionPayload;
      sessionId?: string;
    }
  }
}

export {};
