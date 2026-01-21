import {PubSub} from './pubsub.js';

// Subscribe to an event
const unsubscribe = PubSub.subscribe('user.created', (userData) => {
  console.log('User created event received:', userData);
  // Send welcome email
  sendWelcomeEmail(userData.email);
});

// Publish an event
PubSub.publish('user.created', {
  id: 'user_123',
  name: 'John Doe',
  email: 'john@example.com',
  createdAt: new Date()
});

// Output: User created event received: {id: 'user_123', ...}
