import { useDrawerStore } from "@/stores/drawerStore";

export function Contact() {
  const { open: openDrawer } = useDrawerStore();
    const handleConnectClick = () => {
      console.log('🎯 Opening contact drawer from home section');
      openDrawer();
    };
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center gap-4">
      <h3 className="font-heading text-lg [@media(min-width:414px)]:text-xl mb-3 text-[#f2f2f2]">Start your project</h3>
      
      <div className="text-[#f2f2f2] text-xl font-light">
        ✧
      </div>
      
      <div className="mt-4">
        <button 
          onClick={handleConnectClick}
          className="w-full px-6 py-2 border border-[#353739] rounded-full font-heading text-sm text-[#f2f2f2] hover:border-[#555759] transition-colors duration-300 cursor-pointer hover:opacity-80"
        >
          Send Inquiry
        </button>
      </div>
    </div>
  );
}