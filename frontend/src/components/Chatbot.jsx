import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Globe } from 'lucide-react';
import './Chatbot.css';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [language, setLanguage] = useState('en'); // 'en' or 'hi'
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! Welcome to PVC Interior Studio. How can I help you today?", sender: 'bot', lang: 'en' },
        { id: 2, text: "नमस्ते! पीवीसी इंटीरियर स्टूडियो में आपका स्वागत है। मैं आज आपकी कैसे मदद कर सकता हूँ?", sender: 'bot', lang: 'hi' }
    ]);
    const [inputText, setInputText] = useState('');
    const chatBodyRef = useRef(null);

    const qa = {
        en: [
            { q: "What are PVC panels?", a: "PVC panels are plastic wall coverings that are durable, moisture-resistant, and come in various designs for walls and ceilings." },
            { q: "What is price range?", a: "Our price range usually starts from ₹45 to ₹120 per sq. ft. depending on the design and material quality." },
            { q: "Installation time?", a: "A standard room installation usually takes 1-2 days depending on the complexity of the design." },
            { q: "Contact info?", a: "You can reach us at info@pvcstudio.com or call +91 98765 43210." }
        ],
        hi: [
            { q: "PVC panel kya hote hain?", a: "पीवीसी पैनल प्लास्टिक की दीवार कवरिंग हैं जो टिकाऊ, नमी प्रतिरोधी हैं और दीवारों और छतों के लिए विभिन्न डिजाइनों में आते हैं।" },
            { q: "Price kitna hota hai?", a: "हमारी मूल्य सीमा आमतौर पर डिजाइन और सामग्री की गुणवत्ता के आधार पर ₹45 से ₹120 प्रति वर्ग फुट से शुरू होती है।" },
            { q: "Installation me kitna time lagta hai?", a: "एक मानक कमरे की इंस्टॉलेशन में डिजाइन की जटिलता के आधार पर आमतौर पर 1-2 दिन लगते हैं।" },
            { q: "Contact info kya hai?", a: "आप हमसे info@pvcstudio.com पर संपर्क कर सकते हैं या +91 98765 43210 पर कॉल कर सकते हैं।" }
        ]
    };

    const toggleChat = () => setIsOpen(!isOpen);

    const handleOptionClick = (option) => {
        const userMsg = { id: Date.now(), text: option.q, sender: 'user' };
        const botMsg = { id: Date.now() + 1, text: option.a, sender: 'bot' };
        setMessages([...messages, userMsg, botMsg]);
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const userMsg = { id: Date.now(), text: inputText, sender: 'user' };
        setMessages([...messages, userMsg]);
        setInputText('');

        // Simple mock response for anything else
        setTimeout(() => {
            const botMsg = {
                id: Date.now() + 1,
                text: language === 'en'
                    ? "Thank you for your message. An expert will get back to you soon!"
                    : "आपके संदेश के लिए धन्यवाद। एक विशेषज्ञ जल्द ही आपसे संपर्क करेगा!",
                sender: 'bot'
            };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages]);

    const currentQA = language === 'en' ? qa.en : qa.hi;
    const currentMessages = messages.filter(m => !m.lang || m.lang === language);

    return (
        <div className={`chatbot-wrapper ${isOpen ? 'open' : ''}`}>
            {!isOpen && (
                <button className="chatbot-trigger" onClick={toggleChat}>
                    <MessageCircle color="white" size={30} />
                </button>
            )}

            {isOpen && (
                <div className="chat-window">
                    <div className="chat-header">
                        <div className="header-info">
                            <h3>Studio Assistant</h3>
                            <button className="lang-toggle" onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}>
                                <Globe size={16} /> {language === 'en' ? 'Hindi' : 'English'}
                            </button>
                        </div>
                        <button className="close-btn" onClick={toggleChat}><X size={20} /></button>
                    </div>

                    <div className="chat-body" ref={chatBodyRef}>
                        {currentMessages.map(msg => (
                            <div key={msg.id} className={`message ${msg.sender}`}>
                                <div className="message-content">{msg.text}</div>
                            </div>
                        ))}
                    </div>

                    <div className="chat-footer">
                        <div className="quick-options">
                            {currentQA.map((item, idx) => (
                                <button key={idx} onClick={() => handleOptionClick(item)} className="option-btn">
                                    {item.q}
                                </button>
                            ))}
                        </div>
                        <form className="input-area" onSubmit={handleSend}>
                            <input
                                type="text"
                                placeholder={language === 'en' ? "Type a message..." : "संदेश लिखें..."}
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                            />
                            <button type="submit" className="send-btn"><Send size={18} /></button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Chatbot;
