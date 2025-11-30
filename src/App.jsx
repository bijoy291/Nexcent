import Client from "./Client";
import Bottom from "./Components/Bottom";
import Caring from "./Components/Caring";
import Header from "./Components/Header";
import Helping from "./Helping";
import Hero from "./Hero";
import HowLike from "./HowLike";
import Manage from "./Manage";
import Tesla from "./Tesla";
import Unseen from "./Unseen";

function Nexcent() {
  return (
    <div className="w-300 m-auto">
      <Header />
      <Hero />
      <Client />
      <Manage />
      <Unseen />
      <Helping />
      <HowLike />
      <Tesla />
      <Caring />
      <Bottom />
    </div>
  );
}
export default Nexcent;
