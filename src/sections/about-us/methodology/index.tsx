import { LockIcon } from "@/components/icons/methodology/lock-icon";
import { InfinityIcon } from "@/components/icons/methodology/infinity-icon";
import { StatsIcon } from "@/components/icons/methodology/stats-icon";
import { PuzzleIcon } from "@/components/icons/methodology/puzzle-icon";
import { DropletIcon } from "@/components/icons/methodology/droplet-icon";
import { KeyIcon } from "@/components/icons/methodology/key-icon";
// import { useDrawerStore } from "@/stores/drawerStore";

export function Methodology() {
  // const { open: openDrawer } = useDrawerStore();

  // const handleRequestChannelClick = () => {
  //   console.log('🎯 Opening contact drawer from methodology section');
  //   openDrawer();
  // };

  return (
    <div className="w-full h-full text-[#f2f2f2] flex flex-col">
      <h3 className="font-heading text-xl mb-2">Delivery Ethos</h3>
      <p className="font-body text-sm text-[#b3b3b3] mb-7">
        The six unwavering principles that govern every AI Coworker we engineer
      </p>
      
      {/* 2x3 Grid for < 353px, 3x2 Grid for >= 353px */}
      <div className="grid grid-cols-2 [@media(min-width:353px)]:grid-cols-3 gap-4 mb-4 flex-1 content-center">
        {/* First Row */}
        <div className="flex flex-col items-center justify-center gap-2 w-full h-22 border border-[#353739] rounded-2xl hover:border-[#555759] transition-colors duration-300">
          <LockIcon className="w-9 h-9" />
          <span className="font-body text-sm text-[#b3b3b3] font-light">Secure</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 w-full h-22 border border-[#353739] rounded-2xl hover:border-[#555759] transition-colors duration-300">
          <InfinityIcon className="w-9 h-9" />
          <span className="font-body text-sm text-[#b3b3b3] font-light">Iterative</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 w-full h-22 border border-[#353739] rounded-xl hover:border-[#555759] transition-colors duration-300">
          <StatsIcon className="w-9 h-9" />
          <span className="font-body text-sm text-[#b3b3b3] font-light">Quantifiable</span>
        </div>
        
        {/* Second Row */}
        <div className="flex flex-col items-center justify-center gap-2 w-full h-22 border border-[#353739] rounded-2xl hover:border-[#555759] transition-colors duration-300">
          <PuzzleIcon className="w-9 h-9" />
          <span className="font-body text-sm text-[#b3b3b3] font-light">Adaptibility</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 w-full h-22 border border-[#353739] rounded-2xl hover:border-[#555759] transition-colors duration-300">
          <DropletIcon className="w-9 h-9" />
          <span className="font-body text-sm text-[#b3b3b3] font-light">Transparency</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 w-full h-22 border border-[#353739] rounded-2xl hover:border-[#555759] transition-colors duration-300">
          <KeyIcon className="w-9 h-9" />
          <span className="font-body text-sm text-[#b3b3b3] font-light">Ownership</span>
        </div>
      </div>
      
      {/* Request Channel Button */}
      <div className="mt-4">
        <button 
          onClick={() => window.location.href = 'https://app.digiworks.ai/signin'}
          className="w-full px-6 py-2 border border-[#353739] rounded-full font-heading text-sm text-[#f2f2f2] hover:border-[#555759] transition-colors duration-300 cursor-pointer hover:opacity-80"
        >
          Build Your Agent
        </button>
      </div>
    </div>
  );
}
