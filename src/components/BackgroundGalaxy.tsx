import { useEffect, useRef } from 'react';

export const BackgroundGalaxy: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) {
      console.error('WebGL not supported');
      return;
    }

    // WebGL shader program
    const vertexShaderSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fragmentShaderSource = `
      precision highp float;
      uniform float time;
      uniform vec2 resolution;
      uniform vec2 move;
      
      #define FC gl_FragCoord.xy
      #define R resolution
      #define T time
      #define N normalize
      #define S smoothstep
      #define MN min(R.x,R.y)
      #define rot(a) mat2(cos((a)-vec4(0,11,33,0)))
      #define csqr(a) vec2(a.x*a.x-a.y*a.y,2.*a.x*a.y)
      
      float rnd(vec3 p) {
        p=fract(p*vec3(12.9898,78.233,156.34));
        p+=dot(p,p+34.56);
        return fract(p.x*p.y*p.z);
      }
      
      float swirls(in vec3 p) {
        float d=.0;
        vec3 c=p;
        for(int i=0; i<9; i++) {
          p=.7*abs(p)/dot(p,p)-.7;
          p.yz=csqr(p.yz);
          p=p.zxy;
          d+=exp(-19.*abs(dot(p,c)));
        }
        return d;
      }
      
      vec3 march(in vec3 p, vec3 rd) {
        float d=.2, t=.0, c=.0, k=mix(.9,1.,rnd(rd)),
        maxd=length(p)-1.;
        vec3 col=vec3(0);
        for(int i=0; i<120; i++) {
          t+=d*exp(-2.*c)*k;
          c=swirls(p+rd*t);
          if (t<5e-2 || t>maxd) break;
          col+=vec3(c*c,c/1.05,c)*8e-3;
        }
        return col;
      }
      
      float rnd(vec2 p) {
        p=fract(p*vec2(12.9898,78.233));
        p+=dot(p,p+34.56);
        return fract(p.x*p.y);
      }
      
      vec3 sky(vec2 p, bool anim) {
        p.x-=.17-(anim?2e-4*T:.0);
        p*=500.;
        vec2 id=floor(p), gv=fract(p)-.5;
        float n=rnd(id), d=length(gv);
        if (n<.975) return vec3(0);
        return vec3(S(3e-2*n,1e-3*n,d*d));
      }
      
      void cam(inout vec3 p) {
        p.yz*=rot(move.y*6.3/MN-T*.05);
        p.xz*=rot(-move.x*6.3/MN+T*.025);
      }
      
      void main() {
        vec2 uv=(FC-.5*R)/MN;
        vec3 col=vec3(0),
        p=vec3(0,0,-16),
        rd=N(vec3(uv,1)), rdd=rd;
        cam(p); cam(rd);
        col=march(p,rd);
        col=S(-.2,.9,col);
        vec2 sn=.5+vec2(atan(rdd.x,rdd.z),atan(length(rdd.xz),rdd.y))/6.28318;
        col=max(col,vec3(sky(sn,true)+sky(2.+sn*2.,true)));
        float t=min((time-.5)*.3,1.);
        uv=FC/R*2.-1.;
        uv*=.7;
        float v=pow(dot(uv,uv),1.8);
        col=mix(col,vec3(0),v);
        col=mix(vec3(0),col,t);
        col=max(col,.08);
        gl_FragColor=vec4(col,1);
      }
    `;

    // Create shader program
    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compilation error:', gl.getShaderInfoLog(shader));
        return null;
      }
      return shader;
    };

    const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program linking error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Create quad vertices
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

    let startTime = Date.now();
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      const currentTime = Date.now();
      const time = (currentTime - startTime) / 1000;

      gl.uniform1f(timeLocation, time);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform2f(moveLocation, mouseX, mouseY);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationRef.current = requestAnimationFrame(animate);
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);
    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: '#18171B', // eerieBlack
        zIndex: -1 
      }}
    />
  );
};
