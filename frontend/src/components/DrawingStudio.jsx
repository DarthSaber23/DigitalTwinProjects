import React, { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';

export function DrawingStudio() {
    const canvasRef = useRef(null);
    const [fabricCanvas, setFabricCanvas] = useState(null);

    useEffect(() => {
        const canvas = new fabric.Canvas(canvasRef.current, { width: 800, height: 600 });
        setFabricCanvas(canvas);
        return () => canvas.dispose();
    }, []);

    const addWall = () => {
        if (!fabricCanvas) return;
        const line = new fabric.Line([50, 50, 200, 50], {
            stroke: 'black', strokeWidth: 5, type: 'wall'
        });
        fabricCanvas.add(line);
    };

    const exportPlan = () => {
        if (!fabricCanvas) return;
        const json = fabricCanvas.toJSON(['type', 'sensorId']);
        console.log(JSON.stringify(json));
        return json;
    };

    return (
        <div>
            <div style={{ marginBottom: '10px' }}>
                <button onClick={addWall}>Add Wall</button>
                <button onClick={exportPlan}>Export Plan</button>
            </div>
            <canvas ref={canvasRef} style={{ border: '1px solid #ccc' }} />
        </div>
    );
}
