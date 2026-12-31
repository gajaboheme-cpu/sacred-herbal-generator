// THE HERB SHELF
// One line per herb. When you finish a monograph, update that line and set mono: true.
//
// name    what students see          latin   botanical name
// compass [primary, supporting]      temp    warming | cooling | neutral
// moist   moistening | drying | neutral
// use     formats it may go in: O = body oil, B = bath, F = facial steam,
//         S = full body steam, Y = yoni steam. '' = study only, never in a formula.
// power   gentle | moderate | strong (moderate and strong are left out for reactive skin)
// scent   'strong' is left out for scent sensitivity, migraines or asthma
// avoid   client flags that REMOVE the herb
// care    client flags that KEEP it but add a warning
// flags   preg (pregnant, trying, breastfeeding), daisy, thinner, hormone, bpheart,
//         diabetes, thyroid, sedative, meds, seizure, kidney, liver, gluten, nightshade, aspirin
// check   the "Check first" line shown with every formula that uses the herb

function h(name, latin, compass, temp, moist, use, check, extra = {}) {
  return { name, latin, compass, temp, moist, use, check, power: 'gentle', scent: 'soft', avoid: [], care: [], mono: false, ...extra };
}

export const HERBS = [
  // ── With your monograph cards ─────────────────────────────────────────────
  h('Arnica', 'Arnica montana', ['Release', 'Shine'], 'warming', 'drying', 'O', 'Never by mouth. Never on broken skin. Daisy family. Avoid in pregnancy. Short periods only.', { mono: true, avoid: ['preg', 'daisy'] }),
  h('Ashwagandha', 'Withania somnifera', ['Connect', 'Nourish'], 'warming', 'neutral', 'OB', 'Avoid in pregnancy. Nightshade family. Thyroid medications.', { mono: true, avoid: ['preg', 'thyroid', 'nightshade'], care: ['sedative'] }),
  h('Black Pepper', 'Piper nigrum', ['Shine', 'Release'], 'warming', 'drying', 'O', 'Worsens reflux. Concentrated extracts can affect medications. A pinch only.', { mono: true, power: 'strong', care: ['meds'] }),
  h('Burdock', 'Arctium lappa', ['Release', 'Nourish'], 'cooling', 'moistening', 'OB', 'Daisy family. Care with diabetes medications and in pregnancy.', { mono: true, avoid: ['preg', 'daisy'], care: ['diabetes'] }),
  h('Calendula', 'Calendula officinalis', ['Nourish', 'Release'], 'warming', 'drying', 'OBFSY', 'Daisy family. Ask about ragweed and daisy allergies.', { mono: true, avoid: ['daisy'] }),
  h('Chamomile', 'Matricaria chamomilla', ['Connect', 'Nourish'], 'cooling', 'drying', 'OBFSY', 'Daisy family. Care with blood thinners.', { mono: true, avoid: ['daisy'], care: ['thinner'] }),
  h('Cleavers', 'Galium aparine', ['Release'], 'cooling', 'moistening', 'OB', 'Diuretic. Extra care with diabetes and fluid medications.', { mono: true, care: ['diabetes', 'kidney', 'bpheart'] }),
  h('Dandelion', 'Taraxacum officinale', ['Release', 'Shine'], 'cooling', 'drying', 'OB', 'Daisy family. Care with gallstones and diuretic medications.', { mono: true, avoid: ['daisy'], care: ['liver', 'bpheart'] }),
  h('Elderflower', 'Sambucus nigra', ['Shine', 'Release'], 'cooling', 'drying', 'BFSY', 'Flowers only here. Never use raw berries, leaves or stems.', { mono: true }),
  h('Ginger', 'Zingiber officinale', ['Shine', 'Nourish'], 'warming', 'drying', 'OBS', 'Care with blood thinners, reflux, and people who already run hot.', { mono: true, power: 'strong', care: ['thinner'] }),
  h('Guava Leaf', 'Psidium guajava', ['Release', 'Nourish'], 'cooling', 'drying', 'B', 'Diabetes medications. A sick child or serious diarrhea needs a doctor.', { mono: true, care: ['diabetes'] }),
  h('Hawthorn', 'Crataegus monogyna', ['Connect', 'Nourish'], 'cooling', 'moistening', 'OB', 'Heart or blood pressure medications: doctor first.', { mono: true, avoid: ['bpheart'] }),
  h('Hibiscus', 'Hibiscus sabdariffa', ['Release', 'Connect'], 'cooling', 'drying', 'BF', 'Blood pressure and diabetes medications. Caution in pregnancy.', { mono: true, avoid: ['preg'], care: ['bpheart', 'diabetes'] }),
  h('Lavender', 'Lavandula angustifolia', ['Connect', 'Expand'], 'cooling', 'drying', 'OBFSY', 'The essential oil is a different conversation. Always dilute it.', { mono: true }),
  h('Lemon Balm', 'Melissa officinalis', ['Connect'], 'cooling', 'neutral', 'OBFSY', 'Some caution with low thyroid and thyroid medications.', { mono: true, avoid: ['thyroid'] }),
  h('Lemongrass', 'Cymbopogon citratus', ['Release', 'Connect'], 'cooling', 'drying', 'BS', 'Not in medicinal amounts in pregnancy. Dilute the essential oil. Fevers need assessment.', { mono: true, power: 'moderate', avoid: ['preg'] }),
  h('Marshmallow Root', 'Althaea officinalis', ['Nourish'], 'cooling', 'moistening', 'B', 'It coats. If taken by mouth, keep it apart from medications and supplements.', { mono: true }),
  h('Mugwort', 'Artemisia vulgaris', ['Shine', 'Expand'], 'warming', 'drying', 'BY', 'Never in pregnancy or when trying to conceive. Daisy family. Essential oil unsafe.', { mono: true, avoid: ['preg', 'daisy'] }),
  h('Mullein', 'Verbascum thapsus', ['Nourish', 'Release'], 'cooling', 'moistening', 'BS', 'Strain out the leaf hairs. No seeds.', { mono: true }),
  h('Nettle', 'Urtica dioica', ['Nourish'], 'cooling', 'drying', 'OB', 'Fresh plant stings. Can be drying on its own.', { mono: true }),
  h('Oat Straw', 'Avena sativa', ['Nourish'], 'neutral', 'moistening', 'OB', 'Gluten sensitivity: check the source.', { mono: true, care: ['gluten'] }),
  h('Passionflower', 'Passiflora incarnata', ['Connect', 'Release'], 'cooling', 'neutral', 'OB', 'Drowsiness. Sedatives and alcohol. Avoid in pregnancy.', { mono: true, avoid: ['preg'], care: ['sedative'] }),
  h('Peppermint', 'Mentha x piperita', ['Release', 'Shine'], 'cooling', 'drying', 'BFS', 'Worsens reflux. Never essential oil near a child’s face.', { mono: true, power: 'moderate', scent: 'strong' }),
  h('Plantain', 'Plantago major', ['Release'], 'cooling', 'moistening', 'OBFY', 'Care with large amounts and blood thinners.', { mono: true, care: ['thinner'] }),
  h('Red Raspberry Leaf', 'Rubus idaeus', ['Nourish'], 'cooling', 'drying', 'OBFSY', 'Pregnancy use should be guided by a qualified practitioner.', { mono: true, avoid: ['preg'] }),
  h('Rose', 'Rosa spp.', ['Connect', 'Nourish', 'Expand'], 'cooling', 'neutral', 'OBFSY', 'Generally gentle. Use unsprayed roses only.', { mono: true }),
  h('Rosemary', 'Salvia rosmarinus', ['Expand', 'Shine'], 'warming', 'drying', 'OBS', 'Care with blood thinners and blood sugar. Culinary amounts only in pregnancy.', { mono: true, power: 'moderate', scent: 'strong', avoid: ['preg'], care: ['thinner', 'diabetes'] }),
  h('Sage', 'Salvia officinalis', ['Release', 'Expand'], 'warming', 'drying', 'BS', 'No internal essential oil. Avoid in pregnancy, breastfeeding and with seizures.', { mono: true, avoid: ['preg', 'seizure'] }),
  h("St. John's Wort", 'Hypericum perforatum', ['Connect', 'Shine'], 'neutral', 'drying', 'O', 'Many medication interactions, including birth control. Sun sensitivity.', { mono: true, avoid: ['preg', 'hormone'], care: ['meds', 'thinner', 'sedative', 'bpheart'] }),
  h('Tulsi', 'Ocimum tenuiflorum', ['Connect', 'Expand'], 'warming', 'neutral', 'OBS', 'Care in pregnancy, when trying to conceive, and with blood thinners.', { mono: true, avoid: ['preg'], care: ['thinner'] }),
  h('Turmeric', 'Curcuma longa', ['Release', 'Shine'], 'warming', 'drying', 'OB', 'Blood thinners, gallstones, concentrated supplements. It stains.', { mono: true, power: 'moderate', avoid: ['preg'], care: ['thinner', 'liver'] }),
  h('Yarrow', 'Achillea millefolium', ['Release', 'Shine'], 'neutral', 'drying', 'OBS', 'Daisy family. Avoid in pregnancy. Care with blood thinners.', { mono: true, avoid: ['preg', 'daisy', 'thinner'] }),

  // ── Waiting for a monograph (safety notes are a first draft, please review) ─
  h('Agrimony', 'Agrimonia eupatoria', ['Release'], 'cooling', 'drying', 'OB', 'Astringent and drying. Care with blood thinners. Skip in pregnancy.', { avoid: ['preg'], care: ['thinner'] }),
  h('Amla', 'Phyllanthus emblica', ['Nourish'], 'cooling', 'drying', 'OB', 'Care with blood thinners and diabetes medications.', { avoid: ['preg'], care: ['thinner', 'diabetes'] }),
  h('Angelica Root', 'Angelica archangelica', ['Expand', 'Shine'], 'warming', 'drying', 'OB', 'Can make skin sun-sensitive. Not in pregnancy or with blood thinners.', { power: 'moderate', avoid: ['preg', 'thinner'] }),
  h('Anise', 'Pimpinella anisum', ['Connect'], 'warming', 'drying', 'BS', 'Care with hormone-sensitive conditions. Skip in pregnancy.', { avoid: ['preg'], care: ['hormone'] }),
  h('Bhringraj', 'Eclipta prostrata', ['Nourish'], 'cooling', 'moistening', 'O', 'Daisy family. Hair and scalp oil.', { avoid: ['preg', 'daisy'] }),
  h('Brahmi', 'Bacopa monnieri', ['Connect', 'Nourish'], 'cooling', 'neutral', 'O', 'Care with sedatives and thyroid medications.', { avoid: ['preg'], care: ['sedative', 'thyroid'] }),
  h('Cardamom', 'Elettaria cardamomum', ['Shine', 'Connect'], 'warming', 'drying', 'BS', 'Care with gallstones.', { avoid: ['preg'], care: ['liver'] }),
  h('Cempohualxochitl', 'Tagetes erecta', ['Expand', 'Release'], 'warming', 'drying', 'B', 'Daisy family. Marigold can irritate skin. Skip in pregnancy.', { avoid: ['preg', 'daisy'] }),
  h('Chasteberry', 'Vitex agnus-castus', ['Nourish', 'Release'], 'neutral', 'drying', 'OB', 'Acts on hormones. Not with hormone therapy, birth control or pregnancy.', { avoid: ['preg', 'hormone'] }),
  h('Chickweed', 'Stellaria media', ['Nourish', 'Release'], 'cooling', 'moistening', 'OB', 'Gentle. Patch test.'),
  h('Cinnamon', 'Cinnamomum verum', ['Shine', 'Nourish'], 'warming', 'drying', 'OB', 'Strong skin irritant. Trace amounts only. Care with blood thinners.', { power: 'strong', scent: 'strong', avoid: ['preg'], care: ['thinner', 'diabetes'] }),
  h('Clove', 'Syzygium aromaticum', ['Shine'], 'warming', 'drying', 'B', 'Strong skin irritant. Trace amounts only.', { power: 'strong', scent: 'strong', avoid: ['preg', 'thinner'] }),
  h('Comfrey', 'Symphytum officinale', ['Nourish'], 'cooling', 'moistening', 'OB', 'External only. Never on broken or deep wounds. Not in pregnancy or with liver disease.', { avoid: ['preg', 'liver'] }),
  h('Cornflower', 'Centaurea cyanus', ['Connect'], 'cooling', 'neutral', 'BF', 'Daisy family.', { avoid: ['daisy'] }),
  h('Dried Lemon Peel', 'Citrus limon', ['Release', 'Shine'], 'cooling', 'drying', 'BS', 'Can sting broken or reactive skin.'),
  h("Dragon's Blood", 'Daemonorops / Croton spp.', ['Expand', 'Release'], 'warming', 'drying', 'O', 'Resin. Patch test and keep the share small.', { avoid: ['preg'] }),
  h('Echinacea', 'Echinacea purpurea', ['Release', 'Shine'], 'cooling', 'drying', 'OB', 'Daisy family. Ask about autoimmune conditions.', { avoid: ['preg', 'daisy'] }),
  h('Eucalyptus', 'Eucalyptus globulus', ['Connect', 'Release'], 'cooling', 'drying', 'BS', 'Not for young children’s faces or for asthma.', { power: 'strong', scent: 'strong', avoid: ['preg'] }),
  h('Fenugreek', 'Trigonella foenum-graecum', ['Nourish'], 'warming', 'moistening', 'OB', 'Legume family (ask about peanut allergy). Care with diabetes and blood thinners.', { avoid: ['preg', 'hormone', 'nut'], care: ['diabetes', 'thinner'] }),
  h('Frankincense', 'Boswellia spp.', ['Expand', 'Release'], 'warming', 'drying', 'OB', 'Resin. Patch test. Source sustainably.', { avoid: ['preg'] }),
  h('Green Tea', 'Camellia sinensis', ['Shine', 'Release'], 'cooling', 'drying', 'OBF', 'Contains caffeine. Patch test.'),
  h('Helichrysum', 'Helichrysum italicum', ['Release', 'Shine'], 'warming', 'drying', 'O', 'Daisy family.', { avoid: ['preg', 'daisy'] }),
  h('Horsetail', 'Equisetum arvense', ['Release', 'Nourish'], 'cooling', 'drying', 'OB', 'Not with kidney disease.', { avoid: ['preg', 'kidney'] }),
  h('Jasmine', 'Jasminum spp.', ['Connect', 'Expand'], 'neutral', 'neutral', 'BFSY', 'Strong floral scent. Ask first.', { scent: 'strong', avoid: ['preg'] }),
  h('Juniper', 'Juniperus communis', ['Release', 'Shine'], 'warming', 'drying', 'OB', 'Not in pregnancy or with kidney disease.', { power: 'moderate', scent: 'strong', avoid: ['preg', 'kidney'] }),
  h('Meadowsweet', 'Filipendula ulmaria', ['Release', 'Nourish'], 'cooling', 'drying', 'B', 'Contains salicylates. Not with aspirin allergy or blood thinners.', { avoid: ['preg', 'thinner', 'aspirin'] }),
  h('Motherwort', 'Leonurus cardiaca', ['Connect', 'Release'], 'cooling', 'drying', 'BY', 'Never in pregnancy. Care with heart medications and blood thinners.', { avoid: ['preg'], care: ['bpheart', 'thinner', 'sedative'] }),
  h('Neem', 'Azadirachta indica', ['Release'], 'cooling', 'drying', 'OB', 'Not in pregnancy or when trying to conceive. Strong smell.', { power: 'moderate', avoid: ['preg'], care: ['diabetes'] }),
  h('Oolong', 'Camellia sinensis', ['Shine'], 'neutral', 'drying', 'B', 'Contains caffeine.'),
  h('Pericón', 'Tagetes lucida', ['Expand', 'Connect'], 'warming', 'drying', 'BS', 'Daisy family. Skip in pregnancy.', { scent: 'strong', avoid: ['preg', 'daisy'] }),
  h('Red Clover', 'Trifolium pratense', ['Release', 'Nourish'], 'cooling', 'moistening', 'OB', 'Plant estrogens. Not with hormone therapy, blood thinners or pregnancy.', { avoid: ['preg', 'hormone', 'thinner'] }),
  h('Saw Palmetto', 'Serenoa repens', ['Nourish'], 'warming', 'neutral', 'OB', 'Acts on hormones.', { avoid: ['preg', 'hormone'], care: ['thinner'] }),
  h('Slippery Elm', 'Ulmus rubra', ['Nourish'], 'cooling', 'moistening', 'B', 'At-risk tree. Use only sustainably sourced bark.', { avoid: ['preg'] }),
  h('Spearmint', 'Mentha spicata', ['Connect', 'Shine'], 'cooling', 'drying', 'BFS', 'Gentler than peppermint.'),
  h('Sweet Orange Peel', 'Citrus sinensis', ['Shine'], 'warming', 'drying', 'BFS', 'Can sting reactive skin.'),
  h('Thyme', 'Thymus vulgaris', ['Shine', 'Connect'], 'warming', 'drying', 'BS', 'Strong. Use a small share. Not in pregnancy.', { power: 'strong', scent: 'strong', avoid: ['preg'] }),
  h('Valerian', 'Valeriana officinalis', ['Connect', 'Release'], 'warming', 'drying', 'OB', 'Sleepiness. Care with sedatives. Earthy, strong smell.', { scent: 'strong', avoid: ['preg'], care: ['sedative'] }),
  h('Vanilla Bean', 'Vanilla planifolia', ['Nourish', 'Connect'], 'warming', 'neutral', 'OB', 'Gentle. Patch test.'),
  h('Violet Leaf', 'Viola odorata', ['Nourish', 'Release'], 'cooling', 'moistening', 'OB', 'Gentle. Patch test.'),
  h('White Peony', 'Paeonia lactiflora', ['Nourish', 'Release'], 'cooling', 'neutral', 'OBY', 'Care with blood thinners. Skip in pregnancy.', { avoid: ['preg'], care: ['thinner', 'hormone'] }),

  // ── Study only: listed so you can teach them, never put in a formula ────────
  h('Rue', 'Ruta graveolens', ['Release'], 'warming', 'drying', '', 'Studied for history and tradition only.', { mono: true }),
  h('Epazote', 'Dysphania ambrosioides', ['Release'], 'warming', 'drying', '', 'Study only until you write its monograph. The seeds and oil are toxic.'),
  h('Copal', 'Bursera spp.', ['Expand'], 'warming', 'drying', '', 'Incense for the room, not for skin.'),
];

