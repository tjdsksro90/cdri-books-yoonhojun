// jsdom에는 IntersectionObserver가 없어서 테스트용으로 만든 가짜 구현
// triggerIntersection()을 호출하면 "화면에 보임" 상황을 직접 만들 수 있음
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
