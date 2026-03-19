import conversations from '../data/messages.json';

export const getConversations = (userId) => {
  const filtered = conversations.filter(c => c.participants.includes(userId));
  return Promise.resolve(filtered);
};

export const getMessages = (conversationId) => {
  const conv = conversations.find(c => c.id === conversationId);
  return conv
    ? Promise.resolve(conv.messages)
    : Promise.reject(new Error('Conversation introuvable.'));
};

export const sendMessage = (conversationId, message) => {
  const newMessage = {
    id: `m${Date.now()}`,
    contenu: message,
    timestamp: new Date().toISOString(),
  };
  return Promise.resolve(newMessage);
};
