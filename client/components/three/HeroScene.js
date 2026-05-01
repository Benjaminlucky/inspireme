"use client";

import { useEffect, useRef } from "react";

export default function HeroScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer, scene, camera, animId;
    let mounted = true;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const init = async () => {
      const THREE = await import("three");
      if (!mounted) return;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        42,
        canvas.offsetWidth / canvas.offsetHeight,
        0.1,
        100,
      );
      camera.position.set(0, 0, 6);

      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);

      const group = new THREE.Group();
      scene.add(group);

      // ── CORE ORB — fully opaque solid balloon ──
      const coreMat = new THREE.ShaderMaterial({
        transparent: false, // solid — no transparency
        uniforms: {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color("#f95006") }, // orange
          uColorB: { value: new THREE.Color("#aa1800") }, // deep red-orange
          uColorC: { value: new THREE.Color("#ff6633") }, // bright highlight
        },

        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;
          varying vec3 vWorldNormal;
          uniform float uTime;

          // Simplex noise helpers
          vec3 mod289v3(vec3 x){return x-floor(x*(1./289.))*289.;}
          vec4 mod289v4(vec4 x){return x-floor(x*(1./289.))*289.;}
          vec4 permute(vec4 x){return mod289v4(((x*34.)+1.)*x);}
          vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
          float snoise(vec3 v){
            const vec2 C=vec2(1./6.,1./3.);
            vec3 i=floor(v+dot(v,C.yyy));
            vec3 x0=v-i+dot(i,C.xxx);
            vec3 g=step(x0.yzx,x0.xyz);
            vec3 l=1.-g;
            vec3 i1=min(g.xyz,l.zxy);
            vec3 i2=max(g.xyz,l.zxy);
            vec3 x1=x0-i1+C.xxx;
            vec3 x2=x0-i2+C.yyy;
            vec3 x3=x0-.5;
            i=mod289v3(i);
            vec4 p=permute(permute(permute(
              i.z+vec4(0.,i1.z,i2.z,1.))
              +i.y+vec4(0.,i1.y,i2.y,1.))
              +i.x+vec4(0.,i1.x,i2.x,1.));
            vec3 ns=0.142857142857*vec3(0.,-1.,1.)-vec3(.5,.5,-.5);
            vec4 j=p-49.*floor(p*ns.z*ns.z);
            vec4 x_=floor(j*ns.z);
            vec4 y_=floor(j-7.*x_);
            vec4 xv=x_*.142857142857+.5/7.-.5;
            vec4 yv=y_*.142857142857+.5/7.-.5;
            vec4 h=1.-abs(xv)-abs(yv);
            vec4 b0=vec4(xv.xy,yv.xy);
            vec4 b1=vec4(xv.zw,yv.zw);
            vec4 s0=floor(b0)*2.+1.;
            vec4 s1=floor(b1)*2.+1.;
            vec4 sh=-step(h,vec4(0.));
            vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
            vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
            vec3 p0=vec3(a0.xy,h.x);
            vec3 p1=vec3(a0.zw,h.y);
            vec3 p2=vec3(a1.xy,h.z);
            vec3 p3=vec3(a1.zw,h.w);
            vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
            p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
            vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
            m=m*m;
            return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
          }

          void main(){
            vNormal      = normalMatrix * normal;
            vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
            vPosition    = (modelMatrix * vec4(position, 1.0)).xyz;

            // Very subtle surface displacement — keeps it mostly round like a balloon
            float n = snoise(position * 1.4 + uTime * 0.10) * 0.06
                    + snoise(position * 2.8 + uTime * 0.07) * 0.03;

            vec3 disp = position + normal * n;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(disp, 1.0);
          }
        `,

        fragmentShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;
          varying vec3 vWorldNormal;
          uniform float uTime;
          uniform vec3  uColorA;
          uniform vec3  uColorB;
          uniform vec3  uColorC;

          void main(){
            vec3  N       = normalize(vNormal);
            vec3  viewDir = normalize(cameraPosition - vPosition);
            float ndotv   = max(dot(N, viewDir), 0.0);

            // ── Main light from upper-left-front ──
            vec3  lightDir  = normalize(vec3(1.2, 1.8, 2.5));
            float diff      = max(dot(N, lightDir), 0.0);

            // ── Specular highlight (Blinn-Phong) ──
            vec3  halfVec   = normalize(lightDir + viewDir);
            float spec      = pow(max(dot(N, halfVec), 0.0), 42.0);

            // ── Fresnel rim — thin orange glow around edge ──
            float fresnel   = pow(1.0 - ndotv, 3.5);

            // ── Color time animation ──
            float t         = sin(uTime * 0.018) * 0.5 + 0.5;
            vec3  baseCol   = mix(uColorA, uColorB, 1.0 - diff * 0.6);

            // Balloon body: strong diffuse, dark on shadow side
            vec3  col       = baseCol * (diff * 0.75 + 0.18);

            // Bright specular highlight — creamy white like a balloon in light
            col += vec3(1.0, 0.92, 0.82) * spec * 0.9;

            // Orange rim light
            col += uColorA * fresnel * 0.7;

            // Subtle back-light fill so shadow side isn't pure black
            float backLight = pow(1.0 - diff, 2.0) * 0.08;
            col += uColorB * backLight;

            // Fully opaque — solid balloon
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      });

      const coreMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.55, 128, 128),
        coreMat,
      );
      group.add(coreMesh);

      // ── HALO — atmospheric glow around the orb, BackSide ──
      const haloMat = new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          void main(){
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          void main(){
            float pulse = sin(uTime * 0.4) * 0.02 + 0.06;
            gl_FragColor = vec4(0.98, 0.31, 0.02, pulse);
          }
        `,
      });
      const haloMesh = new THREE.Mesh(
        new THREE.SphereGeometry(2.2, 32, 32),
        haloMat,
      );
      group.add(haloMesh);

      // ── SWIRL RINGS ──
      const makeRing = (radius, tube, color, speed, dir) => {
        const mat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: {
            uTime: { value: 0 },
            uColor: { value: new THREE.Vector3(...color) },
            uSpeed: { value: speed * dir },
          },
          vertexShader: `
            varying vec2 vUv;
            void main(){
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            varying vec2  vUv;
            uniform float uTime;
            uniform float uSpeed;
            uniform vec3  uColor;
            void main(){
              float wave = sin(vUv.x * 25.13 + uTime * uSpeed) * 0.5 + 0.5;
              float edge = smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
              float alpha = wave * edge * 0.4;
              gl_FragColor = vec4(uColor, alpha);
            }
          `,
        });
        const mesh = new THREE.Mesh(
          new THREE.TorusGeometry(radius, tube, 32, 300),
          mat,
        );
        return { mesh, mat };
      };

      const r1 = makeRing(2.1, 0.065, [0.98, 0.31, 0.02], 0.9, 1);
      const r2 = makeRing(2.48, 0.035, [1.0, 1.0, 1.0], 0.65, -1);
      const r3 = makeRing(1.82, 0.04, [0.98, 0.31, 0.02], 0.5, 1);

      r1.mesh.rotation.x = Math.PI / 2.5;
      r2.mesh.rotation.x = Math.PI / 4;
      r2.mesh.rotation.z = Math.PI / 5;
      r3.mesh.rotation.y = Math.PI / 3;
      r3.mesh.rotation.z = Math.PI / 6;

      group.add(r1.mesh, r2.mesh, r3.mesh);

      // ── SPARSE GLOW DOTS ──
      const N = 52;
      const pos = new Float32Array(N * 3);
      const size = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const r = 2.1 + Math.random() * 1.1;
        const phi = Math.random() * Math.PI * 2;
        const theta = Math.random() * Math.PI;
        pos[i * 3] = r * Math.sin(theta) * Math.cos(phi);
        pos[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
        pos[i * 3 + 2] = r * Math.cos(theta);
        size[i] = Math.random() * 4.5 + 1.5;
      }
      const dotGeo = new THREE.BufferGeometry();
      dotGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      dotGeo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
      const dotMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `
          attribute float aSize;
          uniform   float uTime;
          void main(){
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float f = sin(uTime * 0.12 + position.x * 3.0 + position.y * 2.0) * 0.35 + 0.65;
            gl_PointSize = aSize * f * (260.0 / -mv.z);
            gl_Position  = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          void main(){
            vec2  uv = gl_PointCoord - 0.5;
            float d  = length(uv);
            if (d > 0.5) discard;
            float a  = smoothstep(0.5, 0.0, d) * 0.8;
            gl_FragColor = vec4(0.98, 0.4, 0.1, a);
          }
        `,
      });
      const dots = new THREE.Points(dotGeo, dotMat);
      group.add(dots);

      const allUniforms = [
        coreMat,
        haloMat,
        r1.mat,
        r2.mat,
        r3.mat,
        dotMat,
      ].map((m) => m.uniforms);

      // ── Mouse ──
      const onMouseMove = (e) => {
        mouse.tx = (e.clientX / window.innerWidth - 0.5) * 1.0;
        mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 0.7;
      };
      window.addEventListener("mousemove", onMouseMove);

      // ── Resize ──
      const onResize = () => {
        if (!canvas || !mounted) return;
        camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      };
      window.addEventListener("resize", onResize);

      // ── Tick ──
      let t = 0;
      const tick = () => {
        if (!mounted) return;
        animId = requestAnimationFrame(tick);
        t += 0.005;

        mouse.x += (mouse.tx - mouse.x) * 0.028;
        mouse.y += (mouse.ty - mouse.y) * 0.028;

        allUniforms.forEach((u) => {
          if (u.uTime) u.uTime.value = t * 10;
        });

        group.rotation.y = t * 0.9 + mouse.x * 0.55;
        group.rotation.x = t * 0.35 + mouse.y * 0.3;

        r1.mesh.rotation.z = t * 0.7;
        r2.mesh.rotation.z = -t * 0.5;
        r3.mesh.rotation.y = t * 0.45;

        camera.position.z = 6 + Math.sin(t * 2.1) * 0.07;

        renderer.render(scene, camera);
      };
      tick();

      return () => {
        mounted = false;
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(animId);
        renderer.dispose();
      };
    };

    let cleanup;
    init().then((fn) => {
      if (fn) cleanup = fn;
    });
    return () => {
      mounted = false;
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    />
  );
}