// Coconut and castor cautions come from your carrier cards.
export const CARRIERS = [
  { name: 'Sunflower Oil', latin: 'Helianthus annuus', feel: 'light, glides; lymph work and sensitive skin', temp: 'neutral', max: 100, check: 'Goes rancid fast. Buy small and store it cool and dark.' },
  { name: 'Sesame Oil', latin: 'Sesamum indicum', feel: 'warming and grounding; cold, dry, scattered clients', temp: 'warming', max: 100, check: 'Ask about sesame allergy. Too warm for people who run hot.' },
  { name: 'Jojoba Oil', latin: 'Simmondsia chinensis', feel: 'liquid wax, very stable; face, scalp, every direction', temp: 'neutral', max: 100, check: 'Rare skin reactions. Patch test.' },
  { name: 'Coconut Oil', latin: 'Cocos nucifera', feel: 'cooling; hot, flushed, irritated clients', temp: 'cooling', max: 100, check: 'Solid below room temperature, so warm it first. Can clog pores on the face.' },
  { name: 'Castor Oil', latin: 'Ricinus communis', feel: 'thick, staying power; only a small part of a blend', temp: 'neutral', max: 20, check: 'It stains. Avoid castor packs in pregnancy.' },
  { name: 'Sweet Almond Oil', latin: 'Prunus dulcis', feel: 'softening, medium weight; heart and emotional blends', temp: 'neutral', max: 100, check: 'Tree nut. Ask about nut allergies.' },
];
