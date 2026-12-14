
const form = document.querySelector('form');
const option = form.elements.service;
document.querySelectorAll('[data-index]').forEach(button => button.addEventListener('click', () => {
  option.selectedIndex = Number(button.dataset.index);
  document.querySelector('#booking').scrollIntoView();
  option.focus({ preventScroll: true });
}));
form.addEventListener('input', () => { form.querySelector('output').value = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const value = form.elements.value.value;
  const output = form.querySelector('output');
  if (form.dataset.rates) {
    const rate = JSON.parse(form.dataset.rates)[option.selectedIndex];
    const price = new Intl.NumberFormat('ru-RU').format(rate * Number(value));
    output.value = 'Ориентир за работы — ' + price + ' ₽. Расчёт демонстрационный.';
    return;
  }
  output.value = 'Демо-выбор сохранён на экране: ' + option.value + ', ' + value + '. Данные никуда не отправлены.';
});
