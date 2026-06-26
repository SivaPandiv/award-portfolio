import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Exact color palette matching the illustration
const COLORS = {
  skin: '#c6865c',         // Warm Indian skin tone
  hair: '#141416',         // Dark black/brown hair
  suit: '#1e3a8a',         // Navy blue blazer suit
  shirt: '#ffffff',        // White collared shirt
  tie: '#b91c1c',          // Crimson red tie
  gold: '#d97706',         // Gold hoop earrings
  laptop: '#cbd5e1',       // Silver laptop
  desk: '#854d0e',         // Warm wood desk surface
  book1: '#1d4ed8',        // Blue book (Clean Code)
  book2: '#6d28d9',        // Purple book (System Design)
  book3: '#0f172a',        // Dark slate book (Algorithms)
  mug: '#ffffff',          // White coffee mug
  bgCircle: '#6366f1',     // Indigo background aura
};

export function MocapAvatar({ trackingDataRef }) {
  const headRef = useRef();
  const bustRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftWinkRef = useRef();
  const rightWinkRef = useRef();
  const mouthRef = useRef();
  
  const laptopRef = useRef();
  const deskItemsRef = useRef();

  // Rotations & scales for smoothing
  const tempHeadRot = new THREE.Euler();
  const tempBodyRot = new THREE.Euler();
  const tempEyeScaleL = new THREE.Vector3(1, 1, 1);
  const tempEyeScaleR = new THREE.Vector3(1, 1, 1);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const data = trackingDataRef.current || {
      yaw: 0,
      pitch: 0,
      roll: 0,
      leftEyeBlink: 0,
      rightEyeBlink: 0,
      mouthOpen: 0,
      mouseMode: true,
    };

    // --- Head / Torso Rotations ---
    let targetHeadYaw = data.yaw;
    let targetHeadPitch = data.pitch;
    let targetHeadRoll = data.roll;

    if (data.mouseMode) {
      const mouse = state.mouse; 
      targetHeadYaw = mouse.x * 0.55;   
      targetHeadPitch = mouse.y * 0.35; 
      targetHeadRoll = -mouse.x * 0.12; 
    }

    tempHeadRot.set(targetHeadPitch, targetHeadYaw, targetHeadRoll);
    if (headRef.current) {
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, tempHeadRot.x, 0.15);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, tempHeadRot.y, 0.15);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, tempHeadRot.z, 0.15);
    }

    tempBodyRot.set(targetHeadPitch * 0.18, targetHeadYaw * 0.25, targetHeadRoll * 0.18);
    if (bustRef.current) {
      bustRef.current.rotation.x = THREE.MathUtils.lerp(bustRef.current.rotation.x, tempBodyRot.x, 0.1);
      bustRef.current.rotation.y = THREE.MathUtils.lerp(bustRef.current.rotation.y, tempBodyRot.y, 0.1);
      bustRef.current.rotation.z = THREE.MathUtils.lerp(bustRef.current.rotation.z, tempBodyRot.z, 0.1);
      
      // Floating animation for chest/shoulders
      bustRef.current.position.y = -0.3 + Math.sin(time * 1.5) * 0.025;
    }

    // --- Eye Blinks ---
    const isBlinkingL = data.leftEyeBlink > 0.45;
    const isBlinkingR = data.rightEyeBlink > 0.45;

    if (leftEyeRef.current) leftEyeRef.current.visible = !isBlinkingL;
    if (leftWinkRef.current) leftWinkRef.current.visible = isBlinkingL;
    if (rightEyeRef.current) rightEyeRef.current.visible = !isBlinkingR;
    if (rightWinkRef.current) rightWinkRef.current.visible = isBlinkingR;

    // --- Mouth Open ---
    const mouthScaleY = THREE.MathUtils.lerp(0.1, 1.4, data.mouthOpen || 0);
    if (mouthRef.current) {
      mouthRef.current.scale.y = THREE.MathUtils.lerp(mouthRef.current.scale.y, mouthScaleY, 0.2);
    }

    // Gentle motion for accessories
    if (laptopRef.current) {
      laptopRef.current.position.y = -0.72 + Math.sin(time * 2.0) * 0.003;
    }
  });

  return (
    <group position={[0, -0.15, 0]}>
      
      {/* 1. Backdrop Glow Ring */}
      <mesh position={[0, 0.3, -2.4]}>
        <cylinderGeometry args={[2.8, 2.8, 0.08, 64]} />
        <meshBasicMaterial color={COLORS.bgCircle} transparent opacity={0.12} />
      </mesh>
      
      <mesh position={[0, 0.3, -2.45]}>
        <ringGeometry args={[2.8, 2.9, 64]} />
        <meshBasicMaterial color={COLORS.bgCircle} transparent opacity={0.25} />
      </mesh>

      {/* 2. Character Model Group */}
      <group ref={bustRef} scale={1.8} position={[0, -0.3, 0]}>
        
        {/* Navy Blue Blazer Jacket (Feminine Suit Fit) */}
        <mesh position={[0, -1.0, 0]} castShadow>
          <capsuleGeometry args={[0.62, 0.7, 16, 32]} />
          <meshStandardMaterial color={COLORS.suit} roughness={0.65} />
        </mesh>
        
        {/* White Collared Shirt V-Neck */}
        <mesh position={[0, -0.58, 0.2]} rotation={[0.2, 0, 0]}>
          <coneGeometry args={[0.2, 0.35, 4]} />
          <meshStandardMaterial color={COLORS.shirt} roughness={0.6} />
        </mesh>

        {/* Crimson Red Tie */}
        <mesh position={[0, -0.74, 0.26]} rotation={[-0.1, 0, 0]}>
          <boxGeometry args={[0.06, 0.3, 0.03]} />
          <meshStandardMaterial color={COLORS.tie} roughness={0.5} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, -0.32, 0]}>
          <cylinderGeometry args={[0.13, 0.15, 0.5, 16]} />
          <meshStandardMaterial color={COLORS.skin} roughness={0.6} />
        </mesh>

        {/* Head Tracking Group */}
        <group ref={headRef} position={[0, 0.22, 0]}>
          
          {/* Face Base */}
          <mesh castShadow>
            <sphereGeometry args={[0.44, 32, 32]} />
            <meshStandardMaterial color={COLORS.skin} roughness={0.65} />
          </mesh>

          {/* Red Bindi on Forehead (Traditional detail from reference image) */}
          <mesh position={[0, 0.13, 0.39]}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <meshBasicMaterial color={COLORS.tie} />
          </mesh>

          {/* Ears */}
          <mesh position={[-0.45, -0.04, -0.05]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial color={COLORS.skin} />
          </mesh>
          <mesh position={[0.45, -0.04, -0.05]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial color={COLORS.skin} />
          </mesh>

          {/* Gold Hoop Earrings (From reference image) */}
          <group position={[-0.48, -0.1, -0.04]} rotation={[0, Math.PI / 2, 0]}>
            <mesh>
              <torusGeometry args={[0.08, 0.015, 8, 24]} />
              <meshStandardMaterial color={COLORS.gold} roughness={0.15} metalness={0.95} />
            </mesh>
          </group>
          <group position={[0.48, -0.1, -0.04]} rotation={[0, Math.PI / 2, 0]}>
            <mesh>
              <torusGeometry args={[0.08, 0.015, 8, 24]} />
              <meshStandardMaterial color={COLORS.gold} roughness={0.15} metalness={0.95} />
            </mesh>
          </group>

          {/* Eyes (Stylized 3D Spheres with highlights) */}
          <group position={[0, 0.04, 0.35]}>
            {/* Left Eye */}
            <group ref={leftEyeRef} position={[-0.14, 0, 0]}>
              <mesh>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshBasicMaterial color="#1a0f08" />
              </mesh>
              {/* Highlight */}
              <mesh position={[0.015, 0.015, 0.04]}>
                <sphereGeometry args={[0.015, 8, 8]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>
            <mesh ref={leftWinkRef} position={[-0.14, 0, 0]} visible={false}>
              <capsuleGeometry args={[0.01, 0.06, 4, 8]} />
              <meshBasicMaterial color="#1a0f08" />
            </mesh>

            {/* Right Eye */}
            <group ref={rightEyeRef} position={[0.14, 0, 0]}>
              <mesh>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshBasicMaterial color="#1a0f08" />
              </mesh>
              {/* Highlight */}
              <mesh position={[0.015, 0.015, 0.04]}>
                <sphereGeometry args={[0.015, 8, 8]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>
            <mesh ref={rightWinkRef} position={[0.14, 0, 0]} visible={false}>
              <capsuleGeometry args={[0.01, 0.06, 4, 8]} />
              <meshBasicMaterial color="#1a0f08" />
            </mesh>
          </group>

          {/* Smiling Lips */}
          <mesh ref={mouthRef} position={[0, -0.15, 0.38]}>
            <capsuleGeometry args={[0.015, 0.07, 4, 8]} />
            <meshStandardMaterial color="#a21caf" roughness={0.4} /> {/* Soft magenta lips */}
          </mesh>

          {/* Wavy Black Curly Hair Layering */}
          <group>
            {/* Main Hair Cap */}
            <mesh position={[0, 0.12, -0.06]}>
              <sphereGeometry args={[0.48, 32, 16]} />
              <meshStandardMaterial color={COLORS.hair} roughness={0.8} />
            </mesh>
            
            {/* Curly bangs/Volume top */}
            <mesh position={[0, 0.36, 0.16]}>
              <sphereGeometry args={[0.28, 16, 16]} />
              <meshStandardMaterial color={COLORS.hair} roughness={0.8} />
            </mesh>
            <mesh position={[-0.18, 0.32, 0.22]}>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial color={COLORS.hair} roughness={0.8} />
            </mesh>
            <mesh position={[0.18, 0.32, 0.22]}>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial color={COLORS.hair} roughness={0.8} />
            </mesh>

            {/* Hair cascading down shoulders/sides */}
            <mesh position={[-0.38, -0.15, 0.1]} rotation={[0.2, 0, -0.15]}>
              <capsuleGeometry args={[0.13, 0.5, 8, 16]} />
              <meshStandardMaterial color={COLORS.hair} roughness={0.8} />
            </mesh>
            <mesh position={[0.38, -0.15, 0.1]} rotation={[0.2, 0, 0.15]}>
              <capsuleGeometry args={[0.13, 0.5, 8, 16]} />
              <meshStandardMaterial color={COLORS.hair} roughness={0.8} />
            </mesh>

            {/* Back Low Ponytail */}
            <mesh position={[0, -0.32, -0.32]} rotation={[0.1, 0, 0]}>
              <capsuleGeometry args={[0.15, 0.6, 8, 16]} />
              <meshStandardMaterial color={COLORS.hair} roughness={0.8} />
            </mesh>
          </group>

        </group>
      </group>

      {/* 3. Silver Laptop (Open in front of her) */}
      <group ref={laptopRef} position={[0, -0.72, 0.6]} rotation={[-0.08, 0, 0]}>
        
        {/* Keyboard Base */}
        <mesh castShadow>
          <boxGeometry args={[1.3, 0.05, 0.85]} />
          <meshStandardMaterial color={COLORS.laptop} roughness={0.2} metalness={0.8} />
        </mesh>
        
        {/* Keyboard Keys */}
        <mesh position={[0, 0.03, 0.05]}>
          <boxGeometry args={[1.1, 0.01, 0.45]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>

        {/* Screen Lid (Facing character) */}
        <group position={[0, 0.02, -0.4]} rotation={[-1.2, 0, 0]}>
          {/* Back of Lid (Seen by camera) */}
          <mesh castShadow position={[0, 0.45, -0.01]}>
            <boxGeometry args={[1.3, 0.9, 0.03]} />
            <meshStandardMaterial color={COLORS.laptop} roughness={0.25} metalness={0.8} />
          </mesh>
          
          {/* Glowing display */}
          <mesh position={[0, 0.45, 0.015]}>
            <boxGeometry args={[1.22, 0.82, 0.01]} />
            <meshStandardMaterial 
              color="#38bdf8" 
              emissive="#38bdf8" 
              emissiveIntensity={1.2} 
              roughness={0.1}
            />
            {/* Dynamic screen spotlight highlighting her face */}
            <spotLight 
              color="#38bdf8" 
              intensity={2.5} 
              distance={2.2} 
              angle={Math.PI / 2.5} 
              penumbra={0.7} 
              position={[0, 0, 0.1]} 
              target-position={[0, 0.8, -0.8]}
            />
          </mesh>
        </group>
      </group>

      {/* 4. Desk Elements (Stack of Books, Mug, Notebook, nameplate) */}
      <group ref={deskItemsRef}>
        
        {/* White Mug on the left */}
        <group position={[-0.85, -0.74, 0.72]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.08, 0.08, 0.22, 24]} />
            <meshStandardMaterial color={COLORS.mug} roughness={0.15} />
          </mesh>
          <mesh position={[0.09, 0, 0]}>
            <torusGeometry args={[0.06, 0.02, 8, 16]} />
            <meshStandardMaterial color={COLORS.mug} roughness={0.15} />
          </mesh>
        </group>

        {/* Stack of 3 Books on the right */}
        <group position={[0.88, -0.74, 0.72]}>
          {/* Book 1 (Clean Code - Blue) */}
          <mesh position={[0, 0.03, 0]} castShadow>
            <boxGeometry args={[0.36, 0.06, 0.46]} />
            <meshStandardMaterial color={COLORS.book1} roughness={0.4} />
          </mesh>
          {/* Book 2 (System Design - Purple) */}
          <mesh position={[0, 0.09, -0.02]} rotation={[0, 0.05, 0]} castShadow>
            <boxGeometry args={[0.34, 0.06, 0.44]} />
            <meshStandardMaterial color={COLORS.book2} roughness={0.4} />
          </mesh>
          {/* Book 3 (Algorithms - Dark Slate) */}
          <mesh position={[0, 0.15, 0.01]} rotation={[0, -0.08, 0]} castShadow>
            <boxGeometry args={[0.35, 0.06, 0.45]} />
            <meshStandardMaterial color={COLORS.book3} roughness={0.4} />
          </mesh>
        </group>

        {/* Slanted Nameplate at center front */}
        <mesh position={[0, -0.73, 1.1]} rotation={[-0.4, 0, 0]}>
          <boxGeometry args={[0.42, 0.12, 0.02]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>

        {/* Notebook on bottom left */}
        <mesh position={[-0.48, -0.74, 0.95]} rotation={[0, 0.15, 0]}>
          <boxGeometry args={[0.34, 0.015, 0.4]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
      </group>

      {/* Wooden Desk surface */}
      <mesh position={[0, -1.2, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 3.2]} />
        <meshStandardMaterial color={COLORS.desk} roughness={0.5} />
      </mesh>
    </group>
  );
}

// Keep Face Tracker hook identical
export function useFaceTracker(enabled) {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const requestRef = useRef(null);
  const trackingDataRef = useRef({
    yaw: 0,
    pitch: 0,
    roll: 0,
    leftEyeBlink: 0,
    rightEyeBlink: 0,
    mouthOpen: 0,
    mouseMode: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) {
      trackingDataRef.current.mouseMode = true;
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
      return;
    }

    let active = true;

    async function initMediaPipe() {
      setLoading(true);
      setError(null);
      try {
        const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
        
        const filesetResolver = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm"
        );

        const landmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numFaces: 1,
          outputFaceBlendshapes: true,
        });

        if (!active) return;
        landmarkerRef.current = landmarker;

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 320, height: 240, frameRate: 30 }
        });

        if (!active) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.addEventListener('loadeddata', predictLoop);
        }
        
        trackingDataRef.current.mouseMode = false;
        setLoading(false);
      } catch (err) {
        console.error("Failed to initialize Face Landmarker", err);
        setError("Could not access camera or load face tracking libraries.");
        setLoading(false);
        trackingDataRef.current.mouseMode = true;
      }
    }

    let lastVideoTime = -1;
    function predictLoop() {
      if (!active || !landmarkerRef.current || !videoRef.current) return;

      const video = videoRef.current;
      if (video.currentTime !== lastVideoTime && video.readyState >= 2) {
        lastVideoTime = video.currentTime;
        const result = landmarkerRef.current.detectForVideo(video, performance.now());

        if (result && result.faceLandmarks && result.faceLandmarks.length > 0) {
          const landmarks = result.faceLandmarks[0];
          
          const nose = landmarks[4];
          const chin = landmarks[152];
          const leftEye = landmarks[33];
          const rightEye = landmarks[263];

          if (nose && chin && leftEye && rightEye) {
            const midEyeX = (leftEye.x + rightEye.x) / 2;
            const midEyeY = (leftEye.y + rightEye.y) / 2;

            const yaw = -(nose.x - midEyeX) * 4.5;
            
            const eyeToChin = chin.y - midEyeY;
            const eyeToNose = nose.y - midEyeY;
            const pitch = (eyeToNose / (eyeToChin || 1) - 0.4) * 3.5;

            const roll = -Math.atan2(rightEye.y - leftEye.y, rightEye.x - leftEye.x);

            trackingDataRef.current.yaw = THREE.MathUtils.clamp(yaw, -0.8, 0.8);
            trackingDataRef.current.pitch = THREE.MathUtils.clamp(pitch, -0.6, 0.6);
            trackingDataRef.current.roll = THREE.MathUtils.clamp(roll, -0.5, 0.5);
          }

          if (result.faceBlendshapes && result.faceBlendshapes.length > 0) {
            const shapes = result.faceBlendshapes[0].categories;
            
            const blinkL = shapes.find(s => s.categoryName === 'eyeBlinkLeft')?.score || 0;
            const blinkR = shapes.find(s => s.categoryName === 'eyeBlinkRight')?.score || 0;
            const mouthOp = shapes.find(s => s.categoryName === 'jawOpen')?.score || 0;

            trackingDataRef.current.leftEyeBlink = blinkL;
            trackingDataRef.current.rightEyeBlink = blinkR;
            trackingDataRef.current.mouthOpen = mouthOp;
          }
        }
      }
      requestRef.current = requestAnimationFrame(predictLoop);
    }

    initMediaPipe();

    return () => {
      active = false;
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (landmarkerRef.current) {
        landmarkerRef.current.close();
        landmarkerRef.current = null;
      }
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [enabled]);

  return { videoRef, trackingDataRef, loading, error };
}
