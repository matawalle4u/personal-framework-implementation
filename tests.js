import { PubSub } from './pubsub.js';
const myPubSub = new PubSub();

// Subscribe to an event
const unsubscribe = myPubSub.subscribe('user.created', (userData) => {
  console.log('User created event received:', userData);
  // Send welcome email
  
});

// Publish an event
myPubSub.publish('user.created', {
  id: 'user_123',
  name: 'John Doe',
  email: 'john@example.com',
  createdAt: new Date()
});

// Output: User created event received: {id: 'user_123', ...}
