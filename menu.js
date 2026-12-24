/* The Christmas Day menu. This is the only place the words live: the app's Menu tab and menu-screen.html (the big screen) both read it.
   d = dish, by = who is presenting it, n = the lines underneath, served = the closing line of a course.
   crackers = draw a little green and gold cracker either side of the dish name.
   drinks = the drinks, set quietly in gold so the food leads: t = its title, top = show it above the food. Add new beers to the middle list in Later On. */
window.MENU = [
  { k: 'canapes', t: 'Canapes',
    drinks: { top: 1, items: [{ d: 'A Welcome Glass of Bollinger', n: 'Special Cuvée champagne, poured ice cold' }] },
    items: [
      { d: 'The Little Beefeater', n: ['Rare fillet of beef in a crisp Yorkshire pudding, with a kick of horseradish'] },
      { d: 'Nuts and Crisps', by: 'Chloe' } ] },
  { k: 'start', t: 'To Start', items: [
      { d: 'Christmas Crackers', by: 'Lana and Steve', crackers: 1 },
      { d: 'Terrine of Salmon', n: ['Our own hot-smoked salmon with <span>cold-smoked</span> salmon, brown crab and leek', 'Pickled cucumber, lemon, sourdough flatbread and crisp toast'] } ],
    drinks: { items: ['Villebois Sauvignon Blanc Distinction'] } },
  { k: 'main', t: 'The Main Event', items: [
      { d: 'Bronze Turkey Breast', n: ['Turned slowly on the spit over applewood smoke'] },
      { d: 'Turkey Ballotine', n: ['Thigh rolled around pork, chestnut and sage, wrapped in our <span>home-cured</span> bacon'] },
      { d: 'Number 8 Pigs in Blankets', n: ['Pork and sage chipolatas in smoked bacon, both made here at <span>Number 8</span>'] },
      { d: 'Thousand-Layer Potatoes', n: ['Wafer-thin layers crisped in goose fat, with rosemary salt'] },
      { d: 'Miso and Maple Roots', n: ['Carrot and parsnip, roasted until sticky, with toasted seeds'] },
      { d: 'Brown Butter Sprouts', n: ['Seared, then tossed with chestnut and lemon'] },
      { d: 'Braised Red Cabbage', n: ['Cooked long and slow in port, orange and star anise'] },
      { d: 'Cauliflower and Kale Gratin', n: ['Baked until bubbling beneath a crisp cheese crust'] } ],
    served: 'turkey gravy, and cranberry sauce presented by Sue and Simon',
    drinks: { lists: [['Grande Arche, Saint-Émilion Grand Cru 2020', 'Montepulciano d’Abruzzo'], ['Kruger Old Vines Chenin Blanc 2025', 'Bass on Tap', 'Carling 4 Kids']] } },
  { k: 'finish', t: 'To Finish', items: [
      { d: 'Homemade Baked Alaska', n: ['Our own clementine sorbet, <span>vanilla ice cream</span> and Christmas spice ice cream', 'Set on gingerbread beneath a cloud of torched meringue'] },
      { d: 'Christmas Pudding', by: 'Andy' },
      { d: 'Mince Pies', by: 'Eileen' } ],
    served: 'cream, brandy cream and custard',
    drinks: { items: [{ d: 'Quevedo Rosé Port', n: 'Served chilled' }] } },
  { k: 'digestif', t: 'Digestif', items: [],
    drinks: { lists: [['Dow’s Finest Reserve Port', 'Baileys'], ['Brandy', 'Tea and Coffee']] } },
  { k: 'later', t: 'Later On', items: [
      { d: 'Warm Gammon', by: 'Sue and Simon' },
      { d: 'Warm Bread' },
      { d: 'Cheeseboard', by: 'Colin and Annette', n: ['With crackers, and chutney presented by Sue and Simon'] },
      { d: 'Pork Pie', by: 'Leanne' },
      { d: 'Yule Log', by: 'Oliver' },
      { d: 'Mince Pies', by: 'Eileen' } ],
    drinks: { t: 'The Bar is Open', lists: [
      ['Champagne', 'Sparkling Wine', 'Red and White Wine', 'Port'],
      ['Guinness Nitro Surge', 'Lost Lager', 'Carling 4 Kids', 'Bass on Tap', 'A Selection of Soft Drinks'],
      ['Gin and Tonic', 'Rum and Coke', 'A Selection of Whiskies', 'A Selection of Liqueurs']] } }
];
window.menuCourse = function (c) {
  var star = '<svg class="mn-r" viewBox="0 0 200 12" aria-hidden="true"><path d="M0 6h84M116 6h84"/><path class="s" d="M100 0c.7 4 2 5.300 6 6-4 .7-5.300 2-6 6-.7-4-2-5.300-6-6 4-.7 5.300-2 6-6z"/></svg>';
  var glass = '<svg class="mn-g" viewBox="0 0 200 24" aria-hidden="true"><path class="r" d="M20 13h62M118 13h62"/><path d="M94 4.100h12.100c-.1 5-2.600 7.900-6.100 7.900S94.100 9.100 94 4.100zM100 12v7.100M96.400 20.100c2.300-.2 4.800-.2 7.200 0"/></svg>';
  var cracker = function (tilt) {
    return '<svg viewBox="0 0 72 32" aria-hidden="true" style="width:3.83em;height:1.7em;vertical-align:-.5em;margin:0 .28em;transform:rotate(' + tilt + 'deg)" stroke="#efcf86" stroke-width="1.5" stroke-linejoin="round">' +
      '<path fill="#dcb765" d="M21 13 4 4l3 4-4 4 4 4-4 4 4 4-3 4 17-9zM51 13l17-9-3 4 4 4-4 4 4 4-4 4 3 4-17-9z"/><path fill="none" stroke="#06301f" stroke-width="1.4" d="M20 14.500 10 10M20 17.500 10 22M52 14.500l10-4.500M52 17.500 62 22"/>' +
      '<path fill="#04271a" d="M21 13c1.500-3 3-5 5-5h20c2 0 3.500 2 5 5v6c-1.500 3-3 5-5 5H26c-2 0-3.500-2-5-5z"/><path fill="#e3bd68" stroke="none" d="M19.500 12h3.500v8h-3.500zM49 12h3.500v8H49zM29 8h2.500v16H29zM40.500 8H43v16h-2.500z"/><path fill="#f8e6b4" stroke="none" d="M36 11.500l1.300 3.200 3.200 1.300-3.200 1.300L36 20.500l-1.300-3.200-3.200-1.300 3.200-1.300z"/></svg>';
  };
  var food = c.items.map(function (i) {
    return '<div class="mn-i"><h4>' + (i.crackers ? '<span>' + cracker(-14) + i.d + cracker(14) + '</span>' : i.d) + '</h4>' + (i.by ? '<p class="mn-by">Presented by ' + i.by + '</p>' : '') +
      (i.n || []).map(function (n) { return '<p>' + n + '</p>'; }).join('') + '</div>';
  }).join('');
  if (food) food = '<div class="mn-f">' + food + '</div>' + (c.served ? '<p class="mn-s"><b>Served with</b> ' + c.served + '</p>' : '');
  var d = c.drinks, bar = d ? '<div class="mn-d">' + (food && !d.top ? glass : '') + (d.t ? '<h5>' + d.t + '</h5>' : '') + '<div class="mn-l">' + (d.lists || [d.items]).map(function (l) {
    return '<ul>' + l.map(function (i) { return '<li>' + (i.d || i) + (i.n ? '<small>' + i.n + '</small>' : '') + '</li>'; }).join('') + '</ul>';
  }).join('') + '</div></div>' : '';
  return '<section class="mn-c mn-' + c.k + '"><h3>' + c.t + '</h3>' + star + (d && d.top ? bar + food : food + bar) + '</section>';
};
