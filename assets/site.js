// The one interactive piece of the front page: find the line that differs.
const slips = document.querySelector('.slips');
if (slips) {
  const answer = slips.querySelector('.answer');
  const found = () => {
    slips.classList.add('found');
    answer.textContent = 'The account. The program would pay one bank account and a person would approve another. Do not pay until the seller confirms which is right.';
  };
  slips.querySelectorAll('button[data-row]').forEach((row) => row.addEventListener('click', () => {
    if (row.hasAttribute('data-differs')) return found();
    row.classList.add('same');
    if (!slips.classList.contains('found')) answer.textContent = 'This line is the same in both copies. Look at the others.';
  }));
  slips.querySelector('.show').addEventListener('click', found);
}
