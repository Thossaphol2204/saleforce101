import { useEffect, useRef, useState } from 'react';
import './FloatingMascot.css';

const EYE_ANCHORS = [
    { x: 0.40, y: 0.400 },
    { x: 0.59, y: 0.400 },
];

const MAX_PUPIL_MOVE = 3;

const BUBBLE_MESSAGES = [
    'Hire me pls ~~~',
    'Ready to work with you',
    'I love building cool projects',
    'Open to new opportunities',
    'Let me create something awesome',
    'รับผมเข้าทีมหน่อยครับ',
];

function FloatingMascot() {
    const containerRef = useRef(null);
    const mascotRef = useRef(null);
    const hideBubbleTimerRef = useRef(null);
    const dragStateRef = useRef({ isDragging: false, offsetX: 0, offsetY: 0 });
    const [pupilOffsets, setPupilOffsets] = useState([{ x: 0, y: 0 }, { x: 0, y: 0 }]);
    const [showBubble, setShowBubble] = useState(false);
    const [bubbleText, setBubbleText] = useState(BUBBLE_MESSAGES[0]);
    const [isMascotVisible, setIsMascotVisible] = useState(true);
    const [position, setPosition] = useState({ x: 16, y: 16 });

    const clampPosition = (nextX, nextY) => {
        const container = containerRef.current;
        if (!container) return { x: nextX, y: nextY };

        const rect = container.getBoundingClientRect();
        const minX = 8;
        const minY = 8;
        const maxX = Math.max(minX, window.innerWidth - rect.width - 8);
        const maxY = Math.max(minY, window.innerHeight - rect.height - 8);
        return {
            x: Math.min(Math.max(nextX, minX), maxX),
            y: Math.min(Math.max(nextY, minY), maxY),
        };
    };

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return undefined;

        // ฟังก์ชันอัปเดตตำแหน่งเมื่อขนาดเปลี่ยน (เช่น รูปโหลดเสร็จ)
        const updatePosition = () => {
            setPosition((prev) => clampPosition(prev.x, prev.y));
        };

        // เริ่มต้นด้วยตำแหน่งที่เหมาะสม
        const rect = container.getBoundingClientRect();
        const initialX = 16;
        // ถ้ายังไม่มีความสูง (รูปยังไม่โหลด) ให้วางไว้สูงกว่าขอบล่างนิดหน่อย
        const safeHeight = rect.height || 180; 
        const initialY = Math.max(8, window.innerHeight - safeHeight - 80);
        setPosition(clampPosition(initialX, initialY));

        const resizeObserver = new ResizeObserver(updatePosition);
        resizeObserver.observe(container);

        window.addEventListener('resize', updatePosition);
        
        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('resize', updatePosition);
        };
    }, []);

    useEffect(() => {
        const handleMouseMove = (event) => {
            if (!isMascotVisible) return;
            const mascot = mascotRef.current;
            if (!mascot) return;

            const rect = mascot.getBoundingClientRect();
            const nextOffsets = EYE_ANCHORS.map((anchor) => {
                const eyeX = rect.left + rect.width * anchor.x;
                const eyeY = rect.top + rect.height * anchor.y;
                const dx = event.clientX - eyeX;
                const dy = event.clientY - eyeY;
                const distance = Math.hypot(dx, dy) || 1;
                const clampedDistance = Math.min(distance, MAX_PUPIL_MOVE);
                const ratio = clampedDistance / distance;

                return {
                    x: dx * ratio,
                    y: dy * ratio,
                };
            });

            setPupilOffsets(nextOffsets);
        };

        const handleMouseLeave = () => {
            setPupilOffsets([{ x: 0, y: 0 }, { x: 0, y: 0 }]);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('blur', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('blur', handleMouseLeave);
        };
    }, [isMascotVisible]);

    useEffect(() => {
        const showBubbleTemporarily = () => {
            if (!isMascotVisible) return;
            setBubbleText((prev) => {
                if (BUBBLE_MESSAGES.length <= 1) return BUBBLE_MESSAGES[0];
                let next = prev;
                while (next === prev) {
                    next = BUBBLE_MESSAGES[Math.floor(Math.random() * BUBBLE_MESSAGES.length)];
                }
                return next;
            });
            setShowBubble(true);
            if (hideBubbleTimerRef.current) {
                clearTimeout(hideBubbleTimerRef.current);
            }
            hideBubbleTimerRef.current = setTimeout(() => {
                setShowBubble(false);
            }, 2400);
        };

        const initialTimer = setTimeout(showBubbleTemporarily, 1200);
        const repeatTimer = setInterval(showBubbleTemporarily, 9000);

        return () => {
            clearTimeout(initialTimer);
            clearInterval(repeatTimer);
            if (hideBubbleTimerRef.current) {
                clearTimeout(hideBubbleTimerRef.current);
            }
        };
    }, [isMascotVisible]);

    const toggleMascotVisibility = () => {
        setIsMascotVisible((prev) => !prev);
        setShowBubble(false);
    };

    const startDrag = (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        dragStateRef.current = {
            isDragging: true,
            offsetX: event.clientX - rect.left,
            offsetY: event.clientY - rect.top,
        };
        setShowBubble(false);
    };

    useEffect(() => {
        const handlePointerMove = (event) => {
            if (!dragStateRef.current.isDragging) return;
            const nextX = event.clientX - dragStateRef.current.offsetX;
            const nextY = event.clientY - dragStateRef.current.offsetY;
            setPosition(clampPosition(nextX, nextY));
        };

        const endDrag = () => {
            dragStateRef.current.isDragging = false;
        };

        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', endDrag);

        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', endDrag);
        };
    }, []);

    return (
        <div
            className="floating-mascot"
            ref={containerRef}
            style={{ left: `${position.x}px`, top: `${position.y}px` }}
        >
            {isMascotVisible && (
                <>
                    <div className={`floating-mascot-bubble ${showBubble ? 'show' : ''}`}>
                        {bubbleText}
                    </div>
                    <div
                        className="floating-mascot-inner"
                        ref={mascotRef}
                        onPointerDown={startDrag}
                    >
                        <img src="/mascot.png" alt="" className="floating-mascot-image" />
                        {EYE_ANCHORS.map((anchor, index) => (
                            <span
                                key={index}
                                className="floating-mascot-eye"
                                style={{
                                    left: `${anchor.x * 100}%`,
                                    top: `${anchor.y * 100}%`,
                                    transform: 'translate(-50%, -50%)',
                                }}
                            >
                                <span
                                    className="floating-mascot-pupil"
                                    style={{
                                        transform: `translate(${pupilOffsets[index].x}px, ${pupilOffsets[index].y}px)`,
                                    }}
                                />
                            </span>
                        ))}
                    </div>
                </>
            )}
            <button type="button" className="floating-mascot-toggle" onClick={toggleMascotVisibility}>
                {isMascotVisible ? 'Hide Mascot' : 'Show Mascot'}
            </button>
        </div>
    );
}

export default FloatingMascot;
