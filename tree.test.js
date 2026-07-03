import Node from './node.js'

const node = new Node(3);

test('creates node', () => {
  expect(node).toBeDefined;
})

test('node is as expected', () => {
  expect(node).toEqual({data: 3, left: null, right: null})
})

test('node is not wrong', () => {
  expect(node).not.toBe({data: 4, left: null, right: null})
})