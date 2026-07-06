import React, { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';

export function DrawingStudio() {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [fabricCanvas, setFabricCanvas] = useState(null);
    const [containerDimensions, setContainerDimensions] = useState({ width: 800, height: 600 });

    // Handle container resize
    useEffect(() => {
        if (!containerRef.current) return;
        const resizeObserver = new ResizeObserver(entries => {
            for (let entry of entries) {
                const newWidth = entry.contentRect.width;
                const newHeight = entry.contentRect.height;
                setContainerDimensions({ width: newWidth, height: newHeight });
                
                if (fabricCanvas) {
                    fabricCanvas.setWidth(newWidth);
                    fabricCanvas.setHeight(newHeight);
                }
            }
        });
        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, [fabricCanvas]);

    useEffect(() => {
        // Initialize Fabric canvas with transparent background so the glass panel shows through
        const canvas = new fabric.Canvas(canvasRef.current, { 
            width: containerDimensions.width, 
            height: containerDimensions.height,
            backgroundColor: 'transparent'
        });
        
        // Setup drawing styles for Fabric
        fabric.Object.prototype.transparentCorners = false;
        fabric.Object.prototype.cornerColor = '#06B6D4';
        fabric.Object.prototype.cornerStyle = 'circle';
        fabric.Object.prototype.borderColor = '#A855F7';

        setFabricCanvas(canvas);
        return () => canvas.dispose();
    }, []);

    const addWall = () => {
        if (!fabricCanvas) return;
        const line = new fabric.Line([50, 50, 200, 50], {
            stroke: '#F8FAFC', 
            strokeWidth: 4, 
            type: 'wall',
            hasControls: true,
            hasBorders: true,
            shadow: new fabric.Shadow({
                color: 'rgba(248, 250, 252, 0.4)',
                blur: 5
            })
        });
        fabricCanvas.add(line);
        fabricCanvas.setActiveObject(line);
    };

    const addSensor = () => {
        if (!fabricCanvas) return;
        const circle = new fabric.Circle({
            radius: 12,
            fill: '#06B6D4',
            left: 100,
            top: 100,
            type: 'sensor',
            id: `sensor-${Date.now()}`, // generate unique ID
            shadow: new fabric.Shadow({
                color: 'rgba(6, 182, 212, 0.8)',
                blur: 10
            })
        });
        fabricCanvas.add(circle);
        fabricCanvas.setActiveObject(circle);
    };

    const exportPlan = () => {
        if (!fabricCanvas) return;
        // Include ID for sensors
        const json = fabricCanvas.toJSON(['type', 'id']);
        console.log("Exported JSON:", JSON.stringify(json));
        // You could trigger a toast notification here
        alert("Plan Exported to Console!");
        return json;
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ 
                padding: '20px', 
                borderBottom: '1px solid var(--panel-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <h2 style={{ margin: 0, color: 'var(--text-primary)' }}>
                    STUDIO <span style={{ color: 'var(--accent-cyan)' }}>//</span> BUILD
                </h2>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <button className="btn-glow" onClick={addWall}>+ Wall</button>
                    <button className="btn-glow" onClick={addSensor}>+ Sensor</button>
                    <button className="btn-glow" onClick={exportPlan} style={{ borderColor: 'var(--accent-purple)', color: 'var(--accent-purple)' }}>
                        Deploy JSON
                    </button>
                </div>
            </div>
            
            <div ref={containerRef} style={{ flex: 1, position: 'relative' }}>
                <canvas ref={canvasRef} />
            </div>
        </div>
    );
}
