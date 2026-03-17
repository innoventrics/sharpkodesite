export const headerMenuItems = [
  {
    text: 'Home',
    link: '/',
  },
  {
    text: 'About',
    link: null,
    dropdownMenu: [
      { text: 'About Us', link: '/about' },
      { text: 'Why Choose Us', link: '/about/why-choose-us' },
     // { text: 'Management Message', link: '/about/management-message' },
     // { text: 'Our Team', link: '/about/our-team' },
     // { text: 'Single Team', link: '/about/our-team/web-dev' },
     // { text: 'Single Member', link: '/about/our-team/web-dev/john-doe' },
     // { text: 'Life at Sharpkode', link: '/about/gallery' },
      //{ text: 'Single Album', link: '/about/gallery/our-office' },
    ],
  },
  {
    text: 'Services',
    link: 'services',
    dropdownMenu: [
      {
        text: 'Website Development',
        link: '/services/website-development',
      },

      {
        text: 'AI Integration',
        link: '/services/ai-integration',
      },
      {
        text: 'Software Development',
        link: '/services/software-development',
      },
      {
        text: 'Game Development',
        link: '/services/game-development',
      },
      {
        text: 'Mobile App Development',
        link: '/services/mobile-app-development',
      },
      {
        text: 'Digital Agency',
        link: '/services/digital-agency',
      },
    ],
  },

  {
    text: 'Portfolio',
    link: null,
    dropdownMenu: [
      { text: 'Portfolio', link: '/portfolio' },
      { text: 'Pricing', link: '/blog' },
      //{ text: 'Portfolio Masonry', link: '/portfolio-masonry' },
      //{ text: 'Portfolio Details', link: '/portfolio/online-bookstore' },
    ],
  },
  {
    text: 'Employee Hub',
    link: null,
    dropdownMenu: [
      { text: 'Portal', link: 'https://portal.sharpkode.com', target: '_blank' },
      { text: 'Webmail', link: 'https://mail.sharpkode.com', target: '_blank' },
      //{ text: 'Login', link: '/login' },
      //{ text: 'Register', link: '/register' },
      { text: 'Faq', link: '/faq' },
      //{ text: 'Not Found Page', link: '/not-found' },
      { text: 'Terms and Conditions', link: '/terms-and-conditions' },
      { text: 'Privacy Policy', link: '/privacy-policy' },
    ],
  },
  {
    text: 'Contact Us',
    link: 'contact',
  },
];
