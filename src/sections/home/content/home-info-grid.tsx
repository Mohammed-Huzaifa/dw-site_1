import { ArrowButton } from "@/components/ui/arrow-button";
import { useDrawerStore } from "@/stores/drawerStore";

export function HomeInfoGrid() {
  const { open: openDrawer } = useDrawerStore();
  const handleConnectClick = () => {
    console.log('🎯 Opening contact drawer from home section');
    openDrawer();
  };

  return (
    <div className="grid grid-cols-2 gap-4 px-20 justify-center items-center">
      {/* Right column */}
      <div className="flex items-center justify-center order-2">
        <p className="font-body font-light text-[18px] text-[#FBFAF5] leading-relaxed text-left">
          Deploy specialized AI Coworkers that <br/>integrate seamlessly to launch and scale <br/> intelligent automation enterprise-wide.
        </p>
      </div>
      
      {/*Left column */}
      <div className="flex flex-col items-center justify-start w-[85%]">
          <ArrowButton onClick={handleConnectClick}>Let's Connect</ArrowButton>
        </div>
    </div>
  );
}