(function(){
  // Copy contacts without depending on a configured mail or calling app.
  const copyStatus=document.getElementById('contact-copy-status');
  const copyTimers=new WeakMap();
  function copyWithSelection(value){
    const field=document.createElement('textarea');
    field.value=value;
    field.readOnly=true;
    field.setAttribute('aria-label','Kontakt ke zkopírování');
    field.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;font-size:16px;';
    document.body.appendChild(field);
    let copied=false;
    try{
      field.focus({preventScroll:true});
      field.select();
      field.setSelectionRange(0,value.length);
      copied=document.execCommand('copy');
    }catch(error){copied=false;}
    field.remove();
    return copied;
  }
  document.querySelectorAll('.contact-copy').forEach(function(button){
    const label=button.querySelector('.copy-button-text');
    const originalLabel=label.textContent;
    button.addEventListener('click',async function(){
      const value=button.dataset.copy;
      const method=button.closest('.contact-method');
      const manual=method.querySelector('.copy-manual');
      const email=button.dataset.copyKind==='email';
      clearTimeout(copyTimers.get(button));
      button.disabled=true;
      let copied=false;
      try{
        if(window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText){
          await navigator.clipboard.writeText(value);
          copied=true;
        }
      }catch(error){copied=false;}
      if(!copied) copied=copyWithSelection(value);
      button.disabled=false;
      if(copied){
        manual.hidden=true;
        label.textContent='Zkopírováno';
        button.classList.add('copied');
        button.focus({preventScroll:true});
        if(copyStatus) copyStatus.textContent=email?'E-mailová adresa byla zkopírována.':'Telefonní číslo bylo zkopírováno.';
        copyTimers.set(button,setTimeout(function(){
          label.textContent=originalLabel;
          button.classList.remove('copied');
        },2500));
      }else{
        label.textContent=originalLabel;
        button.classList.remove('copied');
        manual.hidden=false;
        const field=manual.querySelector('input');
        field.focus({preventScroll:true});
        field.select();
        field.setSelectionRange(0,value.length);
        if(copyStatus) copyStatus.textContent='Kontakt je označený. Zkopírujte jej ručně (Ctrl+C, na Macu ⌘C), na telefonu podržte označený text.';
      }
    });
  });
  document.documentElement.classList.add("contact-ready");
})();
