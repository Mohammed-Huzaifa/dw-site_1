export type NavigationItem = {
  name: string;
  link: string;
  mobileLink: string;
};

export const navigationItems: NavigationItem[] = [
  {
    name: "Home",
    link: "#home",
    mobileLink: "#home-mobile"
  },
  {
    name: "About Us",
    link: "#about-us",
    mobileLink: "#about-us-mobile"
  },
  {
    name: "Solutions",
    link: "#solutions",
    mobileLink: "#solutions-mobile"
  },
  {
    name: "Credibility",
    link: "#why-us",
    mobileLink: "#why-us-mobile"
  },
  {
    name: "Contact",
    link: "#contact",
    mobileLink: "#contact"
  }
];
