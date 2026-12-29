import * as skinview3d from "https://cdn.jsdelivr.net/npm/skinview3d@3.2.0/+esm";

// Render Minecraft skin textures as actual 3D player models.
for (const canvas of document.querySelectorAll("canvas.skin-viewer")) {
  const hero = canvas.classList.contains("hero-character");
  const width = Math.max(120, Math.round(canvas.parentElement?.clientWidth || 220));
  const height = hero ? 340 : 140;
  try {
    const viewer = new skinview3d.SkinViewer({
      canvas, width, height,
      skin: canvas.dataset.skin
    });
    viewer.controls.enableRotate = true;
    viewer.controls.enableZoom = false;
    viewer.autoRotate = true;
    viewer.autoRotateSpeed = 0.6;
    viewer.animation = new skinview3d.IdleAnimation();
    if (!hero) {
      viewer.camera.position.set(28, 18, 38);
    }
  } catch (error) {
    console.error("Kitsu skin viewer konnte nicht geladen werden:", error);
  }
}

const menuButton=document.querySelector('.menu-toggle');const navLinks=document.querySelector('.nav-links');menuButton?.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});navLinks?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
const grid=document.getElementById('character-grid');const search=document.getElementById('character-search');const count=document.getElementById('character-count');function updateRoster(){const q=(search.value||'').trim().toLocaleLowerCase('de');let visible=0;grid.querySelectorAll('.character-card').forEach(card=>{const show=card.dataset.name.toLocaleLowerCase('de').includes(q);card.hidden=!show;if(show)visible++;});count.textContent=String(visible);}search?.addEventListener('input',updateRoster);
const panel=document.getElementById('custom-panel');document.getElementById('add-character-open')?.addEventListener('click',()=>{panel.hidden=false;panel.scrollIntoView({behavior:'smooth',block:'center'});document.getElementById('custom-name').focus();});document.getElementById('close-custom')?.addEventListener('click',()=>panel.hidden=true);
const form=document.getElementById('character-form');const imageInput=document.getElementById('custom-image');const storageKey='kitsu-custom-characters-v1';function loadCustom(){try{return JSON.parse(localStorage.getItem(storageKey)||'[]')}catch{return[]}}function saveCustom(items){try{localStorage.setItem(storageKey,JSON.stringify(items))}catch{alert('Das Bild ist möglicherweise zu groß für den lokalen Speicher. Bitte ein kleineres Bild verwenden.');}}
function addCard(item){const card=document.createElement('article');card.className='character-card';card.dataset.name=item.name;const image=document.createElement('div');image.className='character-image'+(item.image?'':' placeholder');if(item.image){const img=document.createElement('img');img.src=item.image;img.alt=item.name;image.append(img)}else{const initials=document.createElement('span');initials.textContent=item.name.slice(0,2).toUpperCase();image.append(initials)}const info=document.createElement('div');info.className='character-info';const tag=document.createElement('span');tag.textContent='CUSTOM CHARACTER';const name=document.createElement('b');name.textContent=item.name;info.append(tag,name);card.append(image,info);grid.append(card)}
loadCustom().forEach(addCard);if(count)count.textContent=String(grid.querySelectorAll('.character-card:not([hidden])').length);
form?.addEventListener('submit',async e=>{e.preventDefault();const name=document.getElementById('custom-name').value.trim();if(!name)return;let image='';const file=imageInput.files[0];if(file){if(!file.type.startsWith('image/')){alert('Bitte eine Bilddatei auswählen.');return}if(file.size>700000){alert('Bitte ein Bild unter 700 KB verwenden.');return}image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)});}const items=loadCustom();if(items.some(x=>x.name.toLowerCase()===name.toLowerCase())||[...grid.querySelectorAll('.character-card')].some(x=>x.dataset.name.toLowerCase()===name.toLowerCase())){alert('Dieser Character ist bereits in der Liste.');return}const item={name,image};items.push(item);saveCustom(items);addCard(item);form.reset();panel.hidden=true;updateRoster();});
