// src/hooks/useChatbot.js
import { useState, useCallback, useRef, useEffect } from 'react';

export const useChatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Bonjour ! Je suis l'assistant Djolof Farm. Je peux vous renseigner sur nos produits bio, les prix, les commandes, la livraison et bien plus !",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Questions rapides par catégorie
  const commonQuestions = {
    produits: [
      "Quels produits bio avez-vous en stock ?",
      "Les œufs sont-ils vraiment bio ?",
      "Quelle est la date de production des œufs ?",
      "Avez-vous du moringa en poudre ?"
    ],
    prix: [
      "Quel est le prix des œufs bio ?",
      "Y a-t-il des promotions ?",
      "Acceptez-vous les paiements en plusieurs fois ?",
      "Quels sont les frais de livraison ?"
    ],
    commande: [
      "Comment passer une commande ?",
      "Quels modes de paiement acceptez-vous ?",
      "Comment vérifier mon panier ?",
      "Que faire si le paiement échoue ?"
    ],
    livraison: [
      "Combien de temps pour livrer à Dakar ?",
      "Livrez-vous le week-end ?",
      "Comment suivre ma commande ?",
      "Options de retrait à Dahra ?"
    ],
    traçabilité: [
      "Comment scanner le QR code ?",
      "D'où viennent vos œufs ?",
      "Vos produits sont-ils certifiés bio ?",
      "Quelle est la chaîne du froid ?"
    ],
    support: [
      "Comment contacter le service client ?",
      "Politique de retour/remboursement ?",
      "Comment devenir ambassadeur ?",
      "Abonnement paniers hebdomadaires ?"
    ]
  };

  // Base de connaissances du chatbot
  const knowledgeBase = {
    // PRODUITS (40%)
    "produits_stock": {
      response: "🎯 Nous avons : œufs bio frais, laitue, tomates, carottes, moringa en poudre, bissap séché, produits laitiers artisanaux. Tous nos produits sont 100% bio et traçables !",
      category: "produits",
      keywords: ["stock", "disponible", "produit", "disponibilité"]
    },
    "oeufs_bio": {
      response: "🥚 Nos œufs sont certifiés bio ANIDA. Les poules sont élevées en plein air, nourries avec des aliments bio sans OGM, et bénéficient d'un espace de 4m² par poule.",
      category: "produits",
      keywords: ["œuf", "bio", "poule", "élevage"]
    },
    "date_production": {
      response: "📅 La date de production est indiquée sur chaque boîte d'œufs. La durée de conservation est de 28 jours. Nos légumes sont récoltés le matin même de la livraison.",
      category: "produits", 
      keywords: ["date", "production", "œuf", "conservation"]
    },
    "prix_oeufs": {
      response: "💰 Œufs bio : 1.200 FCFA la douzaine. Carton de 30 œufs : 2.800 FCFA (économisez 400 FCFA).",
      category: "prix",
      keywords: ["prix", "œuf", "combien", "coûte"]
    },
    "modes_paiement": {
      response: "💸 Wave, Orange Money, carte bancaire, espèces à la livraison. Tous sécurisés et instantanés.",
      category: "commande",
      keywords: ["paiement", "payer", "wave", "orange money"]
    },
    "delai_livraison": {
      response: "⏰ Dakar : 2-4h. Banlieue : 4-6h. Commandes avant 14h = livraison jour même. Suivi en temps réel.",
      category: "livraison",
      keywords: ["livrer", "dakar", "délai", "temps"]
    },
    "scanner_qr": {
      response: "📱 Utilisez l'appareil photo de votre smartphone sur le QR code. Histoire complète du produit en 3 secondes !",
      category: "traçabilité",
      keywords: ["qr", "scanner", "code", "traçabilité"]
    },
    "contact_service": {
      response: "📞 +221 78 826 59 85 (appel/WhatsApp). Email : contact@djoloffarm.sn. 7j/7, 6h-22h.",
      category: "support",
      keywords: ["contacter", "service client", "téléphone", "whatsapp"]
    },

    // Réponses supplémentaires pour couvrir toutes vos questions
    "additifs": "🌿 Aucun additif, pesticide ou OGM ! Nous utilisons des méthodes naturelles : compost bio, lutte biologique, et rotation des cultures.",
    "moringa_composition": "🌱 Moringa en poudre : 100% feuilles de moringa séchées. Riche en protéines (27%), calcium, fer, potassium et vitamines A, C, E.",
    "promotions": "🎁 10% de réduction sur première commande ! Programme fidélité : 1 point par 100 FCFA, échangeable contre des produits.",
    "paiement_plusieurs_fois": "💳 Oui ! Paiement en 2 ou 3 fois sans frais pour commandes > 15.000 FCFA. Via Wave ou Orange Money.",
    "points_relais": "🏪 Oui ! 5 points à Dakar : Marché Kermel, Sacré Cœur, Ouakam, Grand Yoff, Parcelles Assainies.",
    "certification_bio": "✅ Certifié ANIDA. Contrôles trimestriels. Méthodes respectueuses de l'environnement. Documentation disponible.",
    "devenir_ambassadeur": "🌟 Programme Ambassadeurs : parrainez 5 amis = 5.000 FCFA + produits gratuits. Contactez-nous !",

    "default": "🤔 Je n'ai pas bien compris. Pouvez-vous reformuler ou choisir une catégorie ci-dessous ? Je suis là pour vous aider !"
  };

  // Fonction de scoring pour trouver la meilleure réponse
  const findBestResponse = useCallback((userMessage) => {
    const message = userMessage.toLowerCase();
    let bestMatch = { key: 'default', score: 0 };

    // Parcourir la base de connaissances avec scoring
    Object.entries(knowledgeBase).forEach(([key, data]) => {
      if (typeof data === 'string') return; // Skip les réponses simples
      
      let score = 0;
      data.keywords.forEach(keyword => {
        if (message.includes(keyword)) {
          score += 1;
          // Bonus pour les mots exacts
          if (message === keyword || message.includes(` ${keyword} `)) {
            score += 2;
          }
        }
      });
      
      if (score > bestMatch.score) {
        bestMatch = { key, score };
      }
    });

    // Seuil minimum pour éviter les faux positifs
    if (bestMatch.score >= 2) {
      return knowledgeBase[bestMatch.key].response;
    }

    // Fallback vers la logique conditionnelle classique
    if (message.includes('stock') || message.includes('disponible')) return knowledgeBase.produits_stock.response;
    if (message.includes('œuf') && message.includes('bio')) return knowledgeBase.oeufs_bio.response;
    if (message.includes('date') && message.includes('production')) return knowledgeBase.date_production.response;
    if (message.includes('prix') && message.includes('œuf')) return knowledgeBase.prix_oeufs.response;
    if (message.includes('paiement') || message.includes('wave')) return knowledgeBase.modes_paiement.response;
    if (message.includes('livrer') && message.includes('dakar')) return knowledgeBase.delai_livraison.response;
    if (message.includes('qr') || message.includes('scanner')) return knowledgeBase.scanner_qr.response;
    if (message.includes('contacter') || message.includes('service client')) return knowledgeBase.contact_service.response;

    return knowledgeBase.default;
  }, []);

  // Gestion de l'envoi de message
  const sendMessage = useCallback(async (userMessage) => {
    if (!userMessage.trim()) return;

    // Ajouter le message utilisateur
    const userMsg = {
      id: Date.now(),
      text: userMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simuler le traitement IA
    try {
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
      
      const botResponse = findBestResponse(userMessage);
      
      const botMsg = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error('Erreur chatbot:', error);
      const errorMsg = {
        id: Date.now() + 1,
        text: "😔 Désolé, je rencontre un problème technique. Veuillez réessayer ou nous contacter au +221 78 826 59 85",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  }, [findBestResponse]);

  // Gestion des questions rapides
  const sendQuickQuestion = useCallback((question) => {
    sendMessage(question);
  }, [sendMessage]);

  // Réinitialiser la conversation
  const resetConversation = useCallback(() => {
    setMessages([
      {
        id: 1,
        text: "👋 Bonjour ! Je suis l'assistant Djolof Farm. Je peux vous renseigner sur nos produits bio, les prix, les commandes, la livraison et bien plus !",
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  }, []);

  // Récupérer les statistiques d'utilisation
  const getChatStats = useCallback(() => {
    const userMessages = messages.filter(msg => msg.sender === 'user');
    const botMessages = messages.filter(msg => msg.sender === 'bot');
    
    return {
      totalMessages: messages.length,
      userMessages: userMessages.length,
      botMessages: botMessages.length,
      lastInteraction: messages.length > 1 ? messages[messages.length - 1].timestamp : null
    };
  }, [messages]);

  // Fonction pour ajouter un message système (erreurs, notifications)
  const addSystemMessage = useCallback((text, type = 'info') => {
    const systemMsg = {
      id: Date.now(),
      text,
      sender: 'system',
      type,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, systemMsg]);
  }, []);

  // Export des données pour analytics
  const getConversationData = useCallback(() => {
    return {
      messages,
      stats: getChatStats(),
      duration: messages.length > 1 ? 
        (messages[messages.length - 1].timestamp - messages[0].timestamp) / 1000 : 0
    };
  }, [messages, getChatStats]);

  // Auto-scroll vers le bas
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return {
    // État
    messages,
    isTyping,
    commonQuestions,
    
    // Références
    messagesEndRef,
    
    // Actions
    sendMessage,
    sendQuickQuestion,
    resetConversation,
    addSystemMessage,
    
    // Données
    getChatStats,
    getConversationData,
    
    // Utilitaires
    findBestResponse
  };
};

// Hook pour la gestion de l'état ouvert/fermé du chatbot
export const useChatbotToggle = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);

  const openChat = useCallback(() => setIsOpen(true), []);
  const closeChat = useCallback(() => setIsOpen(false), []);
  const toggleChat = useCallback(() => setIsOpen(prev => !prev), []);

  return {
    isOpen,
    openChat,
    closeChat,
    toggleChat
  };
};

// Hook combiné pour une utilisation facile
export const useChatbotWithToggle = (initialOpen = false) => {
  const chatbot = useChatbot();
  const toggle = useChatbotToggle(initialOpen);

  return {
    ...chatbot,
    ...toggle
  };
};