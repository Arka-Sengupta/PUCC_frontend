import React, { useState, useEffect, useRef } from "react";
import "../../assets/styles/ChatBot.css"
import { CiChat1 } from "react-icons/ci";
import { MdClose } from "react-icons/md";
import { IoMdSend } from "react-icons/io";
import { AnimatePresence, motion } from "motion/react"
import { presetQuestions, getAnswerForQuestion } from "../../services/chat/ChatService";
import type { ChatMessage } from "../../services/chat/ChatService";

const ChatBot: React.FC = () => {
    const [selectedChat, setSelectedChat] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        { sender: "bot", text: "Hi! Welcome to PUCC portal, you can choose from the following FAQs or write your query in the chatbox!" }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const chatWrapperRef = useRef<HTMLDivElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (selectedChat) {
            scrollToBottom();
        }
    }, [messages, selectedChat, isTyping]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (chatWrapperRef.current && !chatWrapperRef.current.contains(event.target as Node)) {
                setSelectedChat(false); // ...close the chat
            }
        };
        if (selectedChat) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [selectedChat]);

    const handleSend = (text: string) => {
        if (!text.trim()) return;
        
        // Add user message
        const newMessages: ChatMessage[] = [...messages, { sender: "user", text }];
        setMessages(newMessages);
        setInputValue("");
        setIsTyping(true);

        // Simulate a longer delay for bot response (mock API)
        setTimeout(() => {
            const answer = getAnswerForQuestion(text);
            setIsTyping(false);
            setMessages((prev) => [...prev, { sender: "bot", text: answer }]);
        }, 1500);
    };

    const handlePresetClick = (question: string) => {
        if (!isTyping) {
            handleSend(question);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSend(inputValue);
        }
    };

    return (
        <div className="chatbot-container" ref={chatWrapperRef}>
            {!selectedChat && (
                <div className="chatbot-outer-interface">
                    <motion.button
                        className="custom-chat-button"
                        whileHover={{ scale: 1.3 }}
                        whileTap={{ scale: 0.95 }}
                        title="chat & FaQs"
                        onClick={() => setSelectedChat((prev) => !prev)}
                    >
                        <CiChat1 size={28} />
                    </motion.button>
                </div>
            )}
            <AnimatePresence initial={false}>
                {selectedChat && (
                    <motion.div
                        className="chat-modal"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        key="box"
                    >
                        <div className="chat-header">
                            <h5>How may I help you</h5>
                            <button
                            onClick={() => setSelectedChat(false)}
                            className="btn"
                            aria-label="click to close the chat UI"
                            title="close chat UI"
                            style={{fontSize:"25px",color:"white",border:"none"}}
                            >
                               <MdClose/> 
                            </button>
                            
                        </div>

                        <div className="chat-body" style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto' }}>
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`chat-message ${msg.sender === "bot" ? "bot-message" : "user-message"}`} style={{
                                    alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                                    backgroundColor: msg.sender === "user" ? "#d1f0e4" : "#f1f1f1",
                                    padding: "8px 12px",
                                    borderRadius: "8px",
                                    maxWidth: "85%",
                                    wordWrap: "break-word",
                                    whiteSpace: "pre-wrap"
                                }}>
                                    {msg.text}
                                </div>
                            ))}
                            
                            {isTyping && (
                                <div className="typing-indicator" style={{ alignSelf: "flex-start" }}>
                                    <div className="typing-dot"></div>
                                    <div className="typing-dot"></div>
                                    <div className="typing-dot"></div>
                                </div>
                            )}
                            
                            <div className="preset-questions" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
                                {presetQuestions.map((pq) => (
                                    <button 
                                        key={pq.id} 
                                        onClick={() => handlePresetClick(pq.question)}
                                        style={{
                                            padding: "6px 12px",
                                            borderRadius: "16px",
                                            border: "1px solid #48807b",
                                            backgroundColor: "white",
                                            color: "#48807b",
                                            cursor: "pointer",
                                            fontSize: "13px"
                                        }}
                                    >
                                        {pq.question}
                                    </button>
                                ))}
                            </div>
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="chat-footer">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                className="chat-input"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                            />
                            <button className="send-btn" aria-label="Send message" onClick={() => handleSend(inputValue)}>
                                <IoMdSend size={20} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default ChatBot;