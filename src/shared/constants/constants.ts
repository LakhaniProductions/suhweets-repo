export const PHONE_NUMBER = "(703) 334-6259";
export const RUSH_CUTOFF = 14;

const sigModules = import.meta.glob(
  `/public/signaturecakes/design/*.{png,jpg,jpeg,svg}`,
  {
    eager: true
  }
);

const ccModules = import.meta.glob(`/public/cupcakes/*.{png,jpg,jpeg,svg}`, {
  eager: true
});

const getContentFromImgs = (modules: Record<string, unknown>) => {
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
  return desc;
};

export const DESIGN_CONT = getContentFromImgs(sigModules);
export const CC_CONT = getContentFromImgs(ccModules);
