class PubSub {
  constructor() {
    // Store subscribers: { eventName: [callback1, callback2, ...] }
    this.subscribers = new Map();
    
    // Store wildcard subscribers for pattern matching
    this.patternSubscribers = new Map();
  }

  // Subscribe to a specific event
  subscribe(eventName, callback) {
    if (!this.subscribers.has(eventName)) {
      this.subscribers.set(eventName, []);
    }
    this.subscribers.get(eventName).push(callback);
    
    // Return unsubscribe function
    return () => {
      const subscribers = this.subscribers.get(eventName);
      if (subscribers) {
        const index = subscribers.indexOf(callback);
        if (index > -1) {
          subscribers.splice(index, 1);
        }
      }
    };
  }

  // Subscribe with pattern (e.g., "order.*")
  subscribePattern(pattern, callback) {
    if (!this.patternSubscribers.has(pattern)) {
      this.patternSubscribers.set(pattern, []);
    }
    this.patternSubscribers.get(pattern).push(callback);
    
    return () => {
      const subscribers = this.patternSubscribers.get(pattern);
      if (subscribers) {
        const index = subscribers.indexOf(callback);
        if (index > -1) {
          subscribers.splice(index, 1);
        }
      }
    };
  }

  // Publish an event
  publish(eventName, data) {
    console.log(`Publishing "${eventName}":`, data);
    
    // 1. Notify exact match subscribers
    const exactSubscribers = this.subscribers.get(eventName);
    if (exactSubscribers) {
      exactSubscribers.forEach(callback => {
        try {
          callback(data, eventName);
        } catch (error) {
          console.error(`Error in subscriber for ${eventName}:`, error);
        }
      });
    }

    // 2. Notify pattern subscribers
    this.patternSubscribers.forEach((callbacks, pattern) => {
      if (this.matchesPattern(eventName, pattern)) {
        callbacks.forEach(callback => {
          try {
            callback(data, eventName);
          } catch (error) {
            console.error(`Error in pattern subscriber ${pattern}:`, error);
          }
        });
      }
    });
  }

  // Pattern matching (simple wildcard)
  matchesPattern(eventName, pattern) {
    if (pattern === '*') return true;
    if (pattern.endsWith('.*')) {
      const prefix = pattern.slice(0, -2);
      return eventName.startsWith(prefix);
    }
    return eventName === pattern;
  }

  // Get subscription stats
  getStats() {
    return {
      totalEvents: this.subscribers.size + this.patternSubscribers.size,
      subscribers: Object.fromEntries(this.subscribers),
      patternSubscribers: Object.fromEntries(this.patternSubscribers)
    };
  }
}

// Export singleton instance
const pubSubInstance = new PubSub();

// Export both the class and the singleton instance
export { PubSub };  // Named export for the class
export default pubSubInstance;  