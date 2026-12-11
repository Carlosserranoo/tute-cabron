const $=id=>document.getElementById(id);
function navigate(id){for(const p of ['homeScreen','profilePanel','rankingPanel','shopPanel','stylePanel'])$(p).hidden=p!==id;window.scrollTo(0,0);}
for(const [open,panel,back] of [['profileOpen','profilePanel','profileBack'],['rankOpen','rankingPanel','rankBack']]){
 const original=$(open).onclick;
 $(open).onclick=()=>{navigate(panel);$(panel).hidden=true;original?.();$(panel).hidden=false;};
 $(back).onclick=()=>navigate('homeScreen');
}
function tab(type){for(const [kind,id,heading,button] of [['theme','themeGallery','themeHeading','collectionThemes'],['back','backGallery','backHeading','collectionBacks']]){const active=kind===type;$(id).hidden=!active;$(heading).hidden=!active;$(button).setAttribute('aria-pressed',String(active));}}
$('collectionThemes').onclick=()=>tab('theme');$('collectionBacks').onclick=()=>tab('back');tab('theme');
function count(){const cards=[...document.querySelectorAll('#themeGallery .custom-tile,#backGallery .custom-tile')];$('collectionCount').textContent=$('customFilter').value==='owned'?cards.length+' diseños en tu colección':cards.filter(x=>!x.classList.contains('locked-item')).length+' / '+cards.length+' diseños desbloqueados';}
const observer=new MutationObserver(count);for(const id of ['themeGallery','backGallery'])observer.observe($(id),{childList:true});count();
