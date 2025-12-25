import React, { useEffect, useRef } from 'react';

const CodeRainBackground = () => {
    const canvasRef = useRef(null);
    // Default to the cyan/teal color
    const [themeColor, setThemeColor] = React.useState('#00ffd5'); // Define state for color

    // Function to generate a random vibrant color
    const changeColor = () => {
        const colors = [
            '#00ffd5', // Cyan (Default)
            '#ff0055', // Pink/Red
            '#ccff00', // Lime
            '#bf00ff', // Purple
            '#00ccff', // Sky Blue
            '#ffaa00'  // Orange
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        setThemeColor(randomColor);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        let width = window.innerWidth;
        let height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;

        const chars = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const charArray = chars.split('');

        const fontSize = 16;
        const columns = width / fontSize;

        const drops = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = 1;
        }

        const draw = () => {
            // Use a very slight opacity fade for trails
            ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
            ctx.fillRect(0, 0, width, height);

            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];

                // Use the current themeColor from state (captured in closure usage via ref or just direct reliance if dependency array handled right, 
                // but for simplicity in this loop we might need a ref if we don't want to re-bind the interval constantly.
                // ACTUALLY: re-binding interval on color change is safer for React simplicity.)

                ctx.fillStyle = Math.random() > 0.95 ? '#fff' : themeColor;

                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        const interval = setInterval(draw, 33);

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            const newColumns = width / fontSize;
            for (let i = Math.ceil(columns); i < newColumns; i++) {
                drops[i] = Math.random() * (height / fontSize);
            }
        };

        window.addEventListener('resize', handleResize);

        return () => {
            clearInterval(interval);
            window.removeEventListener('resize', handleResize);
        };
    }, [themeColor]); // Re-run effect when color changes

    return (
        <canvas
            onClick={changeColor}
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                backgroundColor: '#0a0a0f',
                cursor: 'pointer' // Indicate interactivity
            }}
        />
    );
};

export default CodeRainBackground;
