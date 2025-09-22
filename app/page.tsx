'use client';

import { useState, useEffect, useRef } from 'react';

const samplePrompts = [
  {
    title: "Find Suppliers",
    query: "Find RMC suppliers in Kochi with a rating above 4.5.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Get Industry Knowledge",
    query: "What are the benefits of using M-Sand over river sand?",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "List Professionals",
    query: "List structural engineers in Kozhikode.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Ask for Advice",
    query: "What permits are required for a residential building construction in Kerala?",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Home() { 
  type ResultItem = {
    name: string;
    location: string;
    rating: number;
  };

  type Message = { from: string; text?: string; results?: ResultItem[] };
  const [messages, setMessages] = useState<Message[]>([
    {
      from: 'bot',
      text: "Hello! I'm the BUILDNET AI assistant. I can help you find contractors, answer industry questions, and provide recommendations for your construction projects in Kerala. How can I help you today?",
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
 
  useEffect(() => {
    if (chatContainerRef.current) { // Property 'scrollTop' does not exist on type 'never'.
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleUserQuery = () => {
    const query = inputValue.trim();
    if (!query) return;
 
    setMessages((prev) => [...prev, { from: 'user', text: query }]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      handleBotResponse(query);
    }, 1500);
  };

  const handleBotResponse = (query: string) => {
    const lowerQuery = query.toLowerCase();
    let botResponse: Message;

    if (lowerQuery.includes('rmc suppliers')) {
      const mockData = [
        { name: 'Kochi Concrete Co.', location: 'Kakkanad, Kochi', rating: 4.8 },
        { name: 'BuildStrong RMC', location: 'Edappally, Kochi', rating: 4.7 },
        { name: 'Perfect Mix', location: 'Aluva, Kochi', rating: 4.6 },
      ];
      botResponse = { from: 'bot', results: mockData };
    } else if (lowerQuery.includes('m-sand')) {
      botResponse = {
        from: 'bot',
        text: "M-Sand (Manufactured Sand) offers several advantages over river sand. It has a consistent grain size and shape, which leads to stronger, more durable concrete. It's also more environmentally friendly as it reduces the need for riverbed dredging. Furthermore, M-Sand is free from impurities like clay and silt, ensuring better quality construction.",
      };
    } else if (lowerQuery.includes('structural engineers')) {
      const mockData = [
        { name: 'Structura Designs', location: 'Mavoor Road, Kozhikode', rating: 4.9 },
        { name: 'Calicut Engineering', location: 'Eranhipalam, Kozhikode', rating: 4.7 },
        { name: 'Malabar Consultants', location: 'Nadakkavu, Kozhikode', rating: 4.6 },
      ];
      botResponse = { from: 'bot', results: mockData };
    } else if (lowerQuery.includes('permits')) {
      botResponse = {
        from: 'bot',
        text: "For a typical residential building in Kerala, you'll generally need: <br>1. <strong>Building Permit</strong> from the local self-governing body (Panchayat/Municipality/Corporation). <br>2. <strong>Development Permit</strong> if the land needs development. <br>3. <strong>NOC (No Objection Certificate)</strong> from the Fire and Rescue Services for buildings above a certain height. <br>4. <strong>Pollution Control Board Clearance</strong> may be needed depending on the scale. It's always best to consult with a licensed architect or the local authority for specific requirements.",
      };
    } else {
      botResponse = {
        from: 'bot',
        text: "I'm sorry, I'm still in development and my knowledge is limited. I can currently provide information on RMC suppliers in Kochi, structural engineers in Kozhikode, the benefits of M-Sand, and residential building permits in Kerala. Please try one of those topics!",
      };
    }

    setIsTyping(false);
    setMessages((prev) => [...prev, botResponse]);
  };

  return (
    <div id="app" className="flex flex-col h-screen bg-slate-100">
      <header className="bg-white shadow-md z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">BUILDNET AI</h1>
              <p className="text-sm text-slate-500 italic">Connect. Build. Succeed.</p>
            </div>
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">

        <div className="h-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:max-w-sm flex-shrink-0 p-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl shadow-sm p-5 h-full">
              <h2 className="text-lg font-semibold text-slate-700 mb-4">Try these examples</h2>
              <div className="space-y-5">
                {samplePrompts.map((prompt, index) => (
                  <div
                    key={index}
                    className="prompt-card bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-100"
                    onClick={() => {
                      setInputValue(prompt.query);
                      handleUserQuery();
                    }}
                  >
                    <div className="bg-white rounded-md p-2 text-blue-600">{prompt.icon}</div>
                    <div>
                      <h3 className="font-semibold text-slate-800">{prompt.title}</h3>
                      <p className="text-sm text-slate-500">{prompt.query}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm overflow-hidden m-4 sm:m-6 lg:m-8">
            <div ref={chatContainerRef} className="chat-container flex-1 p-6 overflow-y-auto space-y-6">
              {messages.map((msg, index) => (
                <div key={index} className={`${msg.from === 'bot' ? 'bot-message flex gap-3' : 'user-message flex justify-end'}`}>
                  {msg.from === 'bot' && (
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex-shrink-0 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                  {msg.text && <div className={`${msg.from === 'bot' ? 'bg-slate-200 rounded-lg rounded-tl-none' : 'bg-blue-600 text-white rounded-lg rounded-br-none'} p-4 max-w-lg`} dangerouslySetInnerHTML={{ __html: msg.text }}></div>}
                  {msg.results && (
                    <div className="flex flex-col gap-3">
                      <p className="bg-slate-200 rounded-lg rounded-tl-none p-4 max-w-lg text-slate-800">Certainly! Here are the top results I found based on your request:</p>
                      <div className="flex gap-4 overflow-x-auto pb-4">
                        {msg.results.map((item, i) => (
                          <div key={i} className="bg-white border border-slate-200 rounded-lg p-4 w-64 flex-shrink-0">
                            <h4 className="font-bold text-slate-800">{item.name}</h4>
                            <p className="text-sm text-slate-600 mb-2">{item.location}</p>
                            <div className="flex items-center gap-1 text-amber-500 mb-3">
                              {'★'.repeat(Math.round(item.rating))}
                              {'☆'.repeat(5 - Math.round(item.rating))}
                              <span className="text-xs text-slate-500 ml-1">({item.rating.toFixed(1)})</span>
                            </div>
                            <button className="w-full bg-blue-100 text-blue-700 font-semibold py-2 px-4 rounded-md text-sm hover:bg-blue-200 transition">Contact</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="bot-message flex gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex-shrink-0 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="bg-slate-200 rounded-lg rounded-tl-none p-4 max-w-lg flex items-center space-x-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 p-4 bg-white">
                <div className="flex items-center space-x-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleUserQuery()}
                  className="flex-1 w-full bg-slate-100 border border-slate-300 rounded-full py-3 px-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ask me anything about construction in Kerala..."
                />
                <button onClick={handleUserQuery} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 flex-shrink-0 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </button>
                </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}