export function renderPagination({ container, currentPage, totalPages, onPageChange }) {
  container.innerHTML = "";

  if (totalPages <= 1) return;

  const prevBtn = createButton("‹", currentPage === 1, () => {
    onPageChange(currentPage - 1);
  });
  prevBtn.setAttribute("aria-label", "Página anterior");
  container.appendChild(prevBtn);

  for (let page = 1; page <= totalPages; page++) {
    const pageBtn = createButton(String(page), false, () => {
      if (page !== currentPage) onPageChange(page);
    });
    if (page === currentPage) {
      pageBtn.classList.add("active");
      pageBtn.setAttribute("aria-current", "page");
    }
    container.appendChild(pageBtn);
  }

  const nextBtn = createButton("›", currentPage === totalPages, () => {
    onPageChange(currentPage + 1);
  });
  nextBtn.setAttribute("aria-label", "Página siguiente");
  container.appendChild(nextBtn);
}

function createButton(label, disabled, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "page-btn";
  btn.textContent = label;
  btn.disabled = disabled;
  btn.addEventListener("click", onClick);
  return btn;
}