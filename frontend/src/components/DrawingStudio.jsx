import React, { useEffect, useRef } from 'react';
import { fabric } from 'fabric';

export function DrawingStudio() {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = new fabric.Canvas(canvasRef.current, { width: 800, height: 600 });
        return () => canvas.dispose();
    }, []);
    return <div><canvas ref={canvasRef} /></div>;
}
