/* Real photos behind the story, from Wikimedia Commons. PHOTOS[bg] = { src, by, lic, page, y }.
   y: which part of a tall photo to keep, 0 = top, 1 = bottom. The credit shows in the corner of the picture (the licences ask for it).
   If a photo does not load, the drawing in scene-art.js is there instead. To add one: put it in photos/, add a line here and in ../THIRD-PARTY.md. */
const PHOTOS = {
  lookout:  { src: 'photos/lookout.jpg', by: 'Phil Whitehouse', lic: 'CC BY 2.0', page: 'File:Entrance (3114224949).jpg' },
  lakes:    { src: 'photos/lakes.jpg', by: 'Roni', lic: 'CC BY-SA 4.0', page: 'File:Ninety-Mile Beach at Lakes Entrance.JPG' },
  wallview: { src: 'photos/wall.jpg', by: 'Severin.stalder', lic: 'CC BY-SA 3.0', page: 'File:The Great Wall of China at Jinshanling-edit.jpg' },
  soldiers: { src: 'photos/soldiers.jpg', by: 'xiquinhosilva', lic: 'CC BY 2.0', page: 'File:51714-Terracota-Army.jpg' }
};
// The tram at the shops (chapter 11) is cut out of a photo and stands in the drawing: only the credit is needed here.
const TRAM = { cut: true, by: 'S5A-0043', lic: 'CC BY 4.0', page: 'File:(AUS-Victoria) Yarra Trams No.959 City Circle 35 2025-12-07.jpg' };
PHOTOS.tramstop = PHOTOS.trammilk = PHOTOS.tramfull = TRAM;
{ const i = new Image(); i.onerror = () => { window.noTram = true; }; i.src = 'photos/tram.webp'; }
const drawnWorld = world;
world = function (bg) {
  const w = drawnWorld(bg), f = PHOTOS[bg]; if (!f || f.cut) return w;
  const pic = h('img', { class: 'photo', src: f.src, alt: '' });
  if (f.y !== undefined) pic.style.objectPosition = '50% ' + f.y * 100 + '%';
  pic.onerror = () => { pic.remove(); const by = document.querySelector('.photoby'); if (by) by.remove(); };
  w.append(pic); return w;
};
const drawnScenery = scenery;
scenery = function (bg) {
  const s = drawnScenery(bg), f = PHOTOS[bg];
  if (f && !(f.cut && window.noTram)) s.append(h('span', { class: 'photoby noruby' }, '📷 ' + f.by + ', ' + f.lic));
  return s;
};
