const formatString = function (string) {
  let formatString = '';

  if (string.length <= 40) {
    formatString = string;
  } else if (string.length > 40) {
    formatString = string.slice(0, 40) + '...';
  }
  return formatString;
};

console.log(formatString('Curabitur ligula sapien, tincidunt non.'));
// повернеться оригінальний рядок

console.log(formatString('Vestibulum facilisis, purus nec pulvinar iaculis.'));
// повернеться форматований рядок

console.log(formatString('Curabitur ligula sapien.'));
// повернеться оригінальний рядок

console.log(
  formatString(
    'Nunc sed turpis. Curabitur a felis in nunc fringilla tristique.',
  ),
);
// повернеться форматований рядок
