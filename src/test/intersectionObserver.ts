const observers = new Set<MockIntersectionObserver>();

export class MockIntersectionObserver {
  private callback: IntersectionObserverCallback;
  private elements: Element[] = [];

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }

  observe(element: Element) {
    this.elements.push(element);
    observers.add(this);
  }

  unobserve() {}

  disconnect() {
    this.elements = [];
    observers.delete(this);
  }

  takeRecords() {
    return [];
  }

  trigger(isIntersecting: boolean) {
    const entries = this.elements.map((target) => ({ isIntersecting, target }) as IntersectionObserverEntry);
    this.callback(entries, this as unknown as IntersectionObserver);
  }
}

export function triggerIntersection(isIntersecting = true) {
  observers.forEach((observer) => observer.trigger(isIntersecting));
}
