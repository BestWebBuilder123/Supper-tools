function goToPage(x) {
  window.location.href = x;
};

const searchInput = document.querySelector('#search');
const searchbtn = document.querySelector('#searchbtn');

searchbtn.onclick = () => {
  if (searchInput.value.trim !== " ") {
    searchForTools(searchInput.value.trim())
  }
}
  


document.addEventListener('keydown', function (e) {
  if (document.activeElement === searchInput && e.key === 'Enter') {
    searchForTools(searchInput.value.trim())
  }
});

function searchForTools(x) {
  const words = x === "" ? [] : x.split(/\s+/);
  const bottom = document.querySelector('.bottom');
  const tools = bottom.querySelectorAll('div');

  tools.forEach((tool) => {
    const p = tool.querySelector('p').innerText;
    const des = p === "" ? [] : p.split(/\s+/);
    let mach = des.some(item => words.includes(item));
    if (mach === true) {
      tool.style.display = 'block';
    }else if (mach === false) {
      tool.style.display = 'none';
    }
  });
}