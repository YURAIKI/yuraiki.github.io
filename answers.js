/** Open linked answers on initial load and when visitors follow a different fragment. */
function revealLinkedAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (answer?.matches('#faq details')) answer.open = true;
}
window.addEventListener('hashchange',revealLinkedAnswer);
revealLinkedAnswer();
