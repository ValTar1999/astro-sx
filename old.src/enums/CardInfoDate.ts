//import Logo from '../img/marsetcard.svg';

export const cardInfoData = [
  {
    href: 'link',
    //imgSrc: Logo,
    imgBadge: {
      icon: 'information-circle',
      color: 'gray',
      iconDirection: 'right',
      text: 'Reloadable',
    },
    icon: {
      icon: 'check-circle',
      color: 'text-blue-600',
    },
    title: 'Title',
    badge: {
      text: 'Details',
      color: 'gray',
    },
    description: 'description',
    balanceContent: {
      balance: '$0.00',
      replenishment: '+ $1,250.50',
    },
  },
] as const
