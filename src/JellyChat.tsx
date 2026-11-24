import {useEffect, useRef, useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {chatIsConfigured, openLiveChat} from './liveChat';
import './jelly-chat.css';

export function JellyChat() {
  const reduce = useReducedMotion();
  const available = chatIsConfigured();
  const [status, setStatus] = useState<'idle' | 'opening' | 'error'>('idle');
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const open = async () => {
    if (!available || status === 'opening') return;
    setStatus('opening');
    try { await openLiveChat(); if (alive.current) setStatus('idle'); }
    catch { if (alive.current) setStatus('error'); }
  };

  return <div className="chat-invitation" id="chat">
    <motion.button className="jelly-chat__button" type="button" onClick={open}
      aria-label="Text Silas" aria-busy={status === 'opening'} disabled={!available || status === 'opening'}
      title={available ? 'Start a conversation with Silas' : 'Chat will be available soon'}
      whileHover={reduce ? undefined : {scaleX: 1.08, scaleY: 0.94, rotate: -5}}
      whileTap={reduce ? undefined : {scaleX: 0.94, scaleY: 1.05, rotate: 3}}
      transition={{type: 'spring', stiffness: 400, damping: 18, mass: 0.7}}>
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M26 14.5c0 6-4.4 10-10.5 10-1.7 0-3.2-.3-4.6-.9L5 27l1.5-6.5A9.4 9.4 0 0 1 5 15c0-6 4.5-10 10.5-10S26 8.5 26 14.5Z" />
        <path d="M10 14h11M10 18h7" strokeLinecap="round" />
      </svg>
    </motion.button>
    <span className="jelly-chat__label">{status === 'opening' ? 'Opening chat…' : 'Text me'}</span>
    <span className="jelly-chat__note" role="status">{status === 'error' ? 'Couldn’t open chat. Try again.' : available ? 'No sign-up needed.' : 'Chat coming soon.'}</span>
  </div>;
}
