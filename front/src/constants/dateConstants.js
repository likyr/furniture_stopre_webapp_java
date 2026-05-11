export const months = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
];

const currYear = new Date().getFullYear();

export const years = Array.from({ length: 5 }, (_, i) => currYear - i);
