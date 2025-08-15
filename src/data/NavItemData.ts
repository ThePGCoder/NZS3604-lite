export const navItemData: NavItemProps[] = [
  {
    title: "Home",
    icon: "ri:home-fill",
    link: "/home",
  },
  
  {
    title: "How To Use",
    icon: "ri:question-fill",
    link: "/how-to-use",
  },
  {
    title: "Calculators",
    icon: "mdi:calculator",

    dropdown: true,
    subMenu: [
      {
        title: "Lintel",
        icon: "f7:arrow-left-right-square-fill",
        link: "/calculators/lintel",
      },
      
    ],
  },
  {
    title: "Contact Me",
    icon: "ri:mail-fill",
    link: "/contact-me",
  },
];
