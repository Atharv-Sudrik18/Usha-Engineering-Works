var WHATSAPP_NUMBER = "918149382625"; // country code + number, no + or spaces
var form = document.getElementById('enquiry');
var msg = document.getElementById('form-msg');
function show(t, ok){ msg.textContent = t; msg.className = 'form-msg ' + (ok ? 'ok' : 'err'); }
function valid(){
  if(!form.checkValidity()){ form.reportValidity(); show('Please fill the required fields correctly.', false); return false; }
  return true;
}
// Preselect service from ?service=...
var svc = new URLSearchParams(location.search).get('service');
if(svc){ var sel = document.getElementById('s'); for(var i=0;i<sel.options.length;i++){ if(sel.options[i].text===svc){ sel.selectedIndex=i; } } }
function waText(){
  var d = new FormData(form);
  return 'Enquiry for Usha Engineering Works\nName: ' + d.get('name') + '\nPhone: ' + d.get('phone') +
    '\nService: ' + (d.get('service') || 'Not selected') + '\nMessage: ' + d.get('message');
}
document.getElementById('send-wa').addEventListener('click', function(){
  if(!valid()) return;
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waText()), '_blank');
});
form.addEventListener('submit', function(e){
  e.preventDefault();
  if(!valid()) return;
  if(form.action.indexOf('YOUR_FORM_ID') > -1){ show('Email form is not connected yet. Please use "Send on WhatsApp" or call us.', false); return; }
  fetch(form.action, {method:'POST', body:new FormData(form), headers:{'Accept':'application/json'}})
    .then(function(r){ if(r.ok){ form.reset(); show('Thank you! We will contact you soon.', true); } else { show('Could not send. Please call or use WhatsApp.', false); } })
    .catch(function(){ show('Could not send. Please call or use WhatsApp.', false); });
});
