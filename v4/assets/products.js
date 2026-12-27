/* ============================================================
   VARER, PRISER OG TILBUD  /  PRODUTOS, PREÇOS E OFERTA
   Exemplos: troque por produtos, preços e datas reais.
   price = preço normal em kr. Produtos com offer: true recebem o
   desconto de OFFER até a data "until" (inclusive, horário da Dinamarca).
   Depois disso o site volta sozinho ao preço normal.
   ============================================================ */
window.FK_OFFER = { brand: 'La Roche-Posay', percent: 25, until: '2027-01-31' };

window.FK_PRODUCTS = [
  { id: 'cicaplast', cat: 'skin', offer: true, price: 119, name: 'La Roche-Posay Cicaplast Baume B5+', shape: 'tube', color: '#2F7FC1', mark: 'B5+', also: 'toleriane',
    d: { da: 'Balm til tør og sart hud, 40 ml', en: 'Balm for dry, delicate skin, 40 ml', pt: 'Bálsamo para pele seca e delicada, 40 ml' } },
  { id: 'toleriane', cat: 'skin', offer: true, price: 139, name: 'La Roche-Posay Toleriane', shape: 'pump', color: '#6BA6D6', mark: 'T', also: 'cicaplast',
    d: { da: 'Mild ansigtsrens, 200 ml', en: 'Gentle face cleanser, 200 ml', pt: 'Limpeza facial suave, 200 ml' } },
  { id: 'effaclar', cat: 'skin', offer: true, price: 139, name: 'La Roche-Posay Effaclar', shape: 'bottle', color: '#1FA3A3', mark: 'E', also: 'anthelios',
    d: { da: 'Rensegel til fedtet hud, 200 ml', en: 'Cleansing gel for oily skin, 200 ml', pt: 'Gel de limpeza para pele oleosa, 200 ml' } },
  { id: 'anthelios', cat: 'skin', offer: true, price: 179, name: 'La Roche-Posay Anthelios', shape: 'tube', color: '#F08A24', mark: '50+', also: 'avene',
    d: { da: 'Solcreme til ansigtet, SPF 50+, 50 ml', en: 'Face sunscreen, SPF 50+, 50 ml', pt: 'Protetor solar facial, FPS 50+, 50 ml' } },
  { id: 'mineral89', cat: 'skin', price: 229, name: 'Vichy Minéral 89', shape: 'dropper', color: '#3D74C9', mark: '89', also: 'avene',
    d: { da: 'Booster med hyaluronsyre, 50 ml', en: 'Booster with hyaluronic acid, 50 ml', pt: 'Booster com ácido hialurônico, 50 ml' } },
  { id: 'avene', cat: 'skin', price: 89, name: 'Avène termalvand', shape: 'spray', color: '#F1997A', mark: 'A', also: 'cicaplast',
    d: { da: 'Spray til ansigt og krop, 150 ml', en: 'Spray for face and body, 150 ml', pt: 'Spray para rosto e corpo, 150 ml' } },
  { id: 'dvit', cat: 'vit', price: 69, name: { da: 'D-vitamin', en: 'Vitamin D', pt: 'Vitamina D' }, shape: 'jar', color: '#F2B51D', mark: 'D', also: 'omega3',
    d: { da: 'Kosttilskud, 90 tabletter', en: 'Food supplement, 90 tablets', pt: 'Suplemento alimentar, 90 comprimidos' } },
  { id: 'omega3', cat: 'vit', price: 149, name: 'Omega-3', shape: 'jar', color: '#D9663B', mark: 'Ω3', also: 'dvit',
    d: { da: 'Kosttilskud, 120 kapsler', en: 'Food supplement, 120 capsules', pt: 'Suplemento alimentar, 120 cápsulas' } },
  { id: 'multi', cat: 'vit', price: 99, name: { da: 'Multimineral', en: 'Multi-mineral', pt: 'Multimineral' }, shape: 'box', color: '#00804A', mark: 'M', also: 'dvit',
    d: { da: 'Kosttilskud, 60 tabletter', en: 'Food supplement, 60 tablets', pt: 'Suplemento alimentar, 60 comprimidos' } },
  { id: 'zinc', cat: 'family', price: 59, name: { da: 'Blecreme', en: 'Nappy cream', pt: 'Creme para fraldas' }, shape: 'tube', color: '#7A5BC4', mark: 'Zn', also: 'babyoil',
    d: { da: 'Uden parfume, 100 ml', en: 'Fragrance free, 100 ml', pt: 'Sem perfume, 100 ml' } },
  { id: 'babyoil', cat: 'family', price: 49, name: { da: 'Babyolie', en: 'Baby oil', pt: 'Óleo para bebê' }, shape: 'bottle', color: '#E58BA5', mark: 'O', also: 'babywash',
    d: { da: 'Uden parfume, 150 ml', en: 'Fragrance free, 150 ml', pt: 'Sem perfume, 150 ml' } },
  { id: 'babywash', cat: 'family', price: 55, name: { da: 'Babyvask', en: 'Baby wash', pt: 'Sabonete líquido para bebê' }, shape: 'pump', color: '#5DB58C', mark: 'V', also: 'zinc',
    d: { da: 'Til hår og krop, 250 ml', en: 'For hair and body, 250 ml', pt: 'Para cabelo e corpo, 250 ml' } }
];
