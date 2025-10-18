const skillsSection = document.querySelector('#competences');
const skillBars = document.querySelectorAll('.progress');

function animateSkills() {
  skillBars.forEach((bar, idx) => {
    const val = parseInt(bar.dataset.progress);
    bar.style.transition = `width 1.5s ease ${idx * 0.2}s`;
    bar.style.width = val + '%';

    // Animate the number inside the bar
    const currentText = bar.textContent.replace('%', '');
    let counter = parseInt(currentText) || 0;
    const increment = val / 100; // smooth increment
    const textElem = bar;

    const interval = setInterval(() => {
      if (counter < val) {
        counter++;
        textElem.textContent = counter + '%';
      } else {
        clearInterval(interval);
      }
    }, 15);
  });
}

animateSkills.reset = () => {
  skillBars.forEach(bar => {
    bar.style.width = '0%';
    bar.textContent = '0%';
  });
};

function observeSection(section, callback) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) callback();
      else callback.reset();
    });
  }, { threshold: 0.3 });

  observer.observe(section);
}

observeSection(skillsSection, animateSkills);