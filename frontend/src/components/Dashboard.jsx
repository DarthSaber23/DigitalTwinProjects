import React, { useEffect, useRef, useState } from 'react';

export function Dashboard({ floorPlanJSON }) {
    const canvasRef = useRef(null);
    const [selectedSensor, setSelectedSensor] = useState(null);
    const [sensorMappings, setSensorMappings] = useState({});
    const [tagInput, setTagInput] = useState('');
    const [containerDimensions, setContainerDimensions] = useState({ width: 800, height: 600 });
    const containerRef = useRef(null);

    // Dynamic resize
    useEffect(() => {
        if (!containerRef.current) return;
        const resizeObserver = new ResizeObserver(entries => {
            for (let entry of entries) {
                setContainerDimensions({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height
                });
            }
        });
        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, []);
    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        
        // Clear the canvas before redrawing
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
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
            // Gradient heatmap simulation for industrial aesthetic
            const gradient = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, Math.max(canvas.width, canvas.height)/2);
            gradient.addColorStop(0, 'rgba(6, 182, 212, 0.4)'); // Cyan hot zone
            gradient.addColorStop(1, 'rgba(168, 85, 247, 0.1)'); // Purple fade
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height); 
            ctx.restore(); 

            // 3. Draw walls on context (Neon/Technical style)
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(6, 182, 212, 0.5)';
            walls.forEach(wall => {
                ctx.beginPath();
                ctx.moveTo(wall.x1, wall.y1);
                ctx.lineTo(wall.x2, wall.y2);
                ctx.lineWidth = wall.strokeWidth || 3;
                ctx.strokeStyle = '#94A3B8'; // Muted slate walls
                ctx.lineCap = 'round';
                ctx.stroke();
            });
            ctx.shadowBlur = 0; // Reset

            // 4. Render sensors (Glowing beacons)
            const sensors = floorPlanJSON.objects.filter(o => o.type === 'sensor');
            sensors.forEach(sensor => {
                ctx.beginPath();
                ctx.arc(sensor.x, sensor.y, sensor.radius || 10, 0, 2 * Math.PI);
                
                // Active glow effect
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#06B6D4';
                ctx.fillStyle = '#0F172A';
                ctx.fill();
                
                ctx.lineWidth = 2;
                ctx.strokeStyle = '#06B6D4';
                ctx.stroke();
                
                // Inner dot
                ctx.beginPath();
                ctx.arc(sensor.x, sensor.y, 3, 0, 2 * Math.PI);
                ctx.fillStyle = '#06B6D4';
                ctx.fill();
                
                ctx.shadowBlur = 0; // Reset
            });
        }
    }, [floorPlanJSON, containerDimensions]);
    
    const handleCanvasClick = (e) => {
        if (!floorPlanJSON || !floorPlanJSON.objects) return;
        
        const rect = canvasRef.current.getBoundingClientRect();
        
        // Calculate scaling factor between actual canvas pixels and CSS display size
        const scaleX = canvasRef.current.width / rect.width;
        const scaleY = canvasRef.current.height / rect.height;
        
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        const sensors = floorPlanJSON.objects.filter(o => o.type === 'sensor');
        const clickedSensor = sensors.find(sensor => {
            const radius = sensor.radius || 10;
            // Add a small buffer for easier clicking
            const clickTolerance = radius + 10;
            const dx = sensor.x - x;
            const dy = sensor.y - y;
            return dx * dx + dy * dy <= clickTolerance * clickTolerance;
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
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
            <h2 style={{ padding: '20px', margin: 0, color: 'var(--text-primary)', borderBottom: '1px solid var(--panel-border)' }}>
                DASHBOARD <span style={{ color: 'var(--accent-purple)' }}>//</span> LIVE VIEW
            </h2>
            
            <div ref={containerRef} style={{ flex: 1, position: 'relative', overflow: 'hidden', padding: '20px' }}>
                <div className="glow-container" style={{ 
                    width: '100%', 
                    height: '100%', 
                    position: 'relative',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    background: 'rgba(0,0,0,0.3)'
                }}>
                    <canvas 
                        ref={canvasRef} 
                        width={containerDimensions.width - 40} // subtract padding
                        height={containerDimensions.height - 40}
                        onClick={handleCanvasClick}
                        style={{ cursor: 'crosshair', display: 'block' }}
                    />
                </div>

                {/* Floating Sensor Control Panel */}
                {selectedSensor && (
                    <div className="glass-panel" style={{ 
                        position: 'absolute', 
                        top: '40px', 
                        right: '40px', 
                        width: '320px',
                        padding: '20px',
                        animation: 'fadeIn 0.3s ease-out'
                    }}>
                        <h3 style={{ color: 'var(--accent-cyan)', fontSize: '1rem', marginTop: 0 }}>
                            SENSOR DETAILS
                        </h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>
                            ID: <span style={{ color: 'var(--text-primary)' }}>{selectedSensor}</span>
                        </p>
                        
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '5px' }}>OPC-UA Tag Mapping</label>
                            <input 
                                type="text" 
                                className="input-tech"
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                placeholder="e.g., ns=2;s=Temperature"
                            />
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                            <button className="btn-glow" onClick={() => setSelectedSensor(null)} style={{ borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}>Dismiss</button>
                            <button className="btn-glow" onClick={handleSaveMapping}>Lock In</button>
                        </div>
                    </div>
                )}
            </div>
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}
