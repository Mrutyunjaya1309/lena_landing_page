'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Mail, ArrowUpRight, ShieldCheck, Cpu, Phone, MapPin, Box, GitMerge, Lock } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

// --- 3D Placeholder Component ---
function RobotPlaceholder() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -0.5, 0]}>
      <octahedronGeometry args={[2, 1]} />
      {/* High-end glossy monochrome material */}
      <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.1} />
      <meshStandardMaterial color="#ffffff" wireframe={true} transparent opacity={0.1} />
    </mesh>
  );
}

// --- Data Arrays ---
const team = [
  { name: "Mrutyunjay Mandal", role: "Co-Founder & Engineer", link: "https://www.linkedin.com/in/mrutyunjaya-m-4b5b81359/" },
  { name: "Mahamad Zaid", role: "Co-Founder & Engineer", link: "https://www.linkedin.com/in/mahamad-zaid-b5361a2a5/" },
  { name: "Aditya Rajesh", role: "Co-Founder & Engineer", link: "https://www.linkedin.com/in/aditya-rajesh-222925307/" },
  { name: "Akhil Shibu", role: "Co-Founder & Engineer", link: "https://www.linkedin.com/in/akhil-dev404/" }
];

export default function Home() {
  const scrollToContact = () => {
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // --- Photo Transition Logic ---
  const [photoIndex, setPhotoIndex] = useState(0);
  const prototypePhotos = ['/p1.jpeg', '/p2.jpeg'];

  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIndex((prevIndex) => (prevIndex + 1) % prototypePhotos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [prototypePhotos.length]);

  return (
    <main className="bg-black text-neutral-200 font-sans selection:bg-white/30 relative overflow-x-hidden w-full min-h-screen">
      
      {/* --- TOP NAVIGATION BAR --- */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between bg-gradient-to-b from-black via-black/80 to-transparent backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Cpu size={24} className="text-white" />
          <span className="text-xl font-black tracking-widest text-white uppercase">Trocatics</span>
        </div>
        <button onClick={scrollToContact} className="text-sm font-bold text-white/70 hover:text-black hover:bg-white transition-colors border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">
          Contact
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 8], fov: 40 }}>
            {/* Pure stark studio lighting */}
            <ambientLight intensity={0.3} />
            <spotLight position={[10, 20, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" />
            <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={1} color="#666666" />
            <RobotPlaceholder />
            <Environment preset="studio" />
            <ContactShadows position={[0, -2.5, 0]} opacity={0.8} scale={15} blur={1.5} far={4} color="#000000" />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
          </Canvas>
        </div>

        <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 md:px-24 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
            className="max-w-5xl pointer-events-auto mt-20 relative z-20"
          >
            <h1 className="text-7xl md:text-[9rem] font-black tracking-tighter mb-2 text-white uppercase leading-none drop-shadow-2xl">
              Trocatics.
            </h1>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-8 text-neutral-400">
              Industrial-Grade Autonomy.
            </h2>
            
            <p className="text-neutral-500 text-lg md:text-xl mb-10 max-w-2xl font-light leading-relaxed">
              Our primary objective is to engineer advanced autonomous platforms designed to seamlessly fulfill and elevate roles currently reliant on human assistance and guidance.
            </p>

            <button onClick={scrollToContact} className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-neutral-300 transition-all duration-300 flex items-center gap-2 group">
              Partner With Us
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- PROTOTYPE SHOWCASE --- */}
      <section className="py-24 px-6 md:px-24 relative z-10 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">Proof of Concept</h2>
              <p className="text-neutral-500 max-w-2xl text-lg">
                Our foundational prototype serves as the critical validation for our proprietary balancing algorithms, real-time kinematic response, and core structural integrity under dynamic loads.
              </p>
            </motion.div>
            <div className="flex items-center gap-2 text-white font-mono text-sm bg-white/5 px-4 py-2 rounded-lg border border-white/10 backdrop-blur-md">
              <ShieldCheck size={16} /> Kinematics Validated
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-auto lg:h-[600px]"
          >
            {/* Video Player */}
            <div className="lg:col-span-2 bg-[#050505] border border-white/10 rounded-3xl overflow-hidden relative flex items-center justify-center min-h-[300px] md:min-h-[400px]">
              <video 
                src="/prototype.mp4" 
                autoPlay loop muted playsInline
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute top-4 left-4 flex gap-2 items-center bg-black/80 px-3 py-1 rounded-full backdrop-blur-md border border-white/5">
                 <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                 <span className="text-[10px] text-white font-mono tracking-widest uppercase">Live Test Run</span>
              </div>
            </div>

            {/* Photo Transition */}
            <div className="lg:col-span-1 bg-[#050505] border border-white/10 rounded-3xl overflow-hidden relative min-h-[300px] md:min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={photoIndex}
                  src={prototypePhotos[photoIndex]}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                  alt="Prototype detail"
                />
              </AnimatePresence>
              <div className="absolute bottom-4 left-4 bg-black/80 px-3 py-1 rounded-md backdrop-blur-md border border-white/5">
                 <span className="text-[10px] text-white font-mono tracking-widest uppercase">Hardware Details</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- HARDWARE ARCHITECTURE --- */}
      <section className="py-24 px-6 md:px-24 relative z-10 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">Hardware Lineup</h2>
            <p className="text-neutral-500 max-w-2xl text-lg">Scalable, industrial platforms designed for maximum adaptability and robust performance.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="h-full">
              <div className="bg-[#050505] border border-white/10 h-full rounded-3xl p-8 md:p-12 flex flex-col hover:border-white/30 transition-all duration-500 group">
                <div className="mb-8">
                  <div className="text-white font-mono text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                    <Box size={16} /> Platform 01
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Multi-Purpose Chassis</h3>
                  <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
                    A highly adaptable, heavy-duty foundation engineered for versatility. Scales directly to your payload and terrain requirements for autonomous delivery, heavy-carry, or custom vehicular uses.
                  </p>
                </div>
                
                <div className="w-full bg-black border border-white/5 rounded-2xl mt-auto p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group-hover:border-white/20 transition-colors">
                  <Lock size={32} className="text-neutral-600 mb-4 group-hover:text-white transition-colors" />
                  <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
                    Design specifications, features, and capabilities are classified. <button onClick={scrollToContact} className="text-white font-bold hover:underline">Connect with us</button> for a private technical disclosure.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="h-full">
              <div className="bg-[#050505] border border-white/10 h-full rounded-3xl p-8 md:p-12 flex flex-col hover:border-white/30 transition-all duration-500 group">
                <div className="mb-8">
                  <div className="text-white font-mono text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                    <GitMerge size={16} /> Platform 02
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Next-Gen Humanoid</h3>
                  <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
                    Built directly upon our modular chassis, this bipedal platform introduces advanced upper-body kinematics, spatial awareness, and manipulation capabilities for unstructured environments.
                  </p>
                </div>
                
                <div className="w-full bg-black border border-white/5 rounded-2xl mt-auto p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group-hover:border-white/20 transition-colors">
                  <Lock size={32} className="text-neutral-600 mb-4 group-hover:text-white transition-colors" />
                  <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
                    Design specifications, features, and capabilities are classified. <button onClick={scrollToContact} className="text-white font-bold hover:underline">Connect with us</button> for a private technical disclosure.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- LEADERSHIP / TEAM SECTION --- */}
      <section className="py-24 px-6 md:px-24 relative z-10 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">Core Engineering</h2>
            <p className="text-neutral-500 max-w-2xl text-lg">The minds architecting the future of Trocatics.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <motion.div 
                key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="group p-8 rounded-3xl bg-[#050505] border border-white/10 hover:border-white/40 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-neutral-400 text-xs font-mono font-bold uppercase tracking-wider mb-8">{member.role}</p>
                
                <a 
                  href={member.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-neutral-600 hover:text-white transition-colors"
                >
                  LinkedIn <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- MINIMAL CONTACT SECTION --- */}
      <section id="contact-section" className="py-32 px-6 md:px-24 relative overflow-hidden z-10 bg-black border-t border-white/5">
        <div className="max-w-5xl mx-auto text-center relative z-20">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6">Let's Build.</h2>
          <p className="text-neutral-500 mb-16 text-lg max-w-2xl mx-auto font-light">
            Ready to discuss hardware specifications, partnerships, or investment opportunities? Reach out directly to our engineering team.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="mailto:info@zaidnaz.in" className="p-10 rounded-3xl bg-[#050505] border border-white/10 hover:bg-white hover:text-black transition-all duration-500 flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full bg-white/5 group-hover:bg-black/5 flex items-center justify-center mb-6 transition-colors">
                 <Mail size={24} className="text-white group-hover:text-black transition-colors" />
              </div>
              <div className="text-xs text-neutral-500 group-hover:text-black/50 font-mono tracking-widest uppercase mb-2 transition-colors">Email</div>
              <div className="text-lg font-bold text-white group-hover:text-black transition-colors">info@zaidnaz.in</div>
            </a>

            <a href="tel:+919535670776" className="p-10 rounded-3xl bg-[#050505] border border-white/10 hover:bg-white hover:text-black transition-all duration-500 flex flex-col items-center group">
              <div className="w-16 h-16 rounded-full bg-white/5 group-hover:bg-black/5 flex items-center justify-center mb-6 transition-colors">
                 <Phone size={24} className="text-white group-hover:text-black transition-colors" />
              </div>
              <div className="text-xs text-neutral-500 group-hover:text-black/50 font-mono tracking-widest uppercase mb-2 transition-colors">Direct Line</div>
              <div className="text-lg font-bold text-white group-hover:text-black transition-colors">+91 9535670776</div>
            </a>

            <div className="p-10 rounded-3xl bg-[#050505] border border-white/10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                 <MapPin size={24} className="text-white" />
              </div>
              <div className="text-xs text-neutral-500 font-mono tracking-widest uppercase mb-2">Headquarters</div>
              <div className="text-lg font-bold text-white">Atria IT</div>
              <div className="text-sm text-neutral-500 mt-1">Bengaluru, India</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-10 bg-black text-center text-neutral-600 text-xs font-mono uppercase tracking-widest border-t border-white/5 relative z-10 flex flex-col items-center gap-4">
        <Cpu size={24} className="text-neutral-800" />
        <p>© {new Date().getFullYear()} Trocatics Systems.</p>
      </footer>
    </main>
  );
}