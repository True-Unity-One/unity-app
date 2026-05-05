import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, Platform } from 'react-native';
import { useEffect, useRef } from 'react';

export default function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = initThree;
    document.head.appendChild(script);

    function initThree() {
      const canvas = document.getElementById('three-canvas');
      if (!canvas) return;
      
      const THREE = window.THREE;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 100);
      camera.position.set(0, 2, 8);
      
      const renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
      renderer.setSize(window.innerWidth, window.innerHeight);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1, 1),
        new THREE.MeshBasicMaterial({color: 0x00ffaa, wireframe: true})
      );
      scene.add(core);

      const pGeo = new THREE.BufferGeometry();
      const pos = new Float32Array(2000 * 3);
      for(let i = 0; i < 2000; i++) {
        pos[i*3] = (Math.random() - 0.5) * 20;
        pos[i*3+1] = (Math.random() - 0.5) * 20;
        pos[i*3+2] = (Math.random() - 0.5) * 20;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({color: 0x00ffaa, size: 0.05, transparent: true, opacity: 0.6})));

      function animate() {
        requestAnimationFrame(animate);
        core.rotation.y += 0.005;
        core.rotation.x += 0.003;
        scene.rotation.y += 0.001;
        renderer.render(scene, camera);
      }
      animate();
    }
  }, []);

  if (Platform.OS === 'web') {
    return (
      <div style={{position: 'fixed', inset: 0, background: '#000', overflow: 'hidden', fontFamily: 'monospace'}}>
        <canvas id="three-canvas" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />
        <div style={{position: 'absolute', inset: 0, padding: 24, display: 'flex', flexDirection: 'column', pointerEvents: 'none'}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <div>
              <div style={{color: '#00ffaa', fontSize: 10, letterSpacing: 3, opacity: 0.6}}>⬡ NETWORK ACTIVE</div>
              <div style={{color: '#fff', fontSize: 38, letterSpacing: 12, fontWeight: 200, marginTop: 4}}>UNITY</div>
              <div style={{color: '#00ffaa', fontSize: 9, letterSpacing: 3, opacity: 0.5}}>EXPLORE · ACT · EARN</div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div style={{color: '#888', fontSize: 9, letterSpacing: 2}}>BALANCE</div>
              <div style={{color: '#00ffaa', fontSize: 24}}>1,000,000</div>
              <div style={{color: '#888', fontSize: 9, letterSpacing: 2}}>UNITY</div>
            </div>
          </div>
          <div style={{flex: 1}}></div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, pointerEvents: 'auto'}}>
            {['◎ DROPS', '▣ AR', '↻ ACT', '⬢ WALLET'].map((label, i) => (
              <div key={i} style={{background: 'rgba(0,255,170,0.08)', border: '1px solid rgba(0,255,170,0.3)', color: '#00ffaa', padding: 14, borderRadius: 12, textAlign: 'center', fontSize: 11, letterSpacing: 2, cursor: 'pointer', backdropFilter: 'blur(10px)'}}>
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={{color: '#00ffaa'}}>UNITY (mobile view)</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
});
