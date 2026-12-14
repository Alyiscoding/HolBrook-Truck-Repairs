import { DesktopHome } from "./home/desktop";
import { MobileHome } from "./home/mobile";
import { TabletHome } from "./home/tablet";

export default function Home() {
  return (
    <div id="top">
      <DesktopHome />
      <TabletHome />
      <MobileHome />
    </div>
  );
}
