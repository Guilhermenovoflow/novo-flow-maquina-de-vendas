/* eslint-disable react/no-unknown-property */
import { Canvas } from '@react-three/fiber';

const Test3D = () => {
    return (
        <div className="w-full h-screen bg-black flex flex-col items-center justify-center">
            <h1 className="text-white text-4xl mb-8">3D TEST PAGE</h1>
            <div className="w-[500px] h-[500px] border border-white/20">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <mesh>
                        <boxGeometry args={[1, 1, 1]} />
                        <meshStandardMaterial color="hotpink" />
                    </mesh>
                </Canvas>
            </div>
            <p className="text-white mt-4">If you see a pink box, R3F is working.</p>
            <a href="/" className="text-primary mt-8 underline">Go back home</a>
        </div>
    );
};

export default Test3D;
