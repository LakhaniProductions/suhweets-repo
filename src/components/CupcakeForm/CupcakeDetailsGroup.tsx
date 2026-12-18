import { CakeDetailsGroupProps } from "../SignatureForm/CakeDetailsGroup.type";
import SelectBtn from "../SignatureForm/SelectBtn";
import Dropdown1 from "../SignatureForm/Dropdown1";
import React, { useEffect, useRef, useState } from "react";
import { CC_CONT } from "../../shared/constants/constants";
import { useParams } from "react-router-dom";

const CupcakeDetailsGroup = (props: CakeDetailsGroupProps) => {
  const { selectedOpt } = useParams();
  const cupcakeContent = CC_CONT;

  const modules = import.meta.glob("/public/cupcakes/*.{png,jpg,jpeg,svg}", {
    eager: true
  });

  const imageUrls = Object.keys(modules).map((path) =>
    path.replace("/public", "")
  );

  const flavDDRefs = useRef<Array<HTMLElement | null>>([]);
  const qtyDDRefs = useRef<Array<HTMLElement | null>>([]);
  const flavOptionRefs = useRef<Array<HTMLElement | null>>([]);
  const qtyOptionRefs = useRef<Array<HTMLElement | null>>([]);
  const [flavMenuToggle, setFlavMenuToggle] = useState<null | number>(null);
  const [qtyMenuToggle, setQtyMenuToggle] = useState<null | number>(null);
  const [activeFlavIndex, setActiveFlavIndex] = useState<
    Record<string, number>
  >({});
  const [activeQtyIndex, setActiveQtyIndex] = useState<Record<string, number>>(
    {}
  );

  const [showOrders, setShowOrders] = useState<boolean>(true);
  //delete

  const cakeFlavors = cupcakeContent
    .filter((item) => !item.flav.includes("square"))
    .map((item) => {
      return item.flav
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());
    });

  const count = 10;
  const qtOpts = Array.from({ length: count }, (_, i) => `${i + 1} Dozen`);

  const getCardImg = (i: number) => {
    if (!props.cakeDetails[i]?.flavor) return "";

    const ttlMatch = props.cakeDetails[i].flavor
      .replaceAll(" ", "_")
      .toLowerCase();
    return (
      imageUrls.find(
        (item) => item.includes(ttlMatch) && item.includes("square")
      ) || ""
    );
  };

  const removeCake = (i: number) => {
    if (
      confirm(
        "Are you sure you would like to remove this cake from your order?"
      )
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

  const getCakePrice = (i: number) => {
    if (!props.cakeDetails[i].quantity) return;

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

    let cost;
    const numOfDz = Number(
      props.cakeDetails[i]?.quantity?.match(/\d+/)?.[0] || 0
    );
    classic.includes(props.cakeDetails[i].flavor.toLowerCase())
      ? (cost = 54)
      : (cost = 60);

    const preTax = numOfDz * cost;
    const taxAmt = preTax * 0.01;
    const total = preTax + taxAmt;

    return total;
  };
  const getErrors = () => {
    const hasErrors = props.errObj.some(
      (item) => item.flavErr || item.quantityErr || item.minErr
    );
    return hasErrors;
  };

  const getQtyErr = (i: number) => {
    const currentErr = props.errObj[i];
    if (!currentErr) return null;

    if (currentErr.quantityErr) {
      return (
        <div className="error-group">
          <p className="msg">Please select quantity needed</p>
        </div>
      );
    }

    if (currentErr.minErr) {
      return (
        <div className="error-group">
          <p className="msg">
            2 dozen minimum—add another dozen in a different flavor, or change
            this one to 2+ dozen
          </p>
        </div>
      );
    }

    return null;
  };
  useEffect(() => {
    const slctdFlavString = selectedOpt!
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    props.setCakeDetails((prevState) => {
      if (prevState.length > 0) {
        return prevState;
      }

      return [...prevState, { index: 0, flavor: slctdFlavString }];
    });
  }, []);

  return (
    <div className={showOrders ? "cake-orders mb-6" : "cake-orders mb-120"}>
      {props.cakeOrderCountArr.length > 1 && (
        <div className={getErrors() ? "heading-box errs" : "heading-box"}>
          <h3>Cupcake Order</h3>
          <div className="order-summary">
            <p>
              Your order has{" "}
              <span>
                <strong>{props.cakeOrderCountArr.length}</strong>
              </span>{" "}
              cupcakes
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
          <React.Fragment key={props.cakeDetails[i]?.index || i}>
            {(props.cakeDetails?.length &&
              props.cakeDetails[i]?.flavor &&
              props.cakeDetails[i]?.quantity) ||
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
                  <h4>{`Cupcake ${i + 1}`}</h4>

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
                      {getCakePrice(i) && <span>{`$${getCakePrice(i)}`}</span>}
                    </div>
                    <span title="Edit" className="icon-pencil edit-btn"></span>
                    <span
                      className={`cake-expand ${
                        i === props.editIconIndex ? "rotate-up" : "rotate-down"
                      }
                    `}
                    >
                      &#8249;
                    </span>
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
                      {props.cakeDetails[i]?.quantity ? (
                        <p>
                          <span>
                            <strong>Quantity: </strong>
                          </span>
                          {`${props.cakeDetails[i]?.quantity}`}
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
              <div className="order-card cupC">
                <div className="ord-crd-gal">
                  <img src={getCardImg(i)}></img>
                </div>
                <div className="cc-cake-details" key={`details-${i}`}>
                  <div className="cc-flav-box" key={`flavbox-${i}`}>
                    <>
                      <div className="cc-flav-slct">
                        <SelectBtn
                          err={props.errObj}
                          cakeDetails={props.cakeDetails}
                          refs={props.flavSelectRefs}
                          menuToggle={flavMenuToggle}
                          setMenuToggle={setFlavMenuToggle}
                          defaultVal={"Cupcake Flavor*"}
                          index={i}
                        />

                        <p
                          className={
                            props.cakeDetails[i]?.flavor
                              ? "dd-label"
                              : " dd-label dd-label-hidden"
                          }
                        >
                          {"Cupcake Flavor*"}
                        </p>
                      </div>

                      {flavMenuToggle === i && (
                        <>
                          <Dropdown1
                            selectRefs={props.flavSelectRefs}
                            ddRefs={flavDDRefs}
                            menuToggle={flavMenuToggle}
                            setMenuToggle={setFlavMenuToggle}
                            menuOptions={cakeFlavors}
                            activeIndex={activeFlavIndex}
                            setActiveIndex={setActiveFlavIndex}
                            optionRefs={flavOptionRefs}
                            ddClass={"cc-flavor"}
                            setCakeDetails={props.setCakeDetails}
                            cakeDetails={props.cakeDetails}
                            index={i}
                          />
                        </>
                      )}
                    </>
                  </div>

                  <div className="cc-qt-box">
                    <SelectBtn
                      err={props.errObj}
                      cakeDetails={props.cakeDetails}
                      refs={props.quantitySelectRefs}
                      menuToggle={qtyMenuToggle}
                      setMenuToggle={setQtyMenuToggle}
                      defaultVal={"Quantity Needed *"}
                      index={i}
                    />
                    {props.errObj.length ? (
                      // <div className="error-group">
                      //   <p className="msg">{"Please select quantity needed"}</p>
                      // </div>
                      getQtyErr(i)
                    ) : (
                      <p
                        className={
                          props.cakeDetails[i]?.quantity
                            ? "dd-label"
                            : " dd-label dd-label-hidden"
                        }
                      >
                        {"Cupcake Flavor*"}
                      </p>
                    )}

                    {qtyMenuToggle === i && (
                      <>
                        <Dropdown1
                          selectRefs={props.quantitySelectRefs}
                          ddRefs={qtyDDRefs}
                          menuToggle={qtyMenuToggle}
                          setMenuToggle={setQtyMenuToggle}
                          menuOptions={qtOpts}
                          activeIndex={activeQtyIndex}
                          setActiveIndex={setActiveQtyIndex}
                          optionRefs={qtyOptionRefs}
                          ddClass={"cc-quantity"}
                          setCakeDetails={props.setCakeDetails}
                          cakeDetails={props.cakeDetails}
                          index={i}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
    </div>
  );
};

export default CupcakeDetailsGroup;
