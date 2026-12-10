import { Ref, useContext, useEffect } from "react";
import { SignatureProps } from "./SignatureProps.type";

import MenuContext from "../../context/HamburgerMenuContext";
import HamburgerMenu from "../HamburgerMenu/HamburgerMenu";
import Header from "../Header/Header";
import "./signature.css";
import SignatureContent from "../SignatureContent/SignatureContent";
import Footer from "../Footer/Footer";
import StickyDiv from "../StickyDiv/StickyDiv";
import { GlobalLoadingContext } from "../../context/GlobalLoadingContext";

const Signature = (props: SignatureProps) => {
  const globalContext = useContext(GlobalLoadingContext);
  if (!globalContext) {
    return;
  }

  const sigRef: Ref<HTMLElement | any> = globalContext.containerRef;

  //sticky div content
  const bcrumbData = [
    { url: "/", linkText: "Home" },
    { url: "", linkText: "Signature cakes" },
    { url: "", linkText: "" }
  ];

  const txtPanelData = {
    h2: "Signature",
    h1: "cakes",
    p: "A collection of our pre-designed cakes available in many flavors and sizes."
  };

  useEffect(() => {
    props.setMenuFade({
      BGClass: ""
    });
  }, [location.pathname]);

  return (
    <section className="home-container" ref={sigRef}>
      <MenuContext.Provider
        value={{
          BGClass: props.menuFade.BGClass
        }}
      >
        <Header setMenuFade={props.setMenuFade} />
        <HamburgerMenu setMenuFade={props.setMenuFade} />
      </MenuContext.Provider>
      <div className={`signature-content`}>
        <StickyDiv bcrumbData={bcrumbData} txtPanelData={txtPanelData} />
        <SignatureContent />
      </div>
      <Footer />
    </section>
  );
};

export default Signature;
