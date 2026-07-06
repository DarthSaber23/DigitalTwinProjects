import React, { useEffect, useRef, useState } from 'react';

export function Dashboard({ floorPlanJSON }) {
    const canvasRef = useRef(null);
    const [selectedSensor, setSelectedSensor] = useState(null);
    const [sensorMappings, setSensorMappings] = useState({});
    const [tagInput, setTagInput] = useState('');
    
    useEffect(() => {
        const ctx = canvasRef.current.getContext('2d');
        
        // Clear the canvas before redrawing
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        
        if (floorPlanJSON && floorPlanJSON.objects) {
            const walls = floorPlanJSON.objects.filter(o => o.type === 'wall');

            // 1. Draw clipping path based on room polygon coordinates
            ctx.save();
            ctx.beginPath();
            if (walls.length > 0) {
                ctx.moveTo(walls[0].x1, walls[0].y1);
                walls.forEach(wall => {
                    ctx.lineTo(wall.x2, wall.y2);
                });
            }
            ctx.closePath();
            ctx.clip(); 

            // 2. Render Heatmap inside the clipped region
            ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
            ctx.fillRect(0, 0, 800, 600); // This should only fill the clipped region
            ctx.restore(); // Prevents heatmap from bleeding outside the polygon

            // 3. Draw walls on context
            walls.forEach(wall => {
                ctx.beginPath();
                ctx.moveTo(wall.x1, wall.y1);
                ctx.lineTo(wall.x2, wall.y2);
                ctx.lineWidth = wall.strokeWidth || 5;
                ctx.stroke();
            });

            // 4. Render sensors
            const sensors = floorPlanJSON.objects.filter(o => o.type === 'sensor');
            sensors.forEach(sensor => {
                ctx.beginPath();
                ctx.arc(sensor.x, sensor.y, sensor.radius || 10, 0, 2 * Math.PI);
                ctx.fillStyle = 'blue';
                ctx.fill();
                ctx.stroke();
            });
        }
    }, [floorPlanJSON]);
    
    const handleCanvasClick = (e) => {
        if (!floorPlanJSON || !floorPlanJSON.objects) return;
        
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const sensors = floorPlanJSON.objects.filter(o => o.type === 'sensor');
        const clickedSensor = sensors.find(sensor => {
            const radius = sensor.radius || 10;
            const dx = sensor.x - x;
            const dy = sensor.y - y;
            return dx * dx + dy * dy <= radius * radius;
        });

        if (clickedSensor) {
            setSelectedSensor(clickedSensor.id);
            setTagInput(sensorMappings[clickedSensor.id] || '');
        } else {
            setSelectedSensor(null);
        }
    };

    const handleSaveMapping = () => {
        if (selectedSensor) {
            setSensorMappings(prev => ({
                ...prev,
                [selectedSensor]: tagInput
            }));
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <canvas 
                ref={canvasRef} 
                width={800} 
                height={600} 
                onClick={handleCanvasClick}
                style={{ border: '1px solid #ccc' }}
            />
            {selectedSensor && (
                <div style={{ padding: '10px', border: '1px solid gray', borderRadius: '4px', width: '300px' }}>
                    <p>Mapping for Sensor [{selectedSensor}]:</p>
                    <input 
                        type="text" 
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        placeholder="OPC-UA Tag"
                    />
                    <button onClick={handleSaveMapping} style={{ marginLeft: '10px' }}>Save</button>
                </div>
            )}
        </div>
    );
}
