module.exports = {
  title: 'Docs Kit',
  description: 'A local handbook for teams that keep documentation alongside code.',
  navbar: [
    {type: 'doc', docId: 'quick-start', label: 'Quick start', position: 'right'},
    {type: 'doc', docId: 'diagrams', label: 'Diagrams', position: 'right'},
    {type: 'doc', docId: 'reference', label: 'Reference', position: 'right'},
  ],
  sidebar: [
    'index',
    {
      type: 'category',
      label: 'Writing docs',
      collapsed: false,
      items: ['quick-start', 'diagrams'],
    },
    'reference',
  ],
};
