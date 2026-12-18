import { useEffect, useRef, useState } from "react";
import { CakeDetailsGroupProps } from "./CakeDetailsGroup.type";
import SelectBtn from "./SelectBtn";
import Dropdown1 from "./Dropdown1";
import { useParams } from "react-router-dom";
import { DESIGN_CONT } from "../../shared/constants/constants";

const CakeDetailsGroup = (props: CakeDetailsGroupProps) => {
  const flavDDRefs = useRef<Array<HTMLElement | null>>([]);
  const sizeDDRefs = useRef<Array<HTMLElement | null>>([]);
  const designDDRefs = useRef<Array<HTMLElement | null>>([]);
  const flavOptionRefs = useRef<Array<HTMLElement | null>>([]);
  const sizeOptionRefs = useRef<Array<HTMLElement | null>>([]);
  const designOptionRefs = useRef<Array<HTMLElement | null>>([]);
  const [flavMenuToggle, setFlavMenuToggle] = useState<null | number>(null);
  const [sizeMenuToggle, setSizeMenuToggle] = useState<null | number>(null);
  const [designMenuToggle, setDesignMenuToggle] = useState<null | number>(null);
  const [activeFlavIndex, setActiveFlavIndex] = useState<
    Record<string, number>
  >({});
  const [activeSizeIndex, setActiveSizeIndex] = useState({});
  const [activeDesignIndex, setActiveDesignIndex] = useState({});
  const [showOrders, setShowOrders] = useState<boolean>(true);
  const [addDisplay, setAddDisplay] = useState<Array<string>>([]);
  const [slctdSize, setSlctdSize] = useState<any>();
  const [cardsActImgs, setCardsActImgs] = useState<
    Array<Record<string, string | number>>
  >([]);

  const flavorDetails = [
    {
      flav: "Vanilla Dream",
      p: "Moist vanilla cake paired with smooth vanilla buttercream.",
      add6: 0,
      add8: 12,
      add10: 0
    },
    {
      flav: "Red Velvet",
      p: "Rich red velvet cake with a creamy vanilla cream cheese frosting.",
      add6: 5,
      add8: 10,
      add10: 22
    },
    {
      flav: `Cookies & Cream`,
      p: "Choice of chocolate or vanilla cake with cookies & cream buttercream.",
      add6: 10,
      add8: 12,
      add10: 21
    },
    {
      flav: "Chocolate & Vanilla",
      p: "Decadent chocolate cake frosted with vanilla buttercream.",
      add6: 0,
      add8: 12,
      add10: 23
    },
    {
      flav: "Funfetti",
      p: "Funfetti cake with your choice of vanilla or strawberry buttercream.",
      add6: 0,
      add8: 12,
      add10: 20
    },
    {
      flav: "Strawberry Delight",
      p: "Strawberry cake layered with strawberry cream cheese frosting.",
      add6: 10,
      add8: 12,
      add10: 25
    },
    {
      flav: "Double Chocolate",
      p: "Chocolate cake filled with rich chocolate buttercream.",
      add6: 10,
      add8: 12,
      add10: 25
    },
    {
      flav: "Lemon Raspberry",
      p: "Lemon cake with raspberry compote and vanilla buttercream.",
      add6: 0,
      add8: 12,
      add10: 20
    },
    {
      flav: "Spiced Carrot",
      p: "Carrot cake with vanilla cream cheese frosting and a touch of dulce de leche.",
      add6: 10,
      add8: 12,
      add10: 25
    },
    {
      flav: "Almond Raspberry",
      p: "Almond cake with raspberry compote and almond butter cream",
      add6: 3,
      add8: 12,
      add10: 25
    },
    {
      flav: "Cookie Butter",
      p: "Cinnamon cake with Biscoff cream cheese frosting.",
      add6: 10,
      add8: 12,
      add10: 25
    },
    {
      flav: "Hazelnut Dream",
      p: "Vanilla or chocolate cake filled with Nutella ganache and dulce de leche",
      add6: 10,
      add8: 12,
      add10: 25
    },
    {
      flav: "Berries & Cream",
      p: "Vanilla cake layered with a mixed berry compote and vanilla buttercream",
      add6: 5,
      add8: 12,
      add10: 25
    },
    {
      flav: "Strawberry Shortcake",
      p: "Vanilla cake with strawberry compote and vanilla buttercream",
      add6: 7,
      add8: 13,
      add10: 25
    },
    {
      flav: "Chocolate Indulgence",
      p: "Chocolate cake filled with chocolate ganache and chocolate buttercream",
      add6: 0,
      add8: 14,
      add10: 25
    }
  ];

  const sizeOptions = ["6 Inch", "8 Inch", "10 Inch"];
  const designContent = DESIGN_CONT;
  const designOptions = designContent
    .filter((item) => !/(thumb|\d)/i.test(item.flav))
    .map((item) =>
      item.flav
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    );

  const { selectedOpt } = useParams();
  const dfltDesignOpt = designOptions.findIndex(
    (item) => item.toLowerCase() === selectedOpt
  );

  const modules = import.meta.glob(
    "/public/signaturecakes/design/*.{png,jpg,jpeg,svg}",
    {
      eager: true
    }
  );

  const imageUrls = Object.keys(modules).map((path) =>
    path.replace("/public", "")
  );

  const removeCake = (i: number) => {
    if (
      confirm("Are you sure you'd like to remove this cake from your order?")
    ) {
      props.setCakeDetails((prevState) => {
        return prevState
          .filter((item) => item && item.index !== i)
          .map((item, index) => ({ ...item, index: index })); // Decrement the index by 1 for all remaining items
      });

      props.setCakeOrderCountArr((prevState) => {
        return prevState
          .filter((_, index) => index !== i) // Remove the number at index 'i'
          .map((count, index) => (index >= i ? count - 1 : count)); // Decrement all numbers after index 'i'
      });
    }
  };

  const basePrc: Record<string, number> = {
    "6": 100,
    "8": 120,
    "10": 140
  };

  const getAddCost = () => {
    if (slctdSize) {
      // Extract only numbers from the string
      const sizeNum = slctdSize.replace(/\D/g, "");

      // Loop through flavor details to find additional cost
      const updatedDisplay = flavorDetails.map(
        (item: Record<string, string | number>) => {
          return `${item.flav} +$${item[`add${sizeNum}`]}`;
        }
      );
      setAddDisplay(updatedDisplay);
    } else {
      setAddDisplay([]);
    }
  };

  const getCakePrice = (i: number): number => {
    const cake = props.cakeDetails[i];
    if (!cake?.flavor || !cake?.size) return 0;
    const cakeSize = cake.size.replace(/\D/g, "");
    const basePrice = basePrc[cakeSize];

    //find details of selected flavor
    const flavInfo: Record<string, string | number> | undefined =
      flavorDetails.find(
        (item) => item.flav.toLowerCase() === cake.flavor.toLowerCase()
      );
    //depending on the selected size,get correct additional price

    const addCost = flavInfo![`add${cakeSize}`];
    // add additional to baseprice
    const preTax = +basePrice + +addCost;
    //add tax for final price
    const taxAmt = preTax * 0.01;
    const finalPrice: number = (preTax || 0) + (taxAmt || 0);

    return +finalPrice.toFixed(2);
  };
  const getErrors = () => {
    console.log(props.errObj);
    const hasErrors = props.errObj.some((item) => item.flavErr || item.sizeErr);
    console.log(hasErrors);
    return hasErrors;
  };

  const getCardImg = (i: number) => {
    if (!props.cakeDetails[i]) return;
    const currDes = props.cakeDetails[i].design;
    if (!currDes) return undefined;
    // Find the saved state for this specific card
    const savedCard = cardsActImgs.find((item) => item.card === i);

    // Use the clicked image ONLY if it exists AND matches the current design
    if (savedCard?.clicked && savedCard.design === currDes) {
      return String(savedCard.clicked).replace(/-[^-]*\.jpg$/, ".jpg");
    }

    // Otherwise, fall back to the default image for the current design

    return imageUrls.find((img) =>
      img.includes(currDes.replaceAll(" ", "_").toLowerCase())
    );
  };

  const getClickedImg = (img: string, i: number, thmbIdx: number) => {
    const fullImg = img.replace("_thumb", "");
    const currDes = props.cakeDetails[i].design;

    setCardsActImgs((prevState) => {
      const cardExists = prevState.some((item) => item.card === i);

      if (cardExists) {
        // Update only the matching card, keeping all other cards intact
        return prevState.map((item, i) =>
          item.card === i
            ? {
                ...item,
                clicked: fullImg,
                design: currDes,
                clickedIdx: thmbIdx
              }
            : item
        );
      }

      // Add a new entry if this card hasn't been clicked yet
      return [
        ...prevState,
        { card: i, clicked: fullImg, design: currDes, clickedIdx: thmbIdx }
      ];
    });
  };

  const actThumb = (cardIndex: number, thmbIdx: number) => {
    const isActive = cardsActImgs.some(
      (item) => item.card === cardIndex && item.clickedIdx === thmbIdx
    );
    return isActive ? "act-thumb" : "";
  };

  const getThumbImg = (i: number) => {
    const design = props.cakeDetails[i]?.design;
    if (!design) return null;

    const formattedDesign = design.replaceAll(" ", "_").toLowerCase();

    return imageUrls
      .filter((img) => img.includes(formattedDesign) && img.includes("thumb"))
      .map((img, thmbIdx) => (
        <img
          className={actThumb(i, thmbIdx)}
          onClick={() => {
            getClickedImg(img, i, thmbIdx);
          }}
          key={`${img}-${thmbIdx}`}
          src={img}
          alt={`${design} thumbnail`}
        />
      ));
  };

  useEffect(() => {
    const slctdDesString = selectedOpt!
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    props.setCakeDetails((prevState) => {
      if (prevState.length > 0) {
        return prevState;
      }

      return [...prevState, { index: 0, design: slctdDesString }];
    });
  }, []);

  useEffect(() => {
    setActiveDesignIndex(dfltDesignOpt);
  }, []);

  useEffect(() => {
    !showOrders && setShowOrders(!showOrders);
  }, [props.cakeOrderCountArr]);

  useEffect(() => {
    getAddCost();
  }, [slctdSize]);

  useEffect(() => {
    props.cakeDetails.map((_, i: number) => {
      setSlctdSize(props.cakeDetails[i]?.size);
    });

    setCardsActImgs((prevCards) =>
      props.cakeDetails.map((item, cardIdx) => {
        const existingCard = prevCards.find(
          (tmbDetails) => tmbDetails.card === cardIdx
        );

        // 1. Existing card & design hasn't changed -> keep its current state
        if (
          existingCard &&
          String(existingCard.design).toLowerCase() ===
            item.design.toLowerCase()
        ) {
          return existingCard;
        }

        // 2. Page load, design changed, OR new card added -> default clickedIdx to 0
        return {
          card: cardIdx,
          clicked: "",
          design: item.design,
          clickedIdx: 0
        };
      })
    );
  }, [props.cakeDetails]);

  return (
    <div className={showOrders ? "cake-orders mb-6" : "cake-orders mb-120"}>
      {props.cakeOrderCountArr.length > 1 && (
        <div className={getErrors() ? "heading-box errs" : "heading-box"}>
          {/* <h3>Cake Order</h3> */}
          <div className="order-summary">
            <p>
              Your order has{" "}
              <span>
                <strong>{props.cakeOrderCountArr.length}</strong>
              </span>{" "}
              cakes
            </p>
            <span
              className={`ord-exp ${showOrders ? "rotate-up" : "rotate-down"}`}
              title={`${showOrders ? "Collapse" : "Expand"}`}
              onClick={() => {
                setShowOrders(!showOrders);
              }}
            >
              &#8249;
            </span>
          </div>
        </div>
      )}
      {showOrders &&
        props.cakeOrderCountArr.map((_, i) => (
          <div
            className="cake-details-container"
            key={props.cakeDetails[i]?.index || i}
          >
            {(props.cakeDetails?.length &&
              props.cakeDetails[i]?.design &&
              props.cakeDetails[i]?.flavor &&
              props.cakeDetails[i]?.size) ||
            props.cakeOrderCountArr?.length > 1 ? (
              <>
                <div
                  key={props.cakeDetails[i]?.index || i}
                  className={
                    getErrors() &&
                    i === props.cakeDetails[props.cakeDetails.length - 1].index
                      ? "cake-heading errs"
                      : "cake-heading"
                  }
                >
                  <h4>{`Cake ${i + 1}`}</h4>

                  <div
                    className="edit-box"
                    onClick={() => {
                      props.editIconIndex === i
                        ? props.setEditIconIndex(
                            +props.cakeDetails[props.cakeDetails.length - 1]
                              .index + 1
                          )
                        : props.setEditIconIndex(i);
                    }}
                  >
                    <div className="price-box">
                      {props.cakeDetails.length && (
                        <span>{`$${getCakePrice(i)}`}</span>
                      )}
                    </div>
                    <div className="edit-group">
                      <span
                        title="Edit"
                        className="icon-pencil edit-btn"
                      ></span>
                      <span
                        className={`cake-expand ${
                          i === props.editIconIndex
                            ? "rotate-up"
                            : "rotate-down"
                        }
                    `}
                      >
                        &#8249;
                      </span>
                    </div>
                    {props.cakeOrderCountArr.length > 1 && (
                      <span
                        title="Delete"
                        className="icon-bin dlt-btn"
                        onClick={() => {
                          removeCake(i);
                        }}
                      ></span>
                    )}
                  </div>
                </div>
                {!(i === props.editIconIndex) && (
                  <div className="cake-summary">
                    <div className="details-box">
                      {props.cakeDetails[i]?.design ? (
                        <p>
                          <span>
                            <strong>Design:</strong>{" "}
                          </span>
                          {`${props.cakeDetails[i]?.design}`}
                        </p>
                      ) : (
                        ""
                      )}
                      {props.cakeDetails[i]?.flavor ? (
                        <p>
                          <span>
                            <strong>Flavor:</strong>{" "}
                          </span>
                          {`${props.cakeDetails[i]?.flavor}`}
                        </p>
                      ) : (
                        ""
                      )}
                      {props.cakeDetails[i]?.size ? (
                        <p>
                          <span>
                            <strong>Size: </strong>
                          </span>
                          {`${props.cakeDetails[i]?.size}`}
                        </p>
                      ) : (
                        ""
                      )}

                      {props.cakeDetails[i]?.inscription ? (
                        <p>
                          <span>
                            <strong>Inscription: </strong>
                          </span>
                          {props.cakeDetails[i]?.inscription &&
                            `${props.cakeDetails[i]?.inscription}`}
                        </p>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p></p>
            )}

            {i === props.editIconIndex && (
              <div className="order-card">
                <div className="ord-crd-gal">
                  <img src={getCardImg(i)}></img>
                  <div className="sig-thumbs">{getThumbImg(i)}</div>
                </div>
                <div className="cake-details" key={`details-${i}`}>
                  <div className="design-box">
                    <SelectBtn
                      err={props.errObj}
                      cakeDetails={props.cakeDetails}
                      refs={props.designSelectRefs}
                      index={i}
                      menuToggle={designMenuToggle}
                      setMenuToggle={setDesignMenuToggle}
                      defaultVal={"Cake Design*"}
                    />
                    <p
                      className={
                        props.cakeDetails[i]?.design
                          ? "dd-label"
                          : " dd-label dd-label-hidden"
                      }
                    >
                      {"Cake Design*"}
                    </p>

                    {designMenuToggle === i && (
                      <>
                        <Dropdown1
                          index={i}
                          selectRefs={props.designSelectRefs}
                          ddRefs={designDDRefs}
                          menuToggle={designMenuToggle}
                          setMenuToggle={setDesignMenuToggle}
                          menuOptions={designOptions}
                          activeIndex={activeDesignIndex}
                          setActiveIndex={setActiveDesignIndex}
                          optionRefs={designOptionRefs}
                          ddClass={"sig-design"}
                          setCakeDetails={props.setCakeDetails}
                          cakeDetails={props.cakeDetails}
                        />
                      </>
                    )}
                  </div>
                  <div className="size-box" key={`sizebox-${i}`}>
                    <SelectBtn
                      err={props.errObj}
                      cakeDetails={props.cakeDetails}
                      refs={props.sizeSelectRefs}
                      index={i}
                      menuToggle={sizeMenuToggle}
                      setMenuToggle={setSizeMenuToggle}
                      defaultVal={"Cake Size*"}
                    />

                    {props.errObj.length && props.errObj[i]?.sizeErr ? (
                      <div className="error-group">
                        <p className="msg">{"Please select your cake size"}</p>
                      </div>
                    ) : (
                      <p
                        className={
                          props.cakeDetails[i]?.size
                            ? "dd-label"
                            : " dd-label dd-label-hidden"
                        }
                      >
                        {"Cake Size*"}
                      </p>
                    )}

                    {sizeMenuToggle === i && (
                      <>
                        <Dropdown1
                          index={i}
                          selectRefs={props.sizeSelectRefs}
                          ddRefs={sizeDDRefs}
                          menuToggle={sizeMenuToggle}
                          setMenuToggle={setSizeMenuToggle}
                          menuOptions={sizeOptions}
                          activeIndex={activeSizeIndex}
                          setActiveIndex={setActiveSizeIndex}
                          optionRefs={sizeOptionRefs}
                          ddClass={"sig-size"}
                          setCakeDetails={props.setCakeDetails}
                          cakeDetails={props.cakeDetails}
                        />
                      </>
                    )}
                  </div>

                  <div
                    className={
                      props.cakeDetails[i]?.size
                        ? `flav-box`
                        : `flav-box dis-flav`
                    }
                    key={`flavbox-${i}`}
                  >
                    <SelectBtn
                      err={props.errObj}
                      cakeDetails={props.cakeDetails}
                      refs={props.flavSelectRefs}
                      index={i}
                      menuToggle={flavMenuToggle}
                      setMenuToggle={setFlavMenuToggle}
                      defaultVal={"Cake Flavor*"}
                    />

                    {props.errObj.length && props.errObj[i]?.flavErr ? (
                      <div className="error-group">
                        <p className="msg">
                          {"Please select your cake flavor"}
                        </p>
                      </div>
                    ) : (
                      <p
                        className={
                          props.cakeDetails[i]?.flavor
                            ? "dd-label"
                            : " dd-label dd-label-hidden"
                        }
                      >
                        {"Cake Flavor*"}
                      </p>
                    )}

                    {flavMenuToggle === i && (
                      <>
                        <Dropdown1
                          index={i}
                          selectRefs={props.flavSelectRefs}
                          ddRefs={flavDDRefs}
                          menuToggle={flavMenuToggle}
                          setMenuToggle={setFlavMenuToggle}
                          menuOptions={addDisplay}
                          activeIndex={activeFlavIndex}
                          setActiveIndex={setActiveFlavIndex}
                          optionRefs={flavOptionRefs}
                          ddClass={"sig-flavor"}
                          setCakeDetails={props.setCakeDetails}
                          cakeDetails={props.cakeDetails}
                        />
                      </>
                    )}
                  </div>

                  <div className="input-label-box inscription-label">
                    <input
                      type="text"
                      className={"form-input form-input--inscription"}
                      placeholder={"Cake Inscription"}
                      value={props.cakeDetails[i]?.inscription}
                      id="inscription"
                      onChange={(e) => {
                        props.setCakeDetails((prevState) => {
                          const updatedDetails = prevState.map(
                            (item, index) => {
                              if (index === i) {
                                // Update the existing item
                                return { ...item, inscription: e.target.value };
                              } else {
                                // Return item as is
                                return item;
                              }
                            }
                          );

                          // Add a new item if it doesn't exist
                          if (
                            !updatedDetails.find((item) => item.index === i)
                          ) {
                            updatedDetails.push({
                              index: i,
                              inscription: e.target.value
                            });
                          }

                          return updatedDetails;
                        });
                      }}
                      required
                    />

                    <label htmlFor="inscription" className="form-label">
                      Cake Inscription
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
    </div>
  );
};

export default CakeDetailsGroup;
