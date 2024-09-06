export const exampleData = {
  title: {
    type: 'double', // undefined, "double"
    text: 'Quick Options',
    subtext: 'tom@example.com', // "tom@example.com" если тип "double"
  },
  separated: true, // false
  list: [
    {
      title: 'Wade Cooper',
      type: 'option', // undefined, "link"
      check: 'check',
    },
    {
      title: 'Wade Cooper',
      type: 'link',
      badgeDate: {
        title: 'July 21 2022',
        icon: {
          name: 'pencil',
          variant: 'solid', // undefined
        },
        color: 'blue',
      },
    },
    {
      title: 'Tanya Fox',
      type: 'link',
      description: 'This job posting can be viewed by anyone who has the link.',
    },
    {
      title: 'Caroline Schultz',
      type: 'link',
      mention: '@wadecooper',
    },
    {
      title: 'Mason Heaney',
      type: 'link',
      icon: {
        name: 'placeholder',
        variant: 'solid', // undefined
      },
      mention: '@wadecooper',
      description: 'This job posting can be viewed by anyone who has the link.',
    },
    {
      title: 'Claudie Smitham',
      badge: {
        color: 'gray',
        title: 'Badge',
        // icon: { name, variant?, direction? } - не забывай предусмотреть это
      },
    },
    {
      title: 'Emil Schaefer',
      buttonLink: {
        // нужен отдельный компонент на buttonLink
        title: 'Button',
        variant: 'linkPrimary',
      },
    },
    [
      // началась группа; сделай проверку каждого элемента, массив это или объект
      {
        title: 'Wade Cooper',
        type: 'option', // undefined, "link"
      },
      {
        title: 'Wade Cooper 2',
        type: 'option', // undefined, "link"
      },
    ],
    [
      // еще одна группа
      {
        title: 'Tanya Fox',
        type: 'option', // undefined, "link"
      },
      {
        title: 'Hellen Schmidt',
        type: 'option', // undefined, "link"
      },
    ],
  ],
} as const
