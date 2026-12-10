export const site = {
  name: "Paints.lk",
  tagline: "Your Painting Partner",
  url: "https://paints.lk",
  phone: "+94 76 674 8648",
  phoneHref: "tel:+94766748648",
  whatsapp: "94766748648",
  facebook: "https://www.facebook.com/paints.lk/",
  company: "ASG Paints & Hardware",
};

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
