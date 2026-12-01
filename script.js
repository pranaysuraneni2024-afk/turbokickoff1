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
    const data=new FormData(contactForm);
    const name=String(data.get('name')||'').trim();
    const email=String(data.get('email')||'').trim();
    const subject=String(data.get('subject')||'General question');
    const message=String(data.get('message')||'').trim();
    const body=['Name: '+name,'Reply email: '+email,'','Message:',message].join('\n');
    const mailto='mailto:pranaysuraneni2024@gmail.com?subject='+encodeURIComponent('[Turbo Kickoff] '+subject)+'&body='+encodeURIComponent(body);
    if(formStatus) formStatus.textContent='Opening your email app… Please press Send there to deliver your message.';
    window.location.href=mailto;
  });
}