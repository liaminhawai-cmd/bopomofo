/* Real photos behind the story, from Wikimedia Commons. PHOTOS[bg] = { src, by, lic, page, y }.
   y: which part of a tall photo to keep, 0 = top, 1 = bottom. The credit shows in the corner of the picture (the licences ask for it).
   floor: how far down the photo goes (0.7 = 70%). Under it is the drawn ground, for a photo with nothing to stand on.
   If a photo does not load, the drawing in scene-art.js is there instead. To add one: put it in photos/, add a line here and in ../THIRD-PARTY.md. */
const PHOTOS = {
  lookout:  { src: 'photos/lookout.jpg', by: 'Phil Whitehouse', lic: 'CC BY 2.0', page: 'File:Entrance (3114224949).jpg' },
  lakes:    { src: 'photos/lakes.jpg', by: 'Roni', lic: 'CC BY-SA 4.0', page: 'File:Ninety-Mile Beach at Lakes Entrance.JPG' },
  twstreet: { src: 'photos/taoyuan.jpg', y: 0.75, by: 'Kiyoteru Awaji', lic: 'CC BY 4.0', page: 'File:Tongde 5th. Street, Taoyuan (at Zhongzhen Road W).jpg', spots: [['🛵', 145, 465, 270, 620], ['🛵', 285, 455, 525, 665], ['🚗', 615, 465, 835, 585]] },
  temple: { src: 'photos/temple.jpg', y: 0.45, by: 'Achehsieh', lic: 'CC BY-SA 4.0', page: 'File:2021 桃園景福宮.jpg' },
  nightgate: { src: 'photos/raohe-gate.jpg', y: 0.12, by: 'ironypoisoning', lic: 'CC BY-SA 2.0', page: 'File:East Entrance of Raohe Street Night Market 20150619 night.jpg', spots: [['🏮', 520, 285, 770, 370], ['⛩️', 300, 10, 980, 280]] },
  night: { src: 'photos/raohe.jpg', y: 0.4, by: 'NevinThompson', lic: 'CC BY-SA 4.0', page: 'File:Raohe Street Night Market looking toward the gate, Taipei, June 2019.jpg' },
  sanxia: { src: 'photos/sanxia.jpg', y: 0.5, by: 'lienyuan lee', lic: 'CC BY 3.0', page: 'File:Sanxia Old Street 三峽民權老街 - panoramio.jpg' },
  hornshop: { src: 'photos/horns.jpg', y: 0.4, by: 'lienyuan lee', lic: 'CC BY 3.0', page: 'File:Jinniujiao Croissant Store 金牛角祖師店 - panoramio.jpg' },
  sanxiatemple: { src: 'photos/zushi.jpg', y: 0.4, by: 'Rutger van der Maar', lic: 'CC BY 2.0', page: 'File:Sanxia Qingshui Zushi Temple.jpg' },
  beach: { src: 'photos/stkilda.jpg', y: 1, by: 'Dietmar Rabich', lic: 'CC BY-SA 4.0', page: 'File:Melbourne (AU), St Kilda Beach -- 2019 -- 1590.jpg' },
  van: { src: 'photos/stkilda.jpg', y: 1, life: '.lfvan', by: 'Dietmar Rabich', lic: 'CC BY-SA 4.0', page: 'File:Melbourne (AU), St Kilda Beach -- 2019 -- 1590.jpg' },
  kildapier: { src: 'photos/stkilda-pier.jpg', y: 1, by: 'Stevage', lic: 'CC BY-SA 3.0', page: 'File:St Kilda Pier South Stevage.jpg' },
  lunapark: { src: 'photos/lunapark.jpg', y: 1, by: 'Urgeback', lic: 'CC BY-SA 3.0', page: 'File:Looneypark.jpg' },
  avenue: { src: 'photos/avenue.jpg', y: 0.95, by: 'russhaines', lic: 'CC BY-SA 4.0', page: 'File:Bacchus Marsh Avenue of Honour.jpg' },
  bigapple: { src: 'photos/bigapple.jpg', y: 0.15, by: 'Bilby', lic: 'CC BY 3.0', page: 'File:Big Apple.jpg', spots: [['🍎', 260, 0, 915, 540]] },
  laketown: { src: 'photos/boats.jpg', y: 0.6, by: 'Bernard Spragg', lic: 'CC0', page: 'File:Fishing boats Lakes Entrance Victoria. (13277365844).jpg', spots: [['⛵', 65, 20, 580, 630], ['🚤', 585, 200, 1190, 560]] },
  pelicans: { src: 'photos/pelicans.jpg', y: 0.08, by: 'Sheba_Also', lic: 'CC BY-SA 2.0', page: 'File:Pelicans at the end of Jetty-1 (8531542585).jpg' },
  lakebridge: { src: 'photos/footbridge.jpg', y: 0.3, by: 'gérard', lic: 'CC BY-SA 2.0', page: 'File:Walking Bridge (24407455881).jpg' },
  wallview: { src: 'photos/wall.jpg', by: 'Severin.stalder', lic: 'CC BY-SA 3.0', page: 'File:The Great Wall of China at Jinshanling-edit.jpg' },
  soldiers: { src: 'photos/soldiers.jpg', by: 'xiquinhosilva', lic: 'CC BY 2.0', page: 'File:51714-Terracota-Army.jpg' },
  mrt: { src: 'photos/mrt.jpg', y: 0.8, by: 'Mx. Granger', lic: 'CC0', page: 'File:C321 1120 interior on Bannan Line 20191226.jpg', spots: [['💺', 445, 245, 660, 350], ['💺', 850, 245, 1060, 350]] },
  bermeo: { src: 'photos/bermeo.jpg', floor: 0.69, y: 0.5, by: 'Alberto-g-rovi', lic: 'CC BY 3.0', page: 'File:Bermeo (1).jpg' },
  rockbridge: { src: 'photos/rock.jpg', floor: 0.86, y: 1, by: 'Kumarmp82', lic: 'CC BY-SA 4.0', page: 'File:San Juan de Gaztelugatxe structure.jpg' },
  rocksteps: { src: 'photos/rock-steps.jpg', y: 0.75, by: 'Andrés Basurto', lic: 'CC BY-SA 3.0', page: 'File:Escaleras de San Juan de Gaztelugatxe.JPG' },
  rockair: { src: 'photos/rock-air.jpg', y: 0.5, by: 'Clementp.fr', lic: 'CC BY-SA 4.0', page: 'File:Gaztelugatxe vue du ciel avec ces escaliers.jpg' }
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
  if (f.floor) pic.style.height = f.floor * 100 + '%';
  pic.onerror = () => { pic.remove(); const by = document.querySelector('.photoby'); if (by) by.remove(); };
  w.append(pic); return w;
};
const drawnScenery = scenery;
scenery = function (bg) {
  const s = drawnScenery(bg), f = PHOTOS[bg];
  if (f && !f.cut) { s.querySelectorAll('.cloud' + (f.life ? '' : ', .life')).forEach(l => l.remove()); if (f.life) s.querySelectorAll('.life > *').forEach(l => { if (!l.matches(f.life)) l.remove(); }); }   // drawn clouds do not go in a real sky, and what moves in the drawing (life.js) does not stand in the right place in a photo, unless we looked: life: '.lfvan' keeps the van
  if (f && !(f.cut && window.noTram)) s.append(h('span', { class: 'photoby noruby' }, '📷 ' + f.by + ', ' + f.lic));
  return s;
};
