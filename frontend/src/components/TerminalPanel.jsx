import { useState, useEffect, useRef } from 'react';
import '/src/assets/css/TerminalPanel.css';

const terminalLines = [
    { time: '00:01', text: 'Starting target discovery...', color: '#00D4FF' },
    { time: '00:03', text: 'Found host 192.168.1.20', color: '#34D399' },
    { time: '00:05', text: 'Scanning ports 1–1024...', color: '#00D4FF' },
    { time: '00:08', text: '22/tcp open — ssh (OpenSSH 8.2p1)', color: '#34D399' },
    { time: '00:09', text: '80/tcp open — http (nginx 1.22)', color: '#34D399' },
    { time: '00:11', text: '443/tcp open — https (nginx 1.22)', color: '#FBBF24' },
    { time: '00:13', text: '3306/tcp closed — mysql', color: '#475569' },
    { time: '00:14', text: 'Waiting for vulnerability signatures...', color: '#475569' },
];

function TerminalPanel() {
    const [count, setCount] = useState(0);
    const [done, setDone] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        if (count >= terminalLines.length) {
            setDone(true);
            return;
        }
        const t = setTimeout(() => setCount(c => c + 1), 600);
        return () => clearTimeout(t);
    }, [count]);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [count]);

    return (
        <div ref={containerRef} className="tp-container">
            {terminalLines.slice(0, count).map((line, i) => (
                <div key={i} className="tp-line">
                    <span className="tp-time">[{line.time}]</span>
                    <span style={{ color: line.color }}>{line.text}</span>
                </div>
            ))}
            {!done && (
                <span className="tp-cursor">▋</span>
            )}
            {done && (
                <div className="tp-done">— scan complete —</div>
            )}
        </div>
    );
}

export default TerminalPanel;
