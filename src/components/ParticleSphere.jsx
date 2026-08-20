import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./ParticleSphere.css";

// =========================================================
// PARTICLE SETTINGS
// =========================================================

const PARTICLE_COUNT = 9000;


// =========================================================
// CREATE PARTICLE SPRITE
// =========================================================

function makeSprite() {
  const size = 64;

  const canvas = document.createElement("canvas");

  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");

  if (!ctx) return null;

  const half = size / 2;

  const grad = ctx.createRadialGradient(
    half,
    half,
    0,
    half,
    half,
    half
  );

  grad.addColorStop(
    0.0,
    "rgba(255,255,255,1)"
  );

  grad.addColorStop(
    0.20,
    "rgba(255,255,255,0.80)"
  );

  grad.addColorStop(
    0.55,
    "rgba(255,255,255,0.25)"
  );

  grad.addColorStop(
    1.0,
    "rgba(255,255,255,0)"
  );

  ctx.fillStyle = grad;

  ctx.fillRect(
    0,
    0,
    size,
    size
  );

  return new THREE.CanvasTexture(canvas);
}


// =========================================================
// PARTICLE COLORS
// =========================================================

function colorFromY(ny) {

  if (ny >= 0) {

    return [
      1.0,
      0.55 + ny * 0.37,
      0.02 + ny * 0.63
    ];

  } else {

    const d = -ny;

    const v =
      0.38 +
      d * 0.62;

    return [
      v,
      v,
      v + (1 - d) * 0.07
    ];
  }
}


// =========================================================
// PARTICLE SPHERE
// =========================================================

export default function ParticleSphere() {

  const containerRef = useRef(null);

  useEffect(() => {

    const container =
      containerRef.current;

    if (!container) return;


    // =====================================================
    // SIZE
    // =====================================================

    const W =
      container.clientWidth || 500;

    const H =
      container.clientHeight || 500;


    // =====================================================
    // SCENE
    // =====================================================

    const scene =
      new THREE.Scene();


    // =====================================================
    // CAMERA
    // =====================================================

    const camera =
      new THREE.PerspectiveCamera(
        52,
        W / H,
        0.1,
        100
      );

    camera.position.z = 2.9;


    // =====================================================
    // RENDERER
    // =====================================================

    const renderer =
      new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
      });

    renderer.setSize(
      W,
      H
    );

    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio,
        2
      )
    );

    renderer.setClearColor(
      0x000000,
      0
    );

    container.appendChild(
      renderer.domElement
    );


    // =====================================================
    // PARTICLE DATA
    // =====================================================

    const positions =
      new Float32Array(
        PARTICLE_COUNT * 3
      );

    const colors =
      new Float32Array(
        PARTICLE_COUNT * 3
      );


    // =====================================================
    // CREATE SPHERE
    // =====================================================

    for (
      let i = 0;
      i < PARTICLE_COUNT;
      i++
    ) {

      const theta =
        Math.acos(
          2 * Math.random() - 1
        );

      const phi =
        2 *
        Math.PI *
        Math.random();

      const r =
        1.0 +
        (Math.random() - 0.5) *
          0.14;


      const x =
        r *
        Math.sin(theta) *
        Math.cos(phi);

      const y =
        r *
        Math.cos(theta);

      const z =
        r *
        Math.sin(theta) *
        Math.sin(phi);


      positions[i * 3] =
        x;

      positions[i * 3 + 1] =
        y;

      positions[i * 3 + 2] =
        z;


      const ny =
        Math.max(
          -1,
          Math.min(
            1,
            y / r
          )
        );


      const [
        cr,
        cg,
        cb
      ] =
        colorFromY(ny);


      colors[i * 3] =
        cr;

      colors[i * 3 + 1] =
        cg;

      colors[i * 3 + 2] =
        cb;
    }


    // =====================================================
    // GEOMETRY
    // =====================================================

    const geo =
      new THREE.BufferGeometry();

    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(
        positions,
        3
      )
    );

    geo.setAttribute(
      "color",
      new THREE.BufferAttribute(
        colors,
        3
      )
    );


    // =====================================================
    // PARTICLE SPRITE
    // =====================================================

    const sprite =
      makeSprite();


    // =====================================================
    // PARTICLE MATERIAL
    // =====================================================

    const mat =
      new THREE.PointsMaterial({

        size: 0.032,

        map: sprite,

        vertexColors: true,

        transparent: true,

        depthWrite: false,

        blending:
          THREE.AdditiveBlending

      });


    // =====================================================
    // PARTICLE MESH
    // =====================================================

    const mesh =
      new THREE.Points(
        geo,
        mat
      );


    mesh.rotation.x =
      0.28;

    mesh.rotation.z =
      0.08;


    scene.add(mesh);


    // =====================================================
    // ANIMATION
    // =====================================================

    let raf;

    let t = 0;


    function tick() {

      raf =
        requestAnimationFrame(
          tick
        );

      t += 0.004;


      mesh.rotation.y =
        t;

      mesh.rotation.z =
        0.08 +
        Math.sin(
          t * 0.4
        ) *
        0.04;


      renderer.render(
        scene,
        camera
      );
    }


    tick();


    // =====================================================
    // RESPONSIVE RESIZE
    // =====================================================

    const handleResize =
      () => {

        if (!container)
          return;

        const width =
          container.clientWidth;

        const height =
          container.clientHeight;


        camera.aspect =
          width / height;

        camera.updateProjectionMatrix();


        renderer.setSize(
          width,
          height
        );
      };


    window.addEventListener(
      "resize",
      handleResize
    );


    // =====================================================
    // CLEANUP
    // =====================================================

    return () => {

      cancelAnimationFrame(
        raf
      );

      window.removeEventListener(
        "resize",
        handleResize
      );


      geo.dispose();

      mat.dispose();

      if (sprite) {
        sprite.dispose();
      }

      renderer.dispose();


      if (
        container.contains(
          renderer.domElement
        )
      ) {

        container.removeChild(
          renderer.domElement
        );
      }
    };

  }, []);


  return (

    <div className="particle-sphere-section">

      {/* =================================================
          3D PARTICLE SPHERE
      ================================================= */}

      <div
        ref={containerRef}
        className="particle-sphere-canvas"
      />


      {/* =================================================
          CENTER CONTENT
      ================================================= */}

      <div className="particle-sphere-content">

        <h2>
          Bring your ideas to life.
        </h2>

        <p>
          Create a modern digital experience
          built for the web.
        </p>

        <button
          className="particle-sphere-button"
        >
          Get started
          <span>→</span>
        </button>

      </div>

    </div>

  );
}