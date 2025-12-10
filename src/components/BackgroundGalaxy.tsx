import { useEffect, useRef, useState } from 'react';

export const BackgroundGalaxy: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size immediately
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Try WebGL2 first, then WebGL1
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;

    if (!gl) {
      console.warn('WebGL not supported, using fallback background');
      setWebglSupported(false);
      return;
    }

    const isWebGL2 = gl instanceof WebGL2RenderingContext;

    // Simpler, more compatible shader that works on both WebGL1 and WebGL2
    const vertexShaderSource = `
      ${isWebGL2 ? '#version 300 es' : ''}
      ${isWebGL2 ? 'in' : 'attribute'} vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fragmentShaderSource = `
      ${isWebGL2 ? '#version 300 es' : ''}
      precision highp float;
      ${isWebGL2 ? 'out vec4 fragColor;' : ''}
      uniform float time;
      uniform vec2 resolution;
      uniform vec2 move;
      
      // Simplified random function
      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
      }
      
      // Simplified noise function
      float noise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = random(i);
        float b = random(i + vec2(1.0, 0.0));
        float c = random(i + vec2(0.0, 1.0));
        float d = random(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }
      
      // Starfield
      vec3 stars(vec2 uv) {
        vec2 st = uv * 500.0;
        st.x += time * 0.05;
        float n = noise(st);
        float stars = smoothstep(0.985, 1.0, n);
        return vec3(stars);
      }
      
      // Nebula swirls
      vec3 nebula(vec2 uv) {
        vec2 p = uv * 3.0;
        p.x += time * 0.05;
        p.y += move.y * 0.3;
        
        float n1 = noise(p * 2.0 + time * 0.1);
        float n2 = noise(p * 3.0 - time * 0.15);
        float n3 = noise(p * 1.5 + time * 0.08);
        
        // Purple/pink nebula colors
        vec3 color1 = vec3(0.4, 0.2, 0.6) * n1;
        vec3 color2 = vec3(0.6, 0.3, 0.7) * n2;
        vec3 color3 = vec3(0.3, 0.1, 0.5) * n3;
        
        return (color1 + color2 + color3) * 0.5;
      }
      
      void main() {
        vec2 uv = gl_FragCoord.xy / resolution.xy;
        uv = uv * 2.0 - 1.0;
        uv.x *= resolution.x / resolution.y;
        
        // Combine effects
        vec3 color = nebula(uv);
        color += stars(uv);
        
        // Vignette
        float vignette = 1.0 - length(uv) * 0.3;
        color *= vignette;
        
        // Fade in
        float fadeIn = min(time * 0.5, 1.0);
        color *= fadeIn;
        
        // Ensure minimum brightness
        color = max(color, vec3(0.05));
        
        ${isWebGL2 ? 'fragColor' : 'gl_FragColor'} = vec4(color, 1.0);
      }
    `;

    // Create shader helper
    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) {
        console.error('Failed to create shader');
        return null;
      }
      
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compilation error:', gl.getShaderInfoLog(shader));
        console.error('Shader source:', source);
        gl.deleteShader(shader);
        return null;
      }
      
      return shader;
    };

    const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    
    if (!vertexShader || !fragmentShader) {
      console.error('Failed to create shaders');
      setWebglSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      console.error('Failed to create program');
      setWebglSupported(false);
      return;
    }
    
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program linking error:', gl.getProgramInfoLog(program));
      setWebglSupported(false);
      return;
    }

    gl.useProgram(program);

    // Create fullscreen quad
    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
       1,  1,
    ]);

    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    // Get uniform locations
    const timeLocation = gl.getUniformLocation(program, 'time');
    const resolutionLocation = gl.getUniformLocation(program, 'resolution');
    const moveLocation = gl.getUniformLocation(program, 'move');

    const startTime = Date.now();
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      if (!canvas) return;
      
      const currentTime = Date.now();
      const time = (currentTime - startTime) / 1000;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0.094, 0.09, 0.106, 1.0); // eerieBlack as fallback
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(timeLocation, time);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform2f(moveLocation, mouseX, mouseY);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      
      animationRef.current = requestAnimationFrame(animate);
    };

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    window.addEventListener('resize', resize);
    
    // Start animation
    animate();

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      
      // Cleanup WebGL resources
      if (program) {
        gl.deleteProgram(program);
      }
      if (vertexShader) {
        gl.deleteShader(vertexShader);
      }
      if (fragmentShader) {
        gl.deleteShader(fragmentShader);
      }
      if (vertexBuffer) {
        gl.deleteBuffer(vertexBuffer);
      }
    };
  }, []);

  // Fallback for browsers without WebGL
  if (!webglSupported) {
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(180deg, #18171B 0%, #1A181D 50%, #18171B 100%)',
          zIndex: -1,
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        zIndex: -1,
      }}
    />
  );
};