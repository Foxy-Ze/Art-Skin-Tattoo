import Spline from '@splinetool/react-spline';

export default function Canvas3D() {
  return (
    // 'inset-0' and 'w-full' force it to cover the entire screen and track the mouse globally.
    // 'z-0' keeps it behind your buttons.
    <div className="absolute inset-0 w-full h-screen pointer-events-auto z-0 flex items-center justify-end">
      
      <Spline 
        scene="https://prod.spline.design/ZvZUj3qlD5h8Wg-j/scene.splinecode" 
        className="w-full h-full"
      />
      
      {/* Gradient to blend the canvas into the background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-studio-black)] via-transparent to-[var(--color-studio-black)] pointer-events-none opacity-80" />
    </div>
  );
}