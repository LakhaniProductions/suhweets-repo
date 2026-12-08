const FlavorsContent = () => {
  const flavorsContent = [
    {
      flav: "Vanilla Dream",
      p: "Moist vanilla cake paired with smooth vanilla buttercream."
    },
    {
      flav: "Red Velvet",
      p: "Rich red velvet cake with a creamy vanilla cream cheese frosting."
    },
    {
      flav: `Cookies & Cream`,
      p: "Choice of chocolate or vanilla cake with cookies & cream buttercream."
    },
    {
      flav: "Chocolate & Vanilla",
      p: "Decadent chocolate cake frosted with vanilla buttercream."
    },
    {
      flav: "Funfetti",
      p: "Funfetti cake with your choice of vanilla or strawberry buttercream."
    },
    {
      flav: "Strawberry Delight",
      p: "Strawberry cake layered with strawberry cream cheese frosting."
    },
    {
      flav: "Double Chocolate",
      p: "Chocolate cake filled with rich chocolate buttercream."
    },
    {
      flav: "lemon raspberry",
      p: "Lemon cake with raspberry compote and vanilla buttercream."
    },
    {
      flav: "Spiced Carrot",
      p: "Carrot cake with vanilla cream cheese frosting and a touch of dulce de leche."
    },
    {
      flav: "Almond Raspberry",
      p: "Almond cake with raspberry compote and almond butter cream"
    },
    {
      flav: "Cookie Butter",
      p: "Cinnamon cake with Biscoff cream cheese frosting."
    },
    {
      flav: "Hazelnut Dream",
      p: "Vanilla or chocolate cake filled with Nutella ganache and dulce de leche"
    },
    {
      flav: "Berries & Cream",
      p: "Vanilla cake layered with a mixed berry compote and vanilla buttercream"
    },
    {
      flav: "Strawberry Shortcake",
      p: "Vanilla cake with strawberry compote and vanilla buttercream"
    },
    {
      flav: "Chocolate Indulgence",
      p: "Chocolate cake filled with chocolate ganache and chocolate buttercream"
    }
  ];

  return (
    <>
      <div className="flavors-container">
        <div className="flavors-box">
          {flavorsContent
            .sort((a, b) => {
              if (a.flav < b.flav) {
                return -1;
              }
              if (a.flav > b.flav) {
                return 1;
              }
              return 0;
            })

            .map((item, i) => (
              <div className="flavor-card" key={i}>
                <div className="flavor-info-box">
                  <h3>{item.flav}</h3>
                  <p>{item.p}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default FlavorsContent;
