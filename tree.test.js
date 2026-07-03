import Node from './node.js'

const node = new Node(3);

test('creates node', () => {
  expect(node).toBeDefined;
})