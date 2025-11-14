'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatbotWithToggle } from '@/hooks/useChatbot';

const Chatbot = () => {
  const {
    messages,
    isTyping,
    commonQuestions,
    messagesEndRef,
    sendMessage,
    sendQuickQuestion,
    isOpen,
    toggleChat,
    resetConversation
  } = useChatbotWithToggle(false);

  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    sendMessage(inputMessage);
    setInputMessage('');
  };

  const handleQuickQuestion = (question) => {
    sendQuickQuestion(question);
    setInputMessage('');
  };

  const handleResetChat = () => {
    resetConversation();
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Bouton flottant du chatbot */}
      <motion.button
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center ${
          isOpen ? 'bg-red-500' : 'bg-green-600 hover:bg-green-700'
        } transition-colors duration-300`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleChat}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="text-white text-xl"
            >
              ✕
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="text-white text-xl"
            >
              💬
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Fenêtre du chatbot */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/20 z-40 lg:bg-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleChat}
            />
            
            {/* Fenêtre de chat */}
            <motion.div
              className="fixed bottom-20 right-6 w-96 max-w-[calc(100vw-3rem)] h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* En-tête avec bouton reset */}
              <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4 rounded-t-2xl relative">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    🤖
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">Assistant Djolof Farm</h3>
                    <p className="text-green-100 text-sm">Expert produits bio & livraison</p>
                  </div>
                </div>
                <button
                  onClick={handleResetChat}
                  className="absolute top-3 right-3 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  title="Nouvelle conversation"
                >
                  <span className="text-xs">🔄</span>
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} ${
                      message.sender === 'system' ? 'justify-center' : ''
                    }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {message.sender === 'system' ? (
                      <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-lg px-3 py-2 text-xs max-w-[80%] text-center">
                        {message.text}
                      </div>
                    ) : (
                      <div
                        className={`max-w-[80%] rounded-2xl p-3 ${
                          message.sender === 'user'
                            ? 'bg-green-500 text-white rounded-br-none'
                            : 'bg-white text-gray-800 rounded-bl-none shadow-sm border'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'user' ? 'text-green-100' : 'text-gray-500'
                        }`}>
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    className="flex justify-start"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="bg-white text-gray-800 rounded-2xl rounded-bl-none p-3 shadow-sm border">
                      <div className="flex items-center gap-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                        <span className="text-xs text-gray-500">Djolof Farm écrit...</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Questions rapides par catégorie */}
              {messages.length <= 2 && (
                <div className="px-4 pt-2 bg-white border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-2">Choisissez une catégorie :</p>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {Object.entries(commonQuestions).map(([category, questions]) => (
                      <div key={category}>
                        <p className="text-xs font-semibold text-green-600 mb-1 capitalize">
                          {category === 'produits' && '🛒 Produits Bio'}
                          {category === 'prix' && '💰 Prix & Promos'}
                          {category === 'commande' && '📱 Commande'}
                          {category === 'livraison' && '🚚 Livraison'}
                          {category === 'traçabilité' && '🔍 Traçabilité'}
                          {category === 'support' && '💝 Support'}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {questions.slice(0, 2).map((question, index) => (
                            <button
                              key={index}
                              onClick={() => handleQuickQuestion(question)}
                              className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-lg hover:bg-green-100 transition-colors border border-green-200"
                            >
                              {question}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-4 border-t border-gray-200 bg-white">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Posez votre question sur nos produits bio..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 text-sm"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isTyping}
                    className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <span className="text-lg">↑</span>
                  </button>
                </div>
                <p className="text-xs text-gray-500 text-center mt-2">
                  Réponses instantanées • Expert produits bio • Support 7j/7
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;