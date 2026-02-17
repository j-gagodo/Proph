/* 
  Procedural Texture Generator for A-Frame 
  Generates textures on the fly to match user requirements without external image dependencies.
*/

AFRAME.registerComponent('texture-generator', {
    schema: {
        type: { type: 'string', default: 'grass' },
        animate: { type: 'boolean', default: false },
        speed: { type: 'number', default: 0.001 }
    },

    init: function () {
        this.applyTexture = this.applyTexture.bind(this);
        const type = this.data.type;
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        if (type === 'grass') {
            this.drawGrass(ctx, 512, 512);
        } else if (type === 'marble') {
            this.drawMarble(ctx, 512, 512);
        } else if (type === 'abstract') {
            this.drawAbstract(ctx, 512, 512);
        } else if (type === 'rug') {
            this.drawRug(ctx, 512, 512);
        } else if (type === 'leaves') {
            this.drawLeaves(ctx, 512, 512);
        } else if (type === 'tiles') {
            this.drawTiles(ctx, 512, 512);
        } else if (type === 'water') {
            this.drawWater(ctx, 512, 512);
        } else if (type === 'bricks') {
            this.drawBricks(ctx, 512, 512);
        } else if (type === 'stone') {
            this.drawStone(ctx, 512, 512);
        } else if (type === 'walnut') {
            this.drawWalnut(ctx, 512, 512);
        } else if (type === 'butcher_block') {
            this.drawButcherBlock(ctx, 512, 512);
        } else if (type === 'jute_rug') {
            this.drawJute(ctx, 512, 512);
        } else if (type === 'terracotta') {
            this.drawTerracotta(ctx, 512, 512);
        } else if (type === 'shiplap') {
            this.drawShiplap(ctx, 512, 512);
        } else if (type === 'herringbone_oak') {
            this.drawHerringbone(ctx, 512, 512);
        } else if (type === 'dark_oak_paneling') {
            this.drawDarkOakPaneling(ctx, 512, 512);
        } else if (type === 'luxury_stone_inset') {
            this.drawLuxuryStone(ctx, 512, 512);
        } else if (type === 'grasscloth') {
            this.drawGrasscloth(ctx, 512, 512);
        } else if (type === 'veined_marble') {
            this.drawVeinedMarble(ctx, 512, 512);
        } else if (type === 'porcelain_sparkle') {
            this.drawPorcelain(ctx, 512, 512);
        } else if (type === 'silk_geometric') {
            this.drawSilkGeometric(ctx, 512, 512);
        } else if (type === 'charcoal_slat') {
            this.drawCharcoalSlat(ctx, 512, 512);
        } else if (type === 'light_oak') {
            this.drawLightOak(ctx, 512, 512);
        } else if (type === 'stainless_steel') {
            this.drawStainlessSteel(ctx, 512, 512);
        }

        this.texture = new THREE.CanvasTexture(canvas);
        this.texture.wrapS = THREE.RepeatWrapping;
        this.texture.wrapT = THREE.RepeatWrapping;

        if (type === 'tiles') {
            this.texture.repeat.set(4, 4);
        }

        // Try to apply immediately, otherwise wait for object3dset or loaded
        if (this.el.getObject3D('mesh')) {
            this.applyTexture();
        } else {
            this.el.addEventListener('object3dset', (evt) => {
                if (evt.detail.type === 'mesh') this.applyTexture();
            });
            this.el.addEventListener('loaded', this.applyTexture);
        }
    },

    applyTexture: function () {
        const mesh = this.el.getObject3D('mesh');
        if (!mesh) return;

        if (!mesh.material) {
            mesh.material = new THREE.MeshStandardMaterial();
        }
        mesh.material.map = this.texture;
        mesh.material.needsUpdate = true;
    },

    tick: function (time, timeDelta) {
        if (this.data.animate && this.texture) {
            this.texture.offset.x += this.data.speed * (timeDelta / 16);
            this.texture.offset.y += this.data.speed * 0.7 * (timeDelta / 16);
        }
    },

    // 1. 3D-Style Grass: Lush, multi-tonal blades with depth
    drawGrass: function (ctx, w, h) {
        // Base Earthy Green
        ctx.fillStyle = '#1a3a14';
        ctx.fillRect(0, 0, w, h);

        // Add organic patchiness
        for (let i = 0; i < 60; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            const r = Math.random() * 100 + 50;
            const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
            grad.addColorStop(0, 'rgba(45, 110, 50, 0.4)');
            grad.addColorStop(1, 'rgba(26, 58, 20, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Optimized drawing: group by color clusters
        const colors = ['#2e7d32', '#4caf50', '#8bc34a', '#dce775'];
        const bladeCount = 12000;

        colors.forEach(color => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            for (let i = 0; i < bladeCount / colors.length; i++) {
                const x = Math.random() * w;
                const y = Math.random() * h;
                const len = Math.random() * 10 + 5;
                const ang = (Math.random() - 0.5) * 0.3;
                ctx.moveTo(x, y);
                ctx.lineTo(x + Math.sin(ang) * len, y - len);
            }
            ctx.stroke();
        });

        // Add occasional "Wildflowers"
        for (let i = 0; i < 30; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            ctx.fillStyle = Math.random() > 0.5 ? '#fff' : '#ffeb3b';
            ctx.beginPath();
            ctx.arc(x, y, 1.2, 0, Math.PI * 2);
            ctx.fill();
        }
    },

    // 2. Marble: White with grey perlin-ish noise
    drawMarble: function (ctx, w, h) {
        ctx.fillStyle = '#f9f9f9'; // White base
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#d0d0d0';
        ctx.lineWidth = 2;

        // Simple random curves to simulate veins
        for (let i = 0; i < 15; i++) {
            ctx.beginPath();
            ctx.moveTo(Math.random() * w, Math.random() * h);
            ctx.bezierCurveTo(
                Math.random() * w, Math.random() * h,
                Math.random() * w, Math.random() * h,
                Math.random() * w, Math.random() * h
            );
            ctx.stroke();
        }
    },

    // 3. Abstract: White & Gold Geometric
    drawAbstract: function (ctx, w, h) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);

        // Gold Accents
        const gradient = ctx.createLinearGradient(0, 0, w, h);
        gradient.addColorStop(0, '#ffd700');
        gradient.addColorStop(0.5, '#daa520');
        gradient.addColorStop(1, '#ffd700');
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 5;

        for (let i = 0; i < 20; i++) {
            ctx.beginPath();
            ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 100 + 20, 0, Math.PI * 2);
            ctx.stroke();
        }
    },

    // 4. Rug: Purple Shag noise
    drawRug: function (ctx, w, h) {
        ctx.fillStyle = '#4a148c'; // Deep Purple
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 10000; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? '#7c43bd' : '#6a1b9a';
            const x = Math.random() * w;
            const y = Math.random() * h;
            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    },

    // 5. Leaves: Dark Green with overlapping circles
    drawLeaves: function (ctx, w, h) {
        ctx.fillStyle = '#053305'; // Dark Green
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 500; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? '#2e7d32' : '#1b5e20';
            ctx.beginPath();
            ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 20 + 5, 0, Math.PI * 2);
            ctx.fill();
        }
    },

    // 6. Tiles: Terracotta Roof
    drawTiles: function (ctx, w, h) {
        // Base color
        ctx.fillStyle = '#a0522d'; // Sienna
        ctx.fillRect(0, 0, w, h);

        ctx.lineWidth = 4;
        ctx.strokeStyle = '#8b4513'; // SaddleBrown

        const rows = 8;
        const cols = 8;
        const tileW = w / cols;
        const tileH = h / rows;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = c * tileW;
                const y = r * tileH;

                // Draw individual tile curve
                ctx.beginPath();
                ctx.arc(x + tileW / 2, y + tileH, tileW / 2, Math.PI, 0);
                ctx.stroke();

                // Add some noise/texture to each tile
                ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
                ctx.fillRect(x + 5, y + 5, tileW - 10, tileH - 10);
            }
        }
    },

    // 7. Water: Serene Blue with ripples and light reflections
    drawWater: function (ctx, w, h) {
        // 1. Base Gradient for Depth
        const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
        baseGrad.addColorStop(0, '#00b4d8'); // Top: Lighter Cyan
        baseGrad.addColorStop(1, '#0077be'); // Bottom: Deeper Blue
        ctx.fillStyle = baseGrad;
        ctx.fillRect(0, 0, w, h);

        // 2. Soft, Calm Ripples (Large, subtle radial gradients)
        for (let i = 0; i < 15; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            const radius = Math.random() * 150 + 100;

            const rippleGrad = ctx.createRadialGradient(x, y, 0, x, y, radius);
            rippleGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
            rippleGrad.addColorStop(0.5, 'rgba(0, 180, 216, 0.05)');
            rippleGrad.addColorStop(1, 'rgba(0, 119, 190, 0)');

            ctx.fillStyle = rippleGrad;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        // 3. Light Reflections / Caustics (Crisp, wavy lines)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 25; i++) {
            ctx.beginPath();
            let startX = Math.random() * w;
            let startY = Math.random() * h;
            ctx.moveTo(startX, startY);

            // Draw a wiggly path for reflection
            for (let j = 0; j < 5; j++) {
                ctx.quadraticCurveTo(
                    startX + (Math.random() - 0.5) * 60,
                    startY + (Math.random() - 0.5) * 60,
                    startX + (Math.random() - 0.5) * 100,
                    startY + (Math.random() - 0.5) * 100
                );
            }
            ctx.stroke();
        }

        // 4. Subtle Surface Sparkle (Tiny dots)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        for (let i = 0; i < 200; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            ctx.beginPath();
            ctx.arc(x, y, 0.8, 0, Math.PI * 2);
            ctx.fill();
        }
    },

    // 8. Bricks: Classic red/terracotta brick pattern with mortar
    drawBricks: function (ctx, w, h) {
        ctx.fillStyle = '#6d4c41'; // Mortar Color (Dark Grey/Brown)
        ctx.fillRect(0, 0, w, h);

        const rows = 12;
        const cols = 6;
        const brickW = w / cols;
        const brickH = h / rows;
        const spacer = 4;

        for (let r = 0; r < rows; r++) {
            const offset = (r % 2) * (brickW / 2);
            for (let c = -1; c < cols + 1; c++) {
                // Variation in brick colors
                const colorVal = Math.random();
                if (colorVal < 0.2) ctx.fillStyle = '#8d6e63'; // Lighter
                else if (colorVal < 0.8) ctx.fillStyle = '#795548'; // Standard
                else ctx.fillStyle = '#5d4037'; // Darker

                const x = c * brickW + offset + spacer / 2;
                const y = r * brickH + spacer / 2;

                // Draw Brick
                ctx.fillRect(x, y, brickW - spacer, brickH - spacer);

                // Add some weathering/noise to each brick
                ctx.fillStyle = 'rgba(0,0,0,0.1)';
                for (let i = 0; i < 5; i++) {
                    ctx.fillRect(x + Math.random() * brickW, y + Math.random() * brickH, 4, 4);
                }
            }
        }
    },

    // 9. Stone: Irregular grey pavestones
    drawStone: function (ctx, w, h) {
        ctx.fillStyle = '#757575'; // Mortar
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 150; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            const r = Math.random() * 30 + 10;

            const colorScale = Math.random();
            if (colorScale < 0.3) ctx.fillStyle = '#9e9e9e';
            else if (colorScale < 0.7) ctx.fillStyle = '#bdbdbd';
            else ctx.fillStyle = '#e0e0e0';

            ctx.beginPath();
            // Create somewhat irregular shape
            const sides = 5 + Math.floor(Math.random() * 3);
            for (let s = 0; s < sides; s++) {
                const angle = (s / sides) * Math.PI * 2;
                const jitter = (Math.random() - 0.5) * 10;
                const px = x + Math.cos(angle) * (r + jitter);
                const py = y + Math.sin(angle) * (r + jitter);
                if (s === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
        }
    },

    // 10. Walnut: Rich, dark brown with fine grain
    drawWalnut: function (ctx, w, h) {
        ctx.fillStyle = '#3e2723'; // Deep Coffee/Walnut base
        ctx.fillRect(0, 0, w, h);

        // Grain lines
        ctx.strokeStyle = '#271911';
        ctx.lineWidth = 1;
        for (let i = 0; i < 40; i++) {
            ctx.beginPath();
            let x = Math.random() * w;
            ctx.moveTo(x, 0);
            for (let y = 0; y < h; y += 10) {
                x += (Math.random() - 0.5) * 5;
                ctx.lineTo(x, y);
            }
            ctx.stroke();
        }

        // Varied color patches
        for (let i = 0; i < 20; i++) {
            ctx.fillStyle = 'rgba(0,0,0,0.1)';
            ctx.fillRect(Math.random() * w, Math.random() * h, Math.random() * 100, Math.random() * 20);
        }
    },

    // 11. Butcher Block: Multi-toned wood strips
    drawButcherBlock: function (ctx, w, h) {
        ctx.fillStyle = '#d7ccc8'; // Light wood base
        ctx.fillRect(0, 0, w, h);

        const strips = 8;
        const stripW = w / strips;
        const colors = ['#bcaaa4', '#a1887f', '#d7ccc8', '#8d6e63'];

        for (let i = 0; i < strips; i++) {
            ctx.fillStyle = colors[i % colors.length];
            ctx.fillRect(i * stripW, 0, stripW - 2, h);

            // Subtle vertical grain for each strip
            ctx.strokeStyle = 'rgba(0,0,0,0.1)';
            for (let j = 0; j < 5; j++) {
                ctx.beginPath();
                ctx.moveTo(i * stripW + Math.random() * stripW, 0);
                ctx.lineTo(i * stripW + Math.random() * stripW, h);
                ctx.stroke();
            }
        }
    },

    // 12. Jute: Coarse, woven tan/beige
    drawJute: function (ctx, w, h) {
        ctx.fillStyle = '#d2b48c'; // Tan base
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#c19a6b';
        ctx.lineWidth = 2;

        // Vertical weaves
        for (let x = 0; x < w; x += 8) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }

        // Horizontal weaves
        ctx.strokeStyle = '#a67b5b';
        for (let y = 0; y < h; y += 8) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Add "fuzziness"
        for (let i = 0; i < 1000; i++) {
            ctx.fillStyle = 'rgba(255,255,255,0.1)';
            ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
        }
    },

    // 13. Terracotta: Earthy reddish clay with slight texture
    drawTerracotta: function (ctx, w, h) {
        ctx.fillStyle = '#cc7722'; // Ochre/Terracotta red
        ctx.fillRect(0, 0, w, h);

        // Irregularities
        for (let i = 0; i < 100; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)';
            const x = Math.random() * w;
            const y = Math.random() * h;
            ctx.beginPath();
            ctx.arc(x, y, Math.random() * 10, 0, Math.PI * 2);
            ctx.fill();
        }
    },

    // 14. Shiplap: Off-white vertical planks
    drawShiplap: function (ctx, w, h) {
        ctx.fillStyle = '#fdfdfd'; // Airy off-white
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 1;

        // Vertical grooves
        for (let x = 0; x < w; x += 32) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();

            // Subtle depth shadow
            ctx.strokeStyle = 'rgba(0,0,0,0.02)';
            ctx.beginPath();
            ctx.moveTo(x + 1, 0);
            ctx.lineTo(x + 1, h);
            ctx.stroke();
            ctx.strokeStyle = '#e0e0e0';
        }
    },

    // 15. Herringbone Oak: Light wood in 45-degree pattern
    drawHerringbone: function (ctx, w, h) {
        ctx.fillStyle = '#e8d5b5'; // Light oak base
        ctx.fillRect(0, 0, w, h);

        const plankW = 60;
        const plankH = 20;
        ctx.strokeStyle = '#d4c0a1';
        ctx.lineWidth = 1;

        for (let y = -plankW; y < h + plankW; y += plankH) {
            for (let x = -plankW; x < w + plankW; x += plankW) {
                ctx.save();
                ctx.translate(x, y);

                // Pattern A (\)
                ctx.rotate(Math.PI / 4);
                ctx.fillStyle = Math.random() > 0.5 ? '#e8d5b5' : '#f0dec2';
                ctx.fillRect(0, 0, plankW, plankH);
                ctx.strokeRect(0, 0, plankW, plankH);

                // Subtle wood grain
                ctx.strokeStyle = 'rgba(0,0,0,0.05)';
                for (let i = 0; i < 3; i++) {
                    ctx.beginPath();
                    let gx = Math.random() * plankW;
                    ctx.moveTo(gx, 0);
                    ctx.lineTo(gx + (Math.random() - 0.5) * 10, plankH);
                    ctx.stroke();
                }
                ctx.restore();

                // Pattern B (/) - Offset
                ctx.save();
                ctx.translate(x + plankW / 2, y + plankH / 2);
                ctx.rotate(-Math.PI / 4);
                ctx.fillStyle = Math.random() > 0.5 ? '#eedbbd' : '#e6d3b3';
                ctx.fillRect(0, 0, plankW, plankH);
                ctx.strokeRect(0, 0, plankW, plankH);
                ctx.restore();
            }
        }
    },

    // 16. Dark Oak Paneling: Rich, deep wood with vertical grooves (Wainscotting style)
    drawDarkOakPaneling: function (ctx, w, h) {
        ctx.fillStyle = '#2b1b11'; // Very dark oak
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#1a100a';
        ctx.lineWidth = 2;

        // Vertical panel dividers
        for (let x = 0; x < w; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();

            // Inner panel highlight/shadow
            ctx.strokeStyle = 'rgba(255,255,255,0.03)';
            ctx.strokeRect(x + 8, 8, 48, h - 16);
            ctx.strokeStyle = '#1a100a';
        }

        // Horizontal grain
        ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 50; i++) {
            ctx.beginPath();
            let y = Math.random() * h;
            ctx.moveTo(0, y);
            ctx.lineTo(w, y + (Math.random() - 0.5) * 5);
            ctx.stroke();
        }
    },

    // 17. Luxury Stone Inset: Decorative marble mosaic pattern
    drawLuxuryStone: function (ctx, w, h) {
        ctx.fillStyle = '#f5f5f5'; // White marble base
        ctx.fillRect(0, 0, w, h);

        // Gold/Grey pattern
        ctx.strokeStyle = '#daa520';
        ctx.lineWidth = 4;
        ctx.beginPath();
        // Central star/diamond pattern
        ctx.moveTo(w / 2, 50);
        ctx.lineTo(w - 50, h / 2);
        ctx.lineTo(w / 2, h - 50);
        ctx.lineTo(50, h / 2);
        ctx.closePath();
        ctx.stroke();

        // Inner Greyscale detail
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.arc(w / 2, h / 2, 50 + i * 30, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Geometric corner pieces
        ctx.fillStyle = '#444';
        [0, w].forEach(x => {
            [0, h].forEach(y => {
                ctx.beginPath();
                ctx.arc(x, y, 60, 0, Math.PI * 2);
                ctx.fill();
            });
        });
    },

    // 18. Grasscloth: Warm neutral with horizontal weave
    drawGrasscloth: function (ctx, w, h) {
        ctx.fillStyle = '#d2c4b5'; // Warm Sand/Neutral
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#c1b2a3';
        ctx.lineWidth = 1;

        // Horizontal weave lines
        for (let y = 0; y < h; y += 4) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();

            // Intermittent depth shadows
            if (y % 12 === 0) {
                ctx.strokeStyle = 'rgba(0,0,0,0.05)';
                ctx.beginPath();
                ctx.moveTo(0, y + 1);
                ctx.lineTo(w, y + 1);
                ctx.stroke();
                ctx.strokeStyle = '#c1b2a3';
            }
        }

        // Suble vertical fiber variation
        for (let i = 0; i < 50; i++) {
            ctx.fillStyle = 'rgba(255,255,255,0.05)';
            ctx.fillRect(Math.random() * w, 0, 2, h);
        }
    },

    // 19. Veined Marble: White with subtle gray veining
    drawVeinedMarble: function (ctx, w, h) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 1.5;

        // Elegant random veins
        for (let i = 0; i < 12; i++) {
            ctx.beginPath();
            let x = Math.random() * w;
            let y = Math.random() * h;
            ctx.moveTo(x, y);
            for (let j = 0; j < 5; j++) {
                ctx.bezierCurveTo(
                    x + (Math.random() - 0.5) * 100, y + (Math.random() - 0.5) * 100,
                    x + (Math.random() - 0.5) * 100, y + (Math.random() - 0.5) * 100,
                    x + (Math.random() - 0.5) * 100, y + (Math.random() - 0.5) * 100
                );
            }
            ctx.stroke();
        }
    },

    // 20. Porcelain Sparkle: Polished white with hint of glitter
    drawPorcelain: function (ctx, w, h) {
        const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(1, '#f8f8f8');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Subtle glitter/sparkle
        for (let i = 0; i < 1000; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            const size = Math.random() * 1.5;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
    },

    // 21. Silk Geometric: Silk-blend texture with muted pattern
    drawSilkGeometric: function (ctx, w, h) {
        ctx.fillStyle = '#f5f5f5'; // Off-white silk base
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 1;

        // Faint hexagonal/geometric pattern
        const size = 64;
        for (let y = 0; y < h + size; y += size) {
            for (let x = 0; x < w + size; x += size) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + size / 2, y + size / 2);
                ctx.lineTo(x, y + size);
                ctx.stroke();
            }
        }

        // Shimmer highlights
        for (let i = 0; i < 30; i++) {
            const grad = ctx.createLinearGradient(0, 0, w, 0);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(0.5, 'rgba(255,255,255,0.1)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, Math.random() * h, w, 20);
        }
    },
    
    // 22. Charcoal Slat: Dark grey vertical lines (Latte wall style)
    drawCharcoalSlat: function (ctx, w, h) {
        ctx.fillStyle = '#222'; // Dark base
        ctx.fillRect(0, 0, w, h);
        
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 12;
        
        for (let x = 0; x < w; x += 24) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
            
            // Subtle highlights on the slat edge
            ctx.strokeStyle = 'rgba(255,255,255,0.02)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + 2, 0);
            ctx.lineTo(x + 2, h);
            ctx.stroke();
            ctx.strokeStyle = '#111';
            ctx.lineWidth = 12;
        }
    },

    // 23. Light Oak: Bright, modern wood grain
    drawLightOak: function (ctx, w, h) {
        ctx.fillStyle = '#e8d5b5'; // Light Oak base
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#d4c0a1';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 60; i++) {
            ctx.beginPath();
            let x = Math.random() * w;
            ctx.moveTo(x, 0);
            for (let y = 0; y < h; y += 20) {
                x += (Math.random() - 0.5) * 8;
                ctx.lineTo(x, y);
            }
            ctx.stroke();
        }

        // Add soft highlights
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = 'rgba(255,255,255,0.1)';
            ctx.fillRect(Math.random() * w, 0, Math.random() * 50, h);
        }
    },

    // 24. Stainless Steel: Brushed metallic finish
    drawStainlessSteel: function (ctx, w, h) {
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, '#9da2a6');
        grad.addColorStop(0.5, '#bdc3c7');
        grad.addColorStop(1, '#9da2a6');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Brushed effect (fine horizontal lines)
        ctx.strokeStyle = 'rgba(0,0,0,0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i < h; i += 2) {
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(w, i);
            ctx.stroke();
        }

        // Metallic sheen
        const sheen = ctx.createLinearGradient(0, 0, w, h);
        sheen.addColorStop(0, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.3, 'rgba(255,255,255,0.1)');
        sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 0, w, h);
    }
});
