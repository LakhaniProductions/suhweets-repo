import { useEffect, useState } from "react";

import { Link, useLocation } from "react-router-dom";
import { CC_CONT, DESIGN_CONT } from "../../shared/constants/constants";

const SignatureContent = () => {
  const location = useLocation();

  const signatureContent = DESIGN_CONT;
  const cupcakeContent = CC_CONT;
  console.log(cupcakeContent);
  const classic = [
    "vanilla",
    "funfetti vanilla",
    "chocolate",
    "chocolate vanilla",
    "almond raspberry",
    "cookies & cream",
    "red velvet",
    "chocolate peanut butter",
    "pumpkin caramel",
    "strawberry & cream"
  ];

  const [txtPanelContent, setTxtPanelContent] = useState<Record<string, any>>();

  useEffect(() => {
    location.pathname === "/cupcakes"
      ? setTxtPanelContent({
          p: "An assorment of delectable flavors to choose from ",
          h1: "cupcakes",
          h2: "our"
        })
      : setTxtPanelContent({
          p: "from ",
          h1: "$100"
        });
  }, [location]);

  return (
    <>
      {
        <div className="signature-cakes-container">
          {location.pathname.includes("/cupcakes") && (
            <div className={`flavors-box `}>
              {cupcakeContent
                .filter((item) => !item.flav.includes("square"))
                .sort((a, b) => {
                  if (a.flav < b.flav) {
                    return -1;
                  }
                  if (a.flav > b.flav) {
                    return 1;
                  }
                  return 0;
                })
                .map((item: Record<string, any>) => (
                  <Link to={`/cupcake-form/${item.flav.replaceAll(" ", "-")}`}>
                    <div className="cake-detail-card">
                      <img src={item.lsImg} alt="" />
                      <div className="cake-info-box cupcake">
                        <div className="cake-heading-box">
                          <h3>{item.flav}</h3>
                        </div>
                        <div className="cc-prc-box">
                          {classic.includes(item.flav) ? (
                            <p>$54</p>
                          ) : (
                            <p>$60</p>
                          )}
                          <span>/dozen</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          )}
          {location.pathname.includes("/signature-cakes") && (
            <div className="flavors-box">
              {signatureContent
                .filter(
                  (item: Record<string, any>) => !/(thumb|\d)/i.test(item.flav)
                )
                .sort((a, b) => {
                  if (a.flav < b.flav) {
                    return -1;
                  }
                  if (a.flav > b.flav) {
                    return 1;
                  }
                  return 0;
                })
                .map((item: Record<string, any>) => (
                  <Link to={`/signature-form/${item.flav.replace(" ", "-")}`}>
                    <div className="cake-detail-card">
                      <img src={item.lsImg} alt="" />
                      <div className="cake-info-box">
                        <h3>{item.flav.replace("-", " ").split("-")[0]}</h3>

                        <div className="add-info">
                          <p>{txtPanelContent?.p}</p>

                          {
                            <h4 className="cake-price">
                              {txtPanelContent?.h1}
                            </h4>
                          }
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          )}
        </div>
      }
    </>
  );
};

export default SignatureContent;
