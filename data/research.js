/* Research tab: one-off questions that are not trips. Format in data/SCHEMA.md ("Research topics").
   Raw notes and sources: research/2026-12-23-korean-bbq.md and, for the order planner, research/2026-12-24-po-seok-jeong-order.md. Reviews are paraphrased. Costs are estimates: `food` is before tax and tip. */
window.TRAVEL_HUB = window.TRAVEL_HUB || {};
window.TRAVEL_HUB.research = (() => {
  const YELP = (id) => ['Yelp', 'https://www.yelp.com/biz/' + id];
  const TABLE = (id) => 'https://www.opentable.com/r/' + id;
  const TRIPADVISOR = (id) => ['Tripadvisor', 'https://www.tripadvisor.com/Restaurant_Review-g36669-' + id + '-Schaumburg_Illinois.html'];
  const CHARCOAL_LIST = ['Local’s charcoal list', 'https://chicago.com/guides/korean-bbq-with-charcoal-grills'];

  // the side-by-side: these are ordered the same way whether you pick sets or dishes
  const PANCAKE = { name: 'Seafood pancake', sub: 'haemul pajeon', qty: 1, prices: [18, 12.95] };
  const STEW = { name: 'Soybean stew', sub: 'doenjang jjigae', qty: 1, prices: [16, 13.95] };
  const COLD_NOODLES = { name: 'Cold noodles', sub: 'mul naengmyeon', qty: 1, prices: [15, 11.95] };
  const ADD_ONS = [
    { name: 'Dumplings', sub: 'mild eaters', qty: 0, prices: [10, 10.95] },
    { name: 'Beef bibimbap', sub: 'skipping the grill', qty: 0, prices: [16, 12.95] },
    { name: 'Spicy rice cakes', sub: 'spice lovers', qty: 0, prices: [15, 12.95] },
    { name: 'Beef tartare', sub: 'adventurous', qty: 0, prices: [25, 15.95] }
  ];

  /* The order planner: Po Seok Jeong's menu as read on 2026-12-24. `has` follows the menu's own descriptions, `swap` replaces a dish that a
     switch rules out, and `parts` replaces a whole set. Grill items are in cooking order: plain cuts first, because the sugar in marinades burns. */
  const PSJ_MENU = [
    { id: 'platter', name: 'Rib & Roll platter', menu: 'Rib & Roll BBQ Platter 립앤롤 콤보', note: 'fresh and marinated galbi, chuck flap tail, brisket, 8 jumbo shrimp', price: 159, course: 'grill', meat: 5, has: ['seafood'], parts: ['fresh-galbi', 'galbi', 'brisket', 'bulgogi', 'brisket'] },
    { id: 'top-galbi', name: 'Premium galbi', menu: 'Kkot Galbi 꽃갈비', note: 'their top short rib', price: 45, course: 'grill', meat: 1 },
    { id: 'fresh-galbi', name: 'Fresh galbi', menu: 'Saeng Galbi 생갈비', note: 'plain short rib', price: 42, course: 'grill', meat: 1 },
    { id: 'brisket', name: 'Thin brisket', menu: 'Chadolbaegi 차돌박이', price: 25, course: 'grill', meat: 1 },
    { id: 'tongue', name: 'Beef tongue', menu: 'Useol 우설', price: 25, course: 'grill', meat: 1 },
    { id: 'pork-belly', name: 'Pork belly', menu: 'Samgyeopsal 삼겹살', price: 23, course: 'grill', meat: 1, has: ['pork'], swap: ['brisket', 'bulgogi'] },
    { id: 'pork-shoulder', name: 'Thin pork shoulder', menu: 'Daepae Moksal 대패목살', price: 23, course: 'grill', meat: 1, has: ['pork'], swap: ['brisket'] },
    { id: 'pork-jowl', name: 'Pork jowl', menu: 'Hangjeongsal 항정살', price: 27, course: 'grill', meat: 1, has: ['pork'], swap: ['fresh-galbi'] },
    { id: 'duck', name: 'Duck breast', menu: 'Ori Gogi 오리고기', price: 30, course: 'grill', meat: 1 },
    { id: 'intestines', name: 'Beef intestines', menu: 'Gopchang 곱창', note: 'serves 2', price: 53, course: 'grill', meat: 2 },
    { id: 'bulgogi', name: 'Bulgogi', menu: '불고기', note: 'marinated beef', price: 25, course: 'grill', meat: 1 },
    { id: 'galbi', name: 'Marinated galbi', menu: 'Yangnyeom Galbi 양념갈비', note: 'short rib', price: 42, course: 'grill', meat: 1 },
    { id: 'pork-ribs', name: 'Marinated pork ribs', menu: 'Dwaeji Galbi 돼지갈비', price: 25, course: 'grill', meat: 1, has: ['pork'], swap: ['bulgogi'] },

    { id: 'seafood-pancake', name: 'Seafood pancake', menu: 'Haemul Pajeon 해물파전', price: 18, course: 'side', has: ['seafood'], swap: ['kimchi-pancake', 'japchae'] },
    { id: 'kimchi-pancake', name: 'Kimchi pancake', menu: 'Kimchijeon 김치전', price: 17, course: 'side', has: ['spicy'] },
    { id: 'steamed-egg', name: 'Steamed egg', menu: 'Gyeran-jjim 계란찜', price: 9, course: 'side' },
    { id: 'japchae', name: 'Glass noodles', menu: 'Japchae 잡채', price: 15, course: 'side' },
    { id: 'dumplings', name: 'Fried dumplings', menu: 'Gun Mandu 군만두', price: 10, course: 'side', has: ['pork'], swap: ['japchae'] },
    { id: 'corn-cheese', name: 'Truffle corn cheese', menu: '트러플 콘치즈', price: 15, course: 'side' },
    { id: 'wings', name: 'Soy garlic wings', menu: '간장양념 윙', note: '8 pieces', price: 13, course: 'side' },
    { id: 'rice-cakes', name: 'Spicy rice cakes', menu: 'Tteokbokki 떡볶이', note: 'with fish cakes', price: 15, course: 'side', has: ['spicy', 'seafood'] },
    { id: 'tartare', name: 'Beef tartare', menu: 'Yukhoe 육회', note: 'raw', price: 25, course: 'side' },
    { id: 'raw-crab', name: 'Soy-marinated crab', menu: 'Ganjang-gejang 간장게장', note: 'raw, serves 2', price: 50, course: 'side', has: ['seafood'] },
    { id: 'braised-ribs', name: 'Braised short ribs', menu: 'Galbi-jjim 갈비찜', note: 'serves 2', price: 70, course: 'side' },
    { id: 'bulgogi-hot-pot', name: 'Bulgogi hot pot', menu: 'Bulgogi Jeongol 불고기 전골', note: 'serves 2', price: 55, course: 'side' },
    { id: 'spicy-chicken', name: 'Spicy chicken', menu: 'Dak Galbi 닭갈비', note: 'serves 2', price: 55, course: 'side', has: ['spicy'] },
    { id: 'army-stew', name: 'Army stew', menu: 'Budae Jeongol 부대 전골', note: 'ham and sausage, serves 2', price: 42, course: 'side', has: ['pork', 'spicy'] },

    { id: 'soybean-stew', name: 'Soybean stew', menu: 'Chadol Doenjang-jjigae 차돌된장찌개', note: 'with brisket', price: 16, course: 'finish' },
    { id: 'kimchi-stew', name: 'Kimchi stew', menu: 'Kimchi-jjigae 김치찌개', note: 'with pork', price: 17, course: 'finish', has: ['pork', 'spicy'] },
    { id: 'tofu-stew', name: 'Soft tofu stew', menu: 'Sundubu-jjigae 순두부', note: 'seafood, beef or vegetable', price: 16, course: 'finish', has: ['spicy'] },
    { id: 'cold-noodles', name: 'Cold noodles', menu: 'Mul Naengmyeon 물냉면', note: 'in beef broth', price: 15, course: 'finish' },
    { id: 'spicy-noodles', name: 'Spicy cold noodles', menu: 'Bibim Naengmyeon 비빔냉면', price: 16, course: 'finish', has: ['spicy'], swap: ['cold-noodles'] },

    { id: 'lunch', name: 'Lunch special', menu: 'LA Galbi LA 갈비', note: 'with bibimbap, cold noodles, tofu stew or hangover soup', price: 25.99, course: 'plate' },
    { id: 'bibimbap', name: 'Vegetable bibimbap', menu: 'Bibimbap 비빔밥', note: 'or with tofu; the photo shows it with beef', price: 16, course: 'plate' },

    { id: 'soda', name: 'Soft drink', menu: 'Coke, Diet Coke, Sprite or sparkling water', price: 3, course: 'drink' },
    { id: 'beer', name: 'Terra beer', menu: '테라', note: 'the photo shows another beer', price: 8, course: 'drink' },
    { id: 'soju', name: 'Soju', menu: '소주', price: 13, course: 'drink' }
  ];

  /* Dish photos. They are not copied here: each loads from where it was published, `by` is the credit and `url` the page it is on.
     The restaurant has no photo of its bulgogi or drinks, so those are freely licensed ones from Wikimedia Commons. */
  const psjPhoto = (id, page) => {
    const at = (size, q) => 'https://static.wixstatic.com/media/' + id + '/v1/fill/w_' + size + ',h_' + size + ',al_c,q_' + q + '/dish.jpg';
    return { src: at(240, 80), big: at(900, 85), by: 'Po Seok Jeong', url: 'https://www.poseokjeongchicago.com/' + (page == null ? 'menu' : page) };
  };
  const commonsPhoto = (path, file, by) => {
    const at = (size) => 'https://thumb.wikimedia.org/wikipedia/commons/thumb/' + path + '/' + file + '/' + size + 'px-' + file;
    return { src: at(330), big: at(960), by: by, url: 'https://commons.wikimedia.org/wiki/File:' + file };
  };
  const PSJ_PHOTOS = {
    platter: psjPhoto('c84026_61324f28b19b43c48148aa17c8067e84~mv2.png'),
    'top-galbi': psjPhoto('91f67d_b2fdf66185a0403db9f0f49302aceca2~mv2.jpg'),
    'fresh-galbi': psjPhoto('91f67d_f92618420d0f4b028e32315e953cc81b~mv2.png'),
    brisket: psjPhoto('91f67d_7bf7e09b1abc45d187c1f5cdac4c5148~mv2.jpeg'),
    tongue: psjPhoto('91f67d_036c163879c344fca125abbedc05e78a~mv2.png'),
    'pork-belly': psjPhoto('91f67d_51810a9ef82f4909a442d2025420f850~mv2.png'),
    'pork-shoulder': psjPhoto('91f67d_6e05909317284e669b19a9273d0164a1~mv2.png'),
    'pork-jowl': psjPhoto('c84026_5c627716836444d2823d399a17b8ceca~mv2.png'),
    duck: psjPhoto('c84026_4c9866aee091487bb951e631eb22f7f8~mv2.png'),
    intestines: psjPhoto('91f67d_3e0c982fb9604e32bbff2e6584c49494~mv2.png'),
    galbi: psjPhoto('c84026_10c20fe8e0f44b0589ce419b517d60f9~mv2.png'),
    'pork-ribs': psjPhoto('c84026_4fb62caa05734d458a93672122905a0d~mv2.png'),
    'seafood-pancake': psjPhoto('91f67d_aeaa09c0e72c4f24b26850caea2c0e42~mv2.png'),
    'kimchi-pancake': psjPhoto('91f67d_bb1227679e1e473dbbbf6471f4e117c4~mv2.png'),
    'steamed-egg': psjPhoto('91f67d_54fc4f54ab4f4c6aac754b19c427d9a0~mv2.png'),
    japchae: psjPhoto('91f67d_b3f3e6fb9db340b5ad3429ae441f1718~mv2.jpeg'),
    dumplings: psjPhoto('91f67d_5a73a930e1004672b163fa3b4ba3020a~mv2.jpeg'),
    'corn-cheese': psjPhoto('91f67d_ab0b71d8b4734b848924073fea89edaa~mv2.png'),
    wings: psjPhoto('91f67d_52e3301432ab4cb6b3c5799e94cc5eec~mv2.png'),
    'rice-cakes': psjPhoto('91f67d_8d8d987b32cd4f7aa0ea11f38b4f02b1~mv2.png'),
    tartare: psjPhoto('91f67d_7c180804908648c2b4e76de1864045e1~mv2.jpg'),
    'raw-crab': psjPhoto('c84026_4a9c0fdb94744c07848cc0fc9c3b6ecc~mv2.png'),
    'braised-ribs': psjPhoto('91f67d_bc58b1dd4aa240f791c258bf9299a907~mv2.jpg'),
    'bulgogi-hot-pot': psjPhoto('91f67d_8bdc2e58736649e2a6e086598dff0a56~mv2.png'),
    'spicy-chicken': psjPhoto('91f67d_4d3dd91ab2084e81ba4fb4ee673b029e~mv2.jpg'),
    'army-stew': psjPhoto('91f67d_78c596e2ebee4e89b61534f99f26d073~mv2.png'),
    'soybean-stew': psjPhoto('91f67d_988e1aa7be3b4292b55974b148cc5e48~mv2.png'),
    'kimchi-stew': psjPhoto('91f67d_8db51fdf3ddf4e279c62cdb47d78115d~mv2.png'),
    'tofu-stew': psjPhoto('91f67d_c2631aa6fcf34ac39a918f44afac8ebc~mv2.png'),
    'cold-noodles': psjPhoto('91f67d_f1f92d7546b143ae8db1bb6b9296a3ce~mv2.png'),
    'spicy-noodles': psjPhoto('91f67d_37fe2cdb903347c88887183829c93822~mv2.png'),
    bibimbap: psjPhoto('91f67d_e920a5f3563f4b619c2f8ba8f2e14288~mv2.png'),
    lunch: psjPhoto('91f67d_c1c7a97c4be0490f9638c097c8eda740~mv2.png', ''),
    bulgogi: commonsPhoto('c/ce', 'Bulgogi_2.jpg', 'National Institute of Korean Language, CC BY-SA 2.0 KR'),
    soda: commonsPhoto('b/bb', '2_cans_of_Coca-Cola_Zero_Sugar_20220124.jpg', 'Solomon203, CC BY-SA 4.0'),
    beer: commonsPhoto('0/05', 'Glass_of_beer.jpg', 'dana robinson, CC BY-SA 2.0'),
    soju: commonsPhoto('6/65', 'Bottle_soju.jpg', 'gteddy, CC0')
  };
  PSJ_MENU.forEach((d) => { d.photo = PSJ_PHOTOS[d.id]; });

  // no steamed egg: it came free with the meat on Dec 24
  const PSJ_SHARED = ['seafood-pancake', 'soybean-stew', 'cold-noodles', 'cold-noodles', 'corn-cheese', 'kimchi-pancake', 'dumplings'];

  const order = {
    place: 'po-seok-jeong', checked: '2026-12-24', min: 4, max: 10,
    title: 'What to order at Po Seok Jeong',
    sub: 'Seven ways to order, scaled from what filled six of us on Dec 24. Pick one, then switch things on or off: the dishes and every price follow. Prices are from the restaurant’s menu, plus 30% for tax and tip.',
    basis: { people: 6, meat: 5, shared: 4, note: 'what filled six of us at a late lunch on Dec 24' },   // every preset scales from this meal
    menu: PSJ_MENU,
    // dishes are added in this order until the group has enough
    presets: [
      { id: 'usual', label: 'The usual', tag: 'Based on what we ate', why: 'For six, this is exactly what we had: the platter, a kimchi pancake, corn cheese and two kinds of cold noodles. Other group sizes scale from it.',
        grill: ['platter', 'bulgogi', 'pork-belly', 'brisket', 'galbi', 'pork-ribs'], shared: ['kimchi-pancake', 'cold-noodles', 'spicy-noodles', 'corn-cheese', 'soybean-stew', 'seafood-pancake', 'cold-noodles'] },
      { id: 'full', label: 'Everyone full', tag: 'Best value on beef', extra: 1,
        why: 'One extra meat order in case you’re hungrier than we were. It’s nearly all bulgogi and thin brisket at $25, with little pork. The platter costs more per order, so it’s an optional switch below.',
        grill: ['bulgogi', 'brisket', 'bulgogi', 'brisket', 'pork-belly', 'bulgogi', 'brisket', 'bulgogi', 'brisket', 'bulgogi', 'pork-belly', 'brisket', 'bulgogi', 'brisket'],
        shared: ['soybean-stew', 'cold-noodles', 'cold-noodles', 'seafood-pancake', 'corn-cheese', 'kimchi-pancake', 'dumplings'] },
      { id: 'value', label: 'Lower cost', why: 'About the same amount of food as the usual, from the cuts that cost $23 to $25.',
        grill: ['brisket', 'pork-belly', 'bulgogi', 'pork-shoulder', 'brisket', 'pork-belly', 'bulgogi', 'pork-ribs'], shared: ['dumplings', 'soybean-stew', 'cold-noodles', 'cold-noodles', 'corn-cheese', 'kimchi-pancake'] },
      { id: 'variety', label: 'A bit of everything', why: 'A different cut with every order, plus the beef tartare that food writer Dennis Lee liked.',
        grill: ['galbi', 'brisket', 'pork-belly', 'tongue', 'bulgogi', 'duck', 'pork-jowl', 'pork-ribs', 'fresh-galbi', 'pork-shoulder', 'top-galbi'], shared: ['tartare', 'seafood-pancake', 'spicy-noodles', 'soybean-stew', 'cold-noodles', 'corn-cheese', 'dumplings'] },
      { id: 'galbi', label: 'Short rib splurge', why: 'Heavy on galbi, including their top cut at $45 an order.',
        grill: ['top-galbi', 'platter', 'galbi', 'top-galbi', 'fresh-galbi', 'galbi'], shared: PSJ_SHARED },
      { id: 'big', label: 'Big appetites', why: 'Two or three more meat orders than we needed, for dinner or a hungrier table.', extra: 2,
        grill: ['platter', 'platter', 'bulgogi', 'pork-belly', 'brisket', 'galbi', 'pork-ribs'], shared: PSJ_SHARED },
      { id: 'lunch', label: 'Lunch specials', tag: 'Ask first', why: 'A plate each: LA galbi with bibimbap, cold noodles, tofu stew or hangover soup. Sold on weekdays from 11:30 to 3, but not on holidays, so ask whether today counts.',
        each: 'lunch', grill: ['brisket', 'bulgogi'], shared: [] }
    ],
    toggles: [
      { id: 'pork', label: 'No pork', avoid: 'pork' },
      { id: 'spicy', label: 'No spicy', avoid: 'spicy' },
      { id: 'seafood', label: 'No seafood', avoid: 'seafood' },
      { id: 'platter', label: 'Rib & Roll platter', note: 'for 5 meat orders', set: 'platter' },
      { id: 'meat', label: 'More meat', note: '2 more orders', meat: 2 },
      { id: 'sides', label: 'More sides', note: '3 more dishes', sides: 3 },
      { id: 'veg', label: 'One vegetarian', note: 'bibimbap, not meat', instead: 'bibimbap' },
      { id: 'soda', label: 'Soft drinks', note: 'one each', each: 'soda' }
    ],
    sides: ['japchae', 'dumplings', 'corn-cheese', 'wings', 'kimchi-pancake', 'steamed-egg'],
    why: [
      'That’s less than the usual advice. Dining guides say one meat order each, and two nearby restaurants’ group sets come to 1 and 1¼ each.',
      'Order this first, and add meat only if you’re still hungry. For dinner or a hungrier group, start with Big appetites.',
      'The Rib & Roll platter counts as five meat orders. The menu’s heading says it serves 4 to 5. With four shared dishes and a free steamed egg, it fed six of us.',
      'Is the platter worth it? Its two galbi and brisket cost $109 on their own, so the chuck flap tail and 8 shrimp come to about $50 if the portions match. That’s fair if you want short rib, but five $25 orders cost $34 less.',
      'Small side dishes (banchan) come with the meal, so “More sides” means extra dishes you pay for.'
    ],
    ask: [
      'Will we be at one grill or two? With two, ask them to split the platter.',
      'How much meat comes on the Rib & Roll platter? The menu gives no weights, and you can always add more later.',
      'Is the $25.99 lunch special on today?',
      'Does the steamed egg still come free with the meat? Ours did on Dec 24.',
      'Do you add a tip for a group of six? These totals already include about 20%.'
    ]
  };

  const koreanBBQ = {
    id: 'korean-bbq',
    label: 'Korean BBQ',
    title: 'Authentic Korean BBQ',
    ask: 'A late lunch in the north or west suburbs, ranked by what reviewers and food writers say about the food and how authentic it is.',
    facts: ['Booked: Po Seok Jeong', 'Thu Dec 24, 1:45 PM', '6 people'],
    checked: '2026-12-23',
    slot: 'Thursday at 1:30 PM',
    booked: 'Table for six',
    party: {
      size: 6, addOn: 0.3,
      note: 'Costs are estimates for six adults: a set menu where there is one, otherwise about seven meat orders and three shared dishes. They add 30%, for roughly 10% tax and a 20% tip, and leave out drinks. We ate less than that at Po Seok Jeong, so use them to compare places.'
    },

    order: order,

    sideBySide: {
      title: 'Lunch for six, side by side',
      places: ['po-seok-jeong', 'new-seoul'],
      names: ['Po Seok Jeong', 'New Seoul'],
      sub: 'Priced from both menus with 30% added for tax and tip. Change any amount and both totals update; bold marks the lower price. The cards below use the set order, rounded to $10. These amounts are from before we went, and come to about two meat orders more than we ate.',
      views: [
        {
          id: 'sets', label: 'Sets',
          about: [
            ['Rib & Roll platter, $159', 'Fresh galbi, marinated galbi, chuck flap tail, brisket and 8 jumbo shrimp.'],
            ['Combination platter, $69.95', 'Bulgogi, rib fingers and pork belly.']
          ],
          groups: [
            { label: 'The sets', items: [
              { name: 'Rib & Roll platter', sub: 'Po Seok Jeong', qty: 1, prices: [159, null], grill: 5 },
              { name: 'Combination platter', sub: 'New Seoul', qty: 2, prices: [null, 69.95], grill: 3 }
            ] },
            { label: 'Add at Po Seok Jeong', items: [
              { name: 'Pork belly', sub: 'samgyeopsal', qty: 1, prices: [23, null], grill: 1 },
              { name: 'Bulgogi', sub: 'marinated beef', qty: 1, prices: [25, null], grill: 1 }
            ] },
            { label: 'Add at New Seoul', items: [
              { name: 'Galbi', sub: 'beef short ribs', qty: 1, prices: [null, 38.95], grill: 1 },
              { name: 'Beef brisket', sub: 'chadolbaegi', qty: 0, prices: [null, 28.95], grill: 1 }
            ] },
            { label: 'Same at both', items: [PANCAKE, STEW, COLD_NOODLES] },
            { label: 'Likely add-ons', items: ADD_ONS }
          ],
          why: [
            'The extra meat evens out the sets. Both tables get galbi, bulgogi and pork belly, with seven orders to grill at each.',
            'New Seoul’s set is the bargain. Its rib fingers and pork belly cost $58.90 on their own, so the bulgogi adds about $11 if the portions match.',
            'Po Seok Jeong’s set has pricier cuts and shrimp. With the extra meat it comes to $333, about the same as ordering by the dish.',
            'Sets only, with the same shared dishes: two at Po Seok Jeong are about $477, and three at New Seoul about $323.',
            'Order the sets first. Once you see how big they are, decide on the extra meat.'
          ]
        },
        {
          id: 'dishes', label: 'By the dish',
          groups: [
            { label: 'To start', items: [PANCAKE] },
            { label: 'Grill first: no marinade', items: [
              { name: 'Beef brisket', sub: 'chadolbaegi', qty: 2, prices: [25, 28.95], grill: 1 },
              { name: 'Pork belly', sub: 'samgyeopsal', qty: 2, prices: [23, 28.95], grill: 1 }
            ] },
            { label: 'Grill next: marinated', items: [
              { name: 'Galbi', sub: 'beef short ribs', qty: 2, prices: [42, 38.95], grill: 1 },
              { name: 'Pork ribs', sub: 'dwaeji galbi', qty: 1, prices: [25, 31.95], grill: 1 }
            ] },
            { label: 'To finish', items: [STEW, COLD_NOODLES] },
            { label: 'Likely add-ons', items: ADD_ONS.concat({ name: 'Fresh galbi', sub: 'splurge', qty: 0, prices: [42, 39.95], grill: 1 }) }
          ],
          why: [
            'Both sell every dish here on its own, so no platters of unknown size are involved. Neither menu gives portion sizes.',
            'Po Seok Jeong charges less for brisket and pork, and New Seoul less for galbi and most shared dishes, so the suggested order comes out $14 apart.',
            'New Seoul grills over oak charcoal and Po Seok Jeong on gas. New Seoul’s pork ribs also have chili paste in the marinade.',
            'Grill the unmarinated cuts first, because the sugar in the marinades burns.'
          ]
        }
      ]
    },

    tierText: {
      S: 'At least 4.5 on Google, praised as authentic or home-style, and backed up elsewhere: by a food writer, or by 4.6 or more on Yelp from hundreds of reviews.',
      A: 'At least 4.5 on Google and vouched for by Korean diners or people who have lived in Korea, but without that second source.',
      B: 'Traditional, but ratings are lower or split, or the same complaints keep coming up.',
      C: 'All you can eat. Fun and good value, but less traditional, or with weaker ratings.'
    },

    places: [
      {
        id: 'po-seok-jeong', name: 'Po Seok Jeong', tier: 'S', town: 'Park Ridge', address: '2638 Dempster St, Park Ridge, IL 60068',
        phone: '(224) 580-2910', url: 'https://www.poseokjeongchicago.com/', tags: ['Gas grills'],
        ratings: [['Google', 4.8, 544], ['Yelp', 4.8, 28]],
        says: 'Food writer Dennis Lee was won over by the side dishes: varied, unusual, with well-aged radish kimchi. A repeat visitor calls it truly authentic. Staff will grill for you, or the kitchen can.',
        order: 'Galbi ($42 to $45), steamed egg ($9), beef tartare ($25), duck breast ($30), raw marinated crab ($50).',
        gripes: 'Not cheap. One reviewer found the room hot and another flagged cleanliness.',
        links: [YELP('po-seok-jeong-park-ridge'), ['The Party Cut review', 'https://thepartycut.substack.com/p/hey-baby-we-like-it-raw']],
        open: { status: 'yes', label: 'Booked for 1:45 PM', hours: '11 AM to 10 PM', confirmed: false },
        booking: 'Booked for 1:45 PM.',
        cost: {
          food: 256, from: 'menu', url: 'https://www.poseokjeongchicago.com/menu',
          how: 'The $159 Rib & Roll platter, pork belly, bulgogi, a pancake, soybean stew and cold noodles.',
          alt: 'What six of us ate came to about $290. Six $25.99 weekday lunch specials would be about $200, but its site says they exclude holidays.'
        }
      },
      {
        id: 'jin-soo', name: 'Jin Soo Korean BBQ', tier: 'S', town: 'Niles', address: '8788 W Dempster St, Niles, IL 60714',
        phone: '(847) 376-8558', url: 'https://jinsookoreanbbq.com/', tags: ['Gas grills'],
        ratings: [['Google', 4.6, 374], ['Yelp', 4.4, 85]],
        says: 'NBC 5 food reporter Steve Dolinsky says it became his favorite right away. Reviewers praise the meat quality, the four dipping sauces, and staff who help with the grilling.',
        order: 'The Jin Soo Sung Chan set ($50.95 each, three people or more): five cuts of beef, side dishes, steamed egg, stew and fried rice. Also the marinated short rib and seafood pancake.',
        gripes: 'Pricey. Some find the marinades and stews sweet, and a few describe slow or argumentative service.',
        links: [YELP('jin-soo-korean-bbq-niles'), ['NBC 5 review', 'https://www.nbcchicago.com/the-food-guy/the-food-guy-jin-soo-bbq/3685097/']],
        open: { status: 'yes', label: 'Open until 2:30', hours: '11:30 AM to 2:30 PM, then 4:30 to 9:30 PM', confirmed: true },
        booking: 'Takes reservations by phone.',
        cost: {
          food: 305.7, from: 'menu', url: 'https://jinsookoreanbbq.com/',
          how: 'Six Jin Soo Sung Chan sets at $50.95, which one reviewer had at lunch.'
        }
      },
      {
        id: 'chungkiwa', name: 'Chungkiwa', tier: 'S', town: 'Mount Prospect', address: '1658 W Algonquin Rd, Mount Prospect, IL 60056',
        phone: '(847) 806-1633', url: 'https://chungkiwa-restaurant.com/', tags: [],
        ratings: [['Google', 4.7, 949], ['Yelp', 4.7, 530]],
        says: 'The steadiest scores on the list: 4.7 on both sites. Someone who eats at a lot of Korean restaurants calls it probably the best they have had in the US. Homemade kimchi, kind owners, free ice cream.',
        order: 'Kalbi (it can sell out, so ask when you call), beef tongue, the Chungkiwa BBQ special, cold noodles.',
        gripes: 'Service can be slow, and one longtime customer had a very bad visit about five months ago.',
        links: [YELP('chungkiwa-restaurant-mount-prospect'), CHARCOAL_LIST],
        open: { status: 'tight', label: 'Lunch ends at 2', hours: '11:30 AM to 2 PM, then 5 to 10 PM', confirmed: false },
        booking: 'Call. A reviewer advises booking ahead.',
        cost: {
          food: 240, from: 'guess', url: 'https://chungkiwa-restaurant.com/menu/',
          how: 'No barbecue prices posted. Its cold noodles cost about the same as New Seoul’s, so this borrows New Seoul’s estimate. Diners report $20 to $60 each.'
        }
      },
      {
        id: 'hwang-soh', name: 'Hwang Soh Grill', tier: 'S', town: 'Morton Grove', address: '5819 Dempster St, Morton Grove, IL 60053',
        phone: '(847) 983-4988', url: '', tags: ['Offal specialist'],
        ratings: [['Google', 4.6, 802], ['Yelp', 4.7, 210]],
        says: 'The place for gopchang (grilled intestines). A reviewer born in Korea calls it exceptionally authentic and maybe the best Korean restaurant in the suburbs.',
        order: 'Gopchang, daechang and makchang, brisket, corn cheese, and fried rice to finish.',
        gripes: 'It is built around offal, so it suits adventurous tables best.',
        links: [YELP('hwang-soh-grill-morton-grove-2')],
        open: { status: 'no', label: 'Opens at 4 PM', hours: '4 to 10 PM', confirmed: false },
        booking: 'Google shows a “Reserve a table” button.',
        cost: {
          food: 243, from: 'guess', url: 'https://places.singleplatform.com/hwang-soh-korean-grill/menu',
          how: 'Seven meats at about $30 and three sides, from an undated listing. It has no gopchang prices, so those are assumed to match Gopchang Story’s.'
        }
      },
      {
        id: '336', name: '336 Korean BBQ', tier: 'A', town: 'Niles', address: '8357 W Golf Rd, Niles, IL 60714',
        phone: '(224) 251-7067', url: 'https://www.336k-bbq.com/', tags: [],
        ratings: [['Google', 4.8, 474], ['Yelp', 4.5, 107]],
        says: 'A Yelp reviewer who says they are Korean puts it at the top of their Chicago list, and a Google reviewer drove an hour and a half for it. Staff do the grilling and explain the dishes.',
        order: 'Pork belly (the most mentioned dish), pork jowl, king kalbi, steamed egg.',
        gripes: 'Busy: one guide warns of 30 to 60 minute waits at weekend dinners without a reservation.',
        links: [YELP('336-korean-wet-aging-bbq-house-niles')],
        open: { status: 'no', label: 'Opens at 4 PM', hours: '4 to 10:30 PM (weekends from 11:30 AM)', confirmed: false },
        booking: 'Its site asks for 24 hours’ notice, or a phone call for the same day.',
        cost: {
          food: 239.9, from: 'menu', url: 'https://drive.google.com/file/d/1jFjn2iq8nLz2CwI2W1tQiuTl7rp1P0hO/view',
          how: 'Seven half-pound meats (two marinated galbi, a brisket and four cuts of Berkshire pork), a pancake, corn cheese and a tofu stew.'
        }
      },
      {
        id: 'kbbq', name: 'KBBQ', tier: 'A', town: 'Palatine', address: '1925 S Plum Grove Rd, Palatine, IL 60067',
        phone: '(847) 485-7072', url: 'https://www.bestkbbq.com/', tags: [],
        ratings: [['Google', 4.8, 524], ['Yelp', 4.4, 'about 80']],
        says: 'A Korean family calls it one of their favorites, and another diner noticed that every other table was Korean. A lifelong Korean barbecue eater says the marinated galbi may be their favorite ever.',
        order: 'Marinated galbi and the meat combos.',
        gripes: 'One visitor complained of heavy MSG.',
        links: [YELP('k-bbq-palatine')],
        open: { status: 'tight', label: 'Lunch ends at 2', hours: '11:30 AM to 2 PM, then 4 to 10 PM', confirmed: false },
        booking: 'Call to ask.',
        cost: {
          food: 293, from: 'menu', url: 'https://www.bestkbbq.com/order',
          how: 'Three marinated galbi, brisket, bulgogi, two pork belly, a pancake, steamed egg and kimchi stew, at its online-order prices.'
        }
      },
      {
        id: 'new-seoul', name: 'New Seoul Korean Charcoal BBQ', tier: 'A', town: 'Des Plaines', address: '638 W Algonquin Rd, Des Plaines, IL 60016',
        phone: '(847) 439-3720', url: 'https://www.newseoulcharcoalbbq.com/', tags: ['Oak charcoal'],
        ratings: [['Google', 4.5, 668], ['Yelp', 4.1, 304]],
        says: 'The one suburban place here confirmed to cook over wood charcoal. A reviewer who lived in Korea says it took them right back. Family-run, with side dishes that keep getting refilled.',
        order: 'Marinated kalbi, the combination platter, assorted jeon (savory pancakes), oxtail soup, cold noodles.',
        gripes: 'A small, dated room, and a bit pricey.',
        links: [YELP('new-seoul-korean-charcoal-bbq-des-plaines'), CHARCOAL_LIST],
        open: { status: 'tight', label: 'BBQ may start at 3', hours: '11 AM to 10 PM', confirmed: false },
        booking: 'Yelp says it takes reservations.',
        cost: {
          food: 217.7, from: 'menu', url: 'https://www.newseoulcharcoalbbq.com/menu',
          how: 'Two combination platters ($69.95 each), marinated kalbi, a pancake, soybean stew and cold noodles.',
          alt: 'These are dinner-menu prices, posted for after 3 PM on weekdays.'
        }
      },
      {
        id: 'mothers-apron', name: 'Mother’s Apron', tier: 'A', town: 'Deer Park', address: '21720 W Long Grove Rd Ste D, Deer Park, IL 60010',
        phone: '(224) 662-4974', url: 'https://www.mothersapronbbq.com/', tags: [],
        ratings: [['Google', 4.8, 337], ['OpenTable', 4.8, 122]],
        says: 'The polished option: a modern room and strong service. A diner who says they are Korean and a tough critic rated the food highly. Guests rave about the wagyu and brisket.',
        order: 'The hanjeongsik, a traditional set meal for two ($84 with pork or fish, $120 for the signature), wagyu, brisket, pork belly.',
        gripes: 'Side dishes can be slow when it is busy, and a few people report weak service.',
        links: [['OpenTable reviews', 'https://www.opentable.com/r/mothers-apron-korean-cuisine-deer-park']],
        open: { status: 'yes', label: 'Open until 2:30', hours: '11:30 AM to 2:30 PM, then 5 to 9:30 PM', confirmed: false },
        booking: 'Takes reservations on OpenTable.', bookUrl: TABLE('mothers-apron-korean-cuisine-deer-park'),
        cost: {
          food: 391.9, from: 'menu', url: 'https://www.mothersapronbbq.com/menu',
          how: 'The King Set for four ($255.95) and the Queen Set for two ($135.95).',
          alt: 'Ordering by the dish is nearer $400, and lunch plates are $23 to $28 each.'
        }
      },
      {
        id: 'san-soo-gab-san', name: 'San Soo Gab San', tier: 'B', town: 'Chicago, Lincoln Square', address: '5247 N Western Ave, Chicago, IL 60625',
        phone: '(773) 334-1589', url: 'https://ssgsbbq.com/', tags: ['Charcoal'],
        ratings: [['Google', 4.0, 1679], ['Yelp', 3.4, 'about 1,490']],
        says: 'Critics still love it: The Infatuation gives it 8.0, the top score among its tabletop-grill picks in the city, for charcoal grilling and 25-plus side dishes. Diner ratings are much lower.',
        order: 'Wang kalbi, bulgogi, marinated short rib, yukgaejang (spicy beef soup).',
        gripes: 'Slow or inattentive service comes up often, and one reviewer says it now feels like a toned-down version for non-Koreans.',
        links: [YELP('san-soo-gab-san-chicago'), ['The Infatuation', 'https://www.theinfatuation.com/chicago/guides/the-best-korean-barbecue-in-chicago'], CHARCOAL_LIST],
        open: { status: 'yes', label: 'Open at 1:30', hours: '11 AM to 10 PM', confirmed: false },
        booking: 'Takes reservations on OpenTable.', bookUrl: TABLE('san-soo-gab-san-chicago'),
        cost: {
          food: 293.94, from: 'menu', url: 'https://ssgsbbq.com/',
          how: 'Six Group Specials at $48.99, for parties of five or more: your choice of meats plus pancake, dumplings, japchae and bean paste soup.'
        }
      },
      {
        id: 'koreana', name: 'Koreana', tier: 'B', town: 'Schaumburg', address: '1123 N Salem Dr, Schaumburg, IL 60194',
        phone: '(847) 882-3690', url: 'https://koreanaschaumburg.com/', tags: [],
        ratings: [['Google', 4.6, 539], ['Yelp', 4.1, 'about 290']],
        says: 'Big portions and good value. One regular who stops in whenever they pass through says everything feels authentic.',
        order: 'The B1 premium combo, bulgogi, galbi, pork belly, seafood pancake.',
        gripes: 'Help at the grill is hit or miss: one reviewer had to work it out alone.',
        links: [YELP('koreana-schaumburg')],
        open: { status: 'no', label: 'Opens at 4 PM', hours: '4 to 9:30 PM', confirmed: true },
        booking: 'Takes reservations. Call.',
        cost: {
          food: 233, from: 'reported', url: 'https://koreana-restaurant.res-menu.net/menu',
          how: 'Three BBQ Combos ($63 each), a pancake and two cold noodles, from the community-run menu page Google links to.'
        }
      },
      {
        id: 'gangnam', name: 'Gangnam Korean BBQ', tier: 'B', town: 'Schaumburg', address: '317 S Roselle Rd, Schaumburg, IL 60193',
        phone: '(847) 466-5012', url: 'https://www.gangnamkbbqschaumburg.com/', tags: ['Halal options'],
        ratings: [['Google', 4.7, 738], ['Yelp', '4.0 to 4.2', '']],
        says: 'Good-value meat combos and wagyu. Opinions split on authenticity: one reviewer calls it the real thing, another says it is adjusted for American tastes but still good.',
        order: 'The meat combos and the wagyu.',
        gripes: 'Whether it feels authentic depends on who you ask.',
        links: [TRIPADVISOR('d34555961-Reviews-Gangnam_Korean_BBQ')],
        open: { status: 'no', label: 'Opens at 4 PM', hours: '4 to 11 PM', confirmed: false },
        booking: 'Call to ask.',
        cost: {
          food: 210, from: 'menu', url: 'https://www.gangnamkbbqschaumburg.com/menu',
          how: 'Taste of Seoul for four ($140) and for two ($70).'
        }
      },
      {
        id: 'gopchang-story', name: 'Gopchang Story', tier: 'B', town: 'Glenview', address: '1735 Milwaukee Ave Ste 201, Glenview, IL 60025',
        phone: '(224) 567-8262', url: 'https://www.gopchangchicago.com/', tags: ['Offal specialist'],
        ratings: [['Google', 4.3, 324]],
        says: 'Another gopchang house, also liked for its hotpot and beef tartare. Some call the portions generous and the prices fair.',
        order: 'Gopchang, the hotpot, beef tartare, tteokbokki.',
        gripes: 'Others complain about high prices, and some find the food greasy.',
        links: [YELP('gopchang-story-korean-bbq-glenview')],
        open: { status: 'unknown', label: 'Hours not found', hours: 'Its site says 11 AM to 10 PM on Thursdays', confirmed: false },
        booking: 'Listings say yes. Call.',
        cost: {
          food: 197.9, from: 'menu', url: 'https://www.gopchangchicago.com/menus',
          how: 'Two sets for three ($98.95 each), built around beef intestines.'
        }
      },
      {
        id: '92-town', name: '92 Town Korean BBQ', tier: 'B', town: 'Schaumburg', address: '243 W Golf Rd, Schaumburg, IL 60195',
        phone: '(847) 519-1717', url: '', tags: [],
        ratings: [['Google', 4.6, 2553], ['Yelp', 3.7, ''], ['Tripadvisor', 3.2, 27]],
        says: 'Steve Dolinsky picked it in 2017 and again in 2022 for its kalbi and pajeon (scallion pancake). Google diners agree, Yelp and Tripadvisor much less so.',
        order: 'Kalbi and pajeon.',
        gripes: 'Rude service is a repeated theme, prices draw complaints, and a local Korean reviewer calls the food mediocre.',
        links: [TRIPADVISOR('d10041356-Reviews-92_Town_Korean_BBQ'), ['Dolinsky, 2017', 'https://stevedolinsky.com/korean-bbq-schaumburg'], ['NBC 5, 2022', 'https://www.nbcchicago.com/news/local/the-food-guy-korean-cuisine/2825483/']],
        open: { status: 'yes', label: 'Open at 1:30', hours: '11:30 AM to 10 PM', confirmed: false },
        booking: 'Call to ask.',
        cost: {
          food: 265.96, from: 'menu', url: 'https://www.toasttab.com/local/order/92town',
          how: 'One of each combo for two ($81 to $84) and a seafood pancake.'
        }
      },
      {
        id: 'mr-kimchi', name: 'Mr. Kimchi', tier: 'C', town: 'Niles', address: '8526 W Golf Rd J, Niles, IL 60714',
        phone: '(224) 580-2089', url: 'https://www.kimchibbq.com/', tags: ['All you can eat'],
        ratings: [['Google', 4.8, 1731], ['Yelp', 4.4, 168]],
        says: 'The best-rated all-you-can-eat spot here. People come for the service and the value, not tradition.',
        order: 'Galbi and garlic pork belly.',
        gripes: '',
        links: [],
        open: { status: 'yes', label: 'Open until 3', hours: 'Noon to 3 PM, then 5 to 11:30 PM', confirmed: true },
        booking: 'Call to ask.',
        cost: {
          food: 143.94, from: 'menu', url: 'https://www.kimchibbq.com/',
          how: 'Six weekday lunches at $23.99, noon to 3 PM. An 18% tip is added automatically.',
          alt: 'At the regular $31.95 it would be about $250.'
        }
      },
      {
        id: 'kow', name: 'KOW', tier: 'C', town: 'Des Plaines', address: '1518 Market St, Des Plaines, IL 60016',
        phone: '(847) 376-8297', url: 'https://kowgrill.com/', tags: ['All you can eat'],
        ratings: [['Google', 4.6, 459], ['Yelp', 4.2, 71]],
        says: 'A fun all-you-can-eat spot.',
        order: '', gripes: '',
        links: [YELP('kow-des-plaines')],
        open: { status: 'yes', label: 'Open at 1:30', hours: '11 AM to 9 PM', confirmed: true },
        booking: 'Google shows a “Reserve a table” button.',
        cost: {
          food: 210, from: 'reported', url: 'https://www.atly.com/location/KOW',
          how: 'Six at about $35, which reviewers paid at dinner. One listing says $33, and no lunch price turned up.'
        }
      },
      {
        id: 'seocho-garden', name: 'Seocho Garden', tier: 'C', town: 'Lisle', address: '1600 Maple Ave C, Lisle, IL 60532',
        phone: '(630) 515-0033', url: '', tags: ['All you can eat', 'West suburbs'],
        ratings: [['Google', 3.9, 607], ['Yahoo Local', 3.0, 264]],
        says: 'The only west-suburban place that made the list. Several people call it authentic, including one who lived in Korea, but its scores are the weakest here.',
        order: 'All-you-can-eat barbecue, about $40 a person.',
        gripes: 'Thin staffing, and one reviewer thought it was expensive for the amount of meat.',
        links: [YELP('seocho-garden-lisle-2')],
        open: { status: 'yes', label: 'Open at 1:30', hours: '11:30 AM to 7 PM', confirmed: true },
        booking: 'Call to ask.',
        cost: {
          food: 240, from: 'reported', url: 'https://www.atly.com/location/SeochoGarden',
          how: 'Six at about $40, from a listing that also mentions an automatic 18% tip.'
        }
      },
      {
        id: 'iron-age', name: 'Iron Age', tier: 'C', town: 'Glenview', address: '4513 W Lake Ave, Glenview, IL 60025',
        phone: '(847) 813-6029', url: 'https://ironagekoreansteakhouse.com/', tags: ['All you can eat'],
        ratings: [['Google', 4.2, 1940], ['Yelp', 3.9, '700+']],
        says: 'A chain with a huge meat selection and late hours. Good for a loud group night out.',
        order: 'Bulgogi and pork.',
        gripes: 'Loud music, and the lowest scores of the three north-suburban all-you-can-eat spots.',
        links: [],
        open: { status: 'yes', label: 'Open at 1:30', hours: '11 AM to midnight', confirmed: false },
        booking: 'Waitlist only.',
        cost: {
          food: 168, from: 'reported', url: 'https://www.yelp.com/questions/iron-age-korean-steakhouse-is-there-a-lunch-price-or-is-it-all-the-same/0uQHeGihZi_VSy4ewqn0yA',
          how: 'Six weekday lunches at $28, served until 2:30, from the owner’s year-old answer on Yelp.',
          alt: 'At the $35 dinner price it would be about $270.'
        }
      }
    ],

    notes: [
      '“Posted prices” come from the restaurant’s own menu and “Reported prices” from listings or reviewers. “Rough guess” means no usable barbecue menu turned up.',
      'Reddit, LTHForum and most Yelp pages block automated reading. Nothing here comes from Reddit, and Yelp scores come from search results.',
      'Google shows only a few reviews per place without signing in, so each summary rests on a small sample plus the overall scores.',
      'Grill type is confirmed only where a tag says so. Jin Soo’s gas grills come from a forum summary. Chungkiwa is on one local’s list of charcoal spots, but other reviews mention a grill pan.'
    ],
    leftOff: [
      'Woo Chon, Chicago: charcoal grills and on The Infatuation’s list, but it is in the city and opens at 2 PM Thursday.',
      'Pro Samgyubsal, Northbrook: opens around 4 PM and takes no reservations.',
      'BBQ Garden, Niles: all you can eat, 4.1 on Google.',
      'Gumii, Naperville: rated 4.8, but there is no grilling at the table.',
      'Shinhwa, Naperville: too new to judge, with one Google review.'
    ],
    sources: [
      ['The Party Cut on Po Seok Jeong, Nov 2026', 'https://thepartycut.substack.com/p/hey-baby-we-like-it-raw'],
      ['NBC 5 on Jin Soo, Feb 2025', 'https://www.nbcchicago.com/the-food-guy/the-food-guy-jin-soo-bbq/3685097/'],
      ['The Infatuation: best Korean BBQ in Chicago, Aug 2026', 'https://www.theinfatuation.com/chicago/guides/the-best-korean-barbecue-in-chicago'],
      ['chicago.com: one local’s list of charcoal Korean BBQ, Oct 2026', 'https://chicago.com/guides/korean-bbq-with-charcoal-grills'],
      ['Matador Network: how much meat to order', 'https://matadornetwork.com/read/beginners-guide-korean-barbecue/'],
      ['Po Seok Jeong’s January 2026 ad in Chicago Kyocharo (Korean)', 'https://www.kyocharoworld.com/PO-SFOK-JEONG-KOREAN-BBQ-010826'],
      ['Best of Korea: what to share and how to finish', 'https://bestofkorea.com/what-to-order-in-a-korean-restaurant/'],
      ['LTHForum on Jin Soo (seen only as a search summary)', 'https://www.lthforum.com/bb//viewtopic.php?p=599543']
    ]
  };

  return { topics: [koreanBBQ] };
})();
