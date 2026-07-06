import React, { useEffect, useRef } from 'react';

export function Dashboard({ floorPlanJSON }) {
    const canvasRef = useRef(null);
    
    useEffect(() => {
        const ctx = canvasRef.current.getContext('2d');
        
        // Parse floorPlanJSON and draw walls on context
        if (floorPlanJSON && floorPlanJSON.objects) {
            floorPlanJSON.objects.filter(o => o.type === 'wall').forEach(wall => {
                ctx.beginPath();
                ctx.moveTo(wall.x1, wall.y1);
                ctx.lineTo(wall.x2, wall.y2);
                ctx.lineWidth = wall.strokeWidth;
                ctx.stroke();
            });
        }
    }, [floorPlanJSON]);
    
    return <canvas ref={canvasRef} width={800} height={600} />;
}
