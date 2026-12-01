const menuButton=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');
if(menuButton&&navLinks){
  menuButton.addEventListener('click',()=>{
    const open=navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','Open navigation');
  }));
}
const contactForm=document.getElementById('contactForm');
const formStatus=document.getElementById('formStatus');
if(contactForm){
  contactForm.addEventListener('submit',event=>{
    event.preventDefault();
    if(!contactForm.reportValidity()) return;
    if(formStatus) formStatus.textContent='Thanks for your feedback. Online message delivery is not connected yet.';
  });
}
const revealTargets=document.querySelectorAll('.section-kicker,.section-heading,.feature-card,.update-row,.garage-copy,.garage-stage,.faq-list details,.contact-form');
if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.12});
  revealTargets.forEach(target=>{
    target.classList.add('reveal-on-scroll');
    revealObserver.observe(target);
  });
}else{
  revealTargets.forEach(target=>target.classList.add('is-visible'));
}
