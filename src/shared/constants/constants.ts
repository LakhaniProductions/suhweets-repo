export const PHONE_NUMBER = "(703) 334-6259";
export const RUSH_CUTOFF = 14;
// const designImages = Object.values(
//   import.meta.glob("../../img/signaturecakes/design/*.{png,jpg,jpeg}", {
//     eager: true,
//     as: "url"
//   })
// );

const modules = import.meta.glob(
  "/public/signaturecakes/design/*.{png,jpg,jpeg,svg}",
  {
    eager: true
  }
);

const imageUrls = Object.keys(modules).map((path) =>
  path.replace("/public", "")
);
const desc = imageUrls.map((item) => {
  const imgTitle = item.split("/").pop();
  const designTitle = imgTitle!
    .replace(/_[^_]*$/, "") // Removes the last "_" and everything after it
    .replace(/_/g, " "); // Replaces all remaining "_" with a space
  return { flav: designTitle, lsImg: item };
});

export const DESIGN_CONT = desc;
