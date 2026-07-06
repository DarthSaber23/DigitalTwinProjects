import React, { useEffect, useRef } from 'react';

export function Dashboard({ floorPlanJSON }) {
    const canvasRef = useRef(null);
    
    useEffect(() => {
        const ctx = canvasRef.current.getContext('2d');
        
        if (floorPlanJSON && floorPlanJSON.objects) {
            const walls = floorPlanJSON.objects.filter(o => o.type === 'wall');
            
            // Draw walls on context
            walls.forEach(wall => {
                ctx.beginPath();
                ctx.moveTo(wall.x1, wall.y1);
                ctx.lineTo(wall.x2, wall.y2);
                ctx.lineWidth = wall.strokeWidth;
                ctx.stroke();
            });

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
        }
    }, [floorPlanJSON]);
    
    return <canvas ref={canvasRef} width={800} height={600} />;
}
