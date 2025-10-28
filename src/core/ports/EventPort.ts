/**
 * EventPort — outbound port for publishing domain events.
 * The core calls this; adapters implement it (console, message queue, etc.).
 */
export interface DomainEvent {
  readonly type: string;
  readonly occurredAt: Date;
  readonly payload: Record<string, unknown>;
}

export interface EventPort {
  publish(event: DomainEvent): Promise<void>;
}

/** No-op adapter used in tests or when events are not needed. */
export class NullEventAdapter implements EventPort {
  async publish(_event: DomainEvent): Promise<void> {}
}

/** In-memory adapter that records published events for assertion in tests. */
export class InMemoryEventAdapter implements EventPort {
  readonly published: DomainEvent[] = [];

  async publish(event: DomainEvent): Promise<void> {
    this.published.push(event);
  }
}
