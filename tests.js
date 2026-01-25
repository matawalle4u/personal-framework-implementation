import { PubSub } from './pubsub.js';
const myPubSub = new PubSub();


myPubSub.publish('user.created', {
  id: 'user_123',
  name: 'John Doe',
  email: 'matawalle4u@gmail.com'
});

myPubSub.publish('user.updated', {
  id: 'user_123',
  name: 'John Doe',
  email: 'newmatawalle4u@gmail.com'
});

myPubSub.subscribe('user.created', (data) => {
  console.log('User created event received:', data);
});

myPubSub.subscribe('user.updated', (data) => {
  console.log('User updated event received:', data);
});

// Output: User created event received: {id: 'user_123', ...}
