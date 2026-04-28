export interface Archetype {
  numeral: string;
  name: string;
  flavor: string;
  stat: string;
  back: string;
}

const RAW: Omit<Archetype, 'numeral'>[] = [
  { name: 'Biryani Monogamist', flavor: 'Wahi restaurant. 47 Sundays.', stat: '87% repeat', back: 'Yeh craving nahi, marriage hai bhai.' },
  { name: 'Teen Baje Maggi Mafia', flavor: 'Tu sota nahi. Tu marinate hota hai.', stat: '64% late-night', back: 'Sooraj ne missing declare kara di.' },
  { name: 'Healthy Honesty Dushman', flavor: 'Ek quinoa. Chalees biryani.', stat: '1 salad / saal', back: 'Salad ek personality thi, meal nahi.' },
  { name: 'Cart Chhod Dene Wala', flavor: 'Cart bharta. Checkout nahi.', stat: '84 abandons', back: 'Therapist iss ko unresolved bolte hain.' },
  { name: 'Wahi 4 Item Wala', flavor: 'Tera palate nahi, ek loop hai.', stat: '6 unique', back: 'Variety mar gayi. Tu funeral mein nahi gaya.' },
  { name: 'Group Order Shikar', flavor: 'Hamesha tu hi pay. Bewakoof Robin Hood.', stat: '₹14k subsidise', back: 'Settle nahi karega koi. Bata diya.' },
  { name: 'Paneer Aficionado', flavor: 'Har dish mein paneer. Variety zero.', stat: '92% paneer', back: 'Cow tujhe block kar chuki hai.' },
  { name: 'Momo Mahapurush', flavor: 'Steam, fried, tandoori, schezwan — sab.', stat: '156 momos', back: 'Tibet ne tujhe honorary citizenship bheji.' },
  { name: 'Sunday Scaries Solo', flavor: 'Sunday 11pm. Roz. Wahi order.', stat: '52 Sundays', back: 'Monday ki taiyari nahi, surrender.' },
  { name: 'Schezwan Sahab', flavor: 'Har order mein extra schezwan.', stat: '230 packets', back: 'Indo-Chinese cuisine ne restraining order le liya.' },
  { name: 'Coffee Pe Coffee', flavor: 'Din mein 5 coffee. Khaana skip.', stat: '180 brews', back: 'Caffeine tujhe ek email bhejna chahta hai.' },
  { name: 'Andha Foodie', flavor: '1-star reviews bhi tu order karta hai.', stat: '2.1 avg rating', back: 'Tu adventurer nahi, masochist hai.' },
  { name: 'Filter Coffee Fakir', flavor: 'Sirf udupi. Sirf filter coffee.', stat: '95% south', back: 'Tera passport Tamil Nadu se bana hai.' },
  { name: 'Chai-Sutta Cycle', flavor: 'Chai. Repeat. Ek aur chai.', stat: '7x daily', back: 'Tu hydrated nahi hai, tu chai-flavored hai.' },
  { name: 'Office Lunch Zombie', flavor: 'Roz wahi tiffin combo. Soul nahi hai.', stat: '220 days', back: 'HR tujhe humanity workshop bhejna chahta hai.' },
  { name: 'Late-Night Kebab King', flavor: '11pm ke baad sirf kebab.', stat: '78 night raids', back: 'Liver ne union bana liya hai. Strike on.' },
  { name: 'Pizza Periodic', flavor: 'Har Friday pizza. Bina exception.', stat: '52 pizzas', back: 'Italy formal complaint bhejne wala hai.' },
  { name: 'Dosa Devotee', flavor: 'Masala. Paper. Rava. Set. All.', stat: '12 dosa types', back: 'Karnataka pe deeneeyat hai bhai.' },
  { name: 'Combo King', flavor: 'Sirf combo offers. ₹299 ya kuch nahi.', stat: '94% combo', back: 'Discount tera prem bhasha hai.' },
  { name: 'Veg-Non Veg Confused', flavor: 'Mood swings = menu swings.', stat: '50/50 split', back: 'Tu identity crisis order karta hai.' },
  { name: 'Sweet Tooth Saint', flavor: 'Har order mein dessert. Always.', stat: '300 desserts', back: 'Diabetes appointment book ho gayi hai.' },
  { name: 'Spice King', flavor: 'Extra spicy. Roz. Rota bhi hai.', stat: '94% extra hot', back: 'Tu masochist hai, foodie nahi.' },
  { name: 'Bland Baba', flavor: 'No salt, no spice, no soul.', stat: '0 spice level', back: 'Tera khaana excel sheet hai.' },
  { name: 'Roll Royalty', flavor: 'Sirf rolls. Bas rolls. Forever rolls.', stat: '189 rolls', back: 'Calcutta tujhe brand ambassador banayega.' },
  { name: 'South Indian Sojourner', flavor: 'Idli, dosa, vada — repeat.', stat: '88% south', back: 'Sambar ki rakht-naatey ho gaye.' },
  { name: 'Mughlai Maharaj', flavor: 'Korma, kebab, biryani, sheermal.', stat: '76 mughlai orders', back: 'Tu badshah hai apne XL bed ka.' },
  { name: 'Thali Theorist', flavor: 'Sirf unlimited thali. Value FTW.', stat: '47 thalis', back: 'Restaurants tera photo block kar diye hain.' },
  { name: 'Subway Slave', flavor: 'Wahi 6-inch. Wahi sauce. Wahi din.', stat: '120 subs', back: '"Eat Fresh" ko tu insult kar raha hai.' },
  { name: 'Burger Brigade', flavor: 'McD, BK, KFC — rotation chal raha.', stat: '143 burgers', back: 'Cardiologist ne tera face print kara liya.' },
  { name: 'KFC Kabristan', flavor: 'Bucket. Hamesha bucket.', stat: '38 buckets', back: 'Colonel Sanders ne tujhe "regular" bola.' },
  { name: 'Domino\'s Diaspora', flavor: '30-min ya free. Tu dono lera.', stat: '67 pizzas', back: 'Delivery boy tera shaadi mein invited hai.' },
  { name: 'Fries Faqeer', flavor: 'Har order mein extra fries.', stat: '420 fry orders', back: 'Aalu ne tujhe "uncle" bolna shuru kar diya.' },
  { name: 'Mayo Maximalist', flavor: 'Extra mayo on everything.', stat: '500g/month', back: 'Cholesterol tera referee ban gaya hai.' },
  { name: 'Pasta Patriot', flavor: 'Italian sirf — pasta forever.', stat: '94 pastas', back: 'Pasta water tujhse hello bolta hai.' },
  { name: 'Shawarma Sufi', flavor: '11pm ke baad shawarma calling.', stat: '88 wraps', back: 'Middle East tujhe honorary citizen banayega.' },
  { name: 'Vada Pav Vagabond', flavor: 'Mumbai street food par fixated.', stat: '212 vada pavs', back: 'Tu Mumbaikar nahi, Mumbai khaata hai.' },
  { name: 'Chowmein Chacha', flavor: 'Indo-Chinese ka pakka customer.', stat: '156 noodles', back: 'China ko bhi tujhse jealous feel hota hai.' },
  { name: 'Sushi Snob', flavor: 'Sushi-only diet. Wallet rota hai.', stat: '₹62k spent', back: 'Tera rent sushi pe gaya hai.' },
  { name: 'Korean Wave Catcher', flavor: 'BBQ, ramyeon, tteokbokki — sab.', stat: '74 K-orders', back: 'BTS ne tera Insta block kiya.' },
  { name: 'Sandwich Sentimental', flavor: 'Bombay sandwich daily breakfast.', stat: '247 sandwiches', back: 'Toaster ne tujhe biological father declare kar diya.' },
  { name: 'Egg Avenger', flavor: 'Bhurji, omelette, anda paratha — life.', stat: '1.2k eggs', back: 'Murgi ne legal notice bheja hai.' },
  { name: 'Veg Vigilante', flavor: 'Strict veg. No exceptions.', stat: '100% veg', back: 'Animal kingdom tera fan club hai.' },
  { name: 'Cheat Meal Champion', flavor: 'Har Saturday "cheat day".', stat: '52 cheat days', back: 'Diet kabhi nahi tha. Tu sirf wait kar raha tha.' },
  { name: 'Macros Tracking Ka Maara', flavor: 'Sab order mein protein chase.', stat: '180g/day target', back: 'Whey ne tujhse 3-month commitment maanga hai.' },
  { name: 'Breakfast Skipper', flavor: 'Pehla order: 2 PM. Roz.', stat: '0 breakfast', back: 'Sooraj morning shift mein tujhe nahi dekha.' },
  { name: 'Dinner For One', flavor: 'Solo orders. Always.', stat: '142 solo dinners', back: 'Companionship Wikipedia mein dhoondhta hai.' },
  { name: 'Office Order Organizer', flavor: 'Hamesha team ka order karta hai.', stat: '89 group orders', back: 'Boss tujhe promote nahi karega. Order karta rahega.' },
  { name: 'Pet Peeve Particular', flavor: '"No onions". Har time. Har order.', stat: '100% custom', back: 'Onion farmers ne candle march kiya hai.' },
  { name: 'Tip Zero Terrorist', flavor: '0 tips. 47 baar.', stat: '₹0 in tips', back: 'Delivery boy tujhe address yaad rakhta hai. Reasons.' },
  { name: 'Coupon Code Crusader', flavor: 'Bina coupon nahi order.', stat: '67% with code', back: 'Tu deal hunter nahi, deal hostage hai.' },
  { name: 'Refund Raja', flavor: '"Order missing" kahin baar.', stat: '14 refund claims', back: 'Customer service tera naam yaad rakhta hai.' },
  { name: 'Late Night Snacker', flavor: '2 AM ke baad sirf snacks.', stat: '88 night nibbles', back: 'Tera fridge ne tujhe maaf nahi kiya.' },
  { name: 'Brunch Bro', flavor: 'Sirf weekend brunch. ₹1500+.', stat: '52 brunches', back: 'Avocado ne tujhe block kiya.' },
  { name: 'Healthy Pretender', flavor: 'Salad order. Pizza side.', stat: 'Both, always', back: 'Tu khud ko bewakoof bana raha hai.' },
  { name: 'Diwali Diet Ditcher', flavor: 'October mein resolutions, December mein death.', stat: '9 month relapse', back: 'New Year tera enemy hai.' },
  { name: 'Monsoon Pakora Patrika', flavor: 'Baarish = pakora order.', stat: '34 monsoon orders', back: 'IMD tujhe push notification bheji hai.' },
  { name: 'Summer Smoothie Soldier', flavor: 'Sirf garmiyon mein smoothie.', stat: '120 summer days', back: 'Winter mein tu invisible ho jaata hai.' },
  { name: 'Festival Feast Fan', flavor: 'Holi, Diwali, Eid — feast karta hai.', stat: '8 festivals', back: 'Calendar tera enabler hai.' },
  { name: 'Birthday Treat Tycoon', flavor: 'Apne birthday pe office bhar khilata.', stat: '₹8k birthday spend', back: 'Office tera birthday remember rakhta. Sirf cake ke liye.' },
  { name: 'Anniversary Order Officer', flavor: 'Couple deals only.', stat: '24 couple orders', back: 'Single life se tu pari ka panga le raha hai.' },
  { name: 'Heartbreak Hummus', flavor: 'Breakup ke baad order spike.', stat: '+340% post-breakup', back: 'Carbs tera ex se zyada loyal hai.' },
  { name: 'Stress Snacker', flavor: 'Deadline = Maggi marathon.', stat: '92 stress orders', back: 'Cortisol ne tujhe employee of the year diya.' },
  { name: 'Hangover Hero', flavor: 'Sunday morning Maggi + nimbu.', stat: '38 cures', back: 'Liver ne severance package maanga hai.' },
  { name: 'Detox Dramebaaz', flavor: 'Monday smoothie. Tuesday biryani.', stat: '24 hr detox', back: 'Detox words tera coping mechanism hai.' },
  { name: 'Calorie Counter Khoyaab', flavor: 'App pe sab dekhta. Order kuch aur.', stat: '40% mismatch', back: 'MyFitnessPal ne tujhe block kiya.' },
  { name: 'Scrolling Sufferer', flavor: '40 min scroll. Wahi item order.', stat: 'Avg 38 min', back: 'Decision fatigue real hai. Tu proof hai.' },
  { name: 'Photo First Foodie', flavor: 'Photo lega, fir khaayega.', stat: '100% Insta', back: 'Khaana cold hai. Tera engagement bhi.' },
  { name: 'Review Reluctant', flavor: 'Order karta hai, review nahi.', stat: '0 reviews left', back: 'Restaurants ne tujhe naa-shukra mark kar diya.' },
  { name: 'Restaurant Stalker', flavor: '8 restaurants ka loyal.', stat: '8 favorites', back: 'Diversity diversity nahi, drama hai.' },
  { name: 'New Restaurant Newbie', flavor: 'Har naya restaurant try karta hai.', stat: '47 new spots', back: 'Loyalty program tujhse kaano mein roti hai.' },
  { name: 'Reorder Robot', flavor: '"Reorder" button = best friend.', stat: '78% reorder', back: 'Decision-making muscles atrophy ho gayi.' },
  { name: 'Saturday Solo Spree', flavor: 'Saturday raat. Akela. ₹800+.', stat: '52 solo Saturdays', back: 'Weekend plans? Order page tera plan hai.' },
  { name: 'Multi-App Mafia', flavor: 'Swiggy + Zomato + Zepto = polygamy.', stat: '3 apps weekly', back: 'Loyalty tera middle name nahi hai.' },
  { name: 'Chai Tapri Touchstone', flavor: 'Sirf tapri-style chai. Branding ka dushman.', stat: '95% local', back: 'Starbucks ne tujhe "casual" bola.' },
  { name: 'Filter Coffee Federalist', flavor: 'Sirf filter. No espresso. No cappuccino.', stat: '100% filter', back: 'Tu retro hai, "vintage" nahi.' },
  { name: 'Rajma Chawal Romantic', flavor: 'Sunday rajma chawal sacred.', stat: '47 Sundays', back: 'Maa ki yaad mein khaata hai. Maa ko bata.' },
  { name: 'Dal Tadka Diehard', flavor: 'Har order mein dal tadka must.', stat: '189 dal orders', back: 'Tu basic hai. Pyaar se basic.' },
  { name: 'Roti Rebel', flavor: 'Sirf roti. Naan-haters anonymous.', stat: '94% roti', back: 'Naan ne tujhe ghost kar diya.' },
  { name: 'Naan Nawab', flavor: 'Garlic, butter, cheese, peshawari.', stat: '6 naan types', back: 'Wheat farmers tujhe family card bheja.' },
  { name: 'Curd Rice Connoisseur', flavor: 'Stress = curd rice.', stat: '67 sad bowls', back: 'Therapist ka kaam tera curd kar raha hai.' },
  { name: 'Idli Imam', flavor: 'Breakfast = idli sambar always.', stat: '212 idli days', back: 'Steamer tera god-father hai.' },
  { name: 'Pao Bhaji Pundit', flavor: 'Mumbai street food, pao bhaji weekly.', stat: '52 plates', back: 'Mumbai ne tujhe honorary local card diya.' },
  { name: 'Chole Bhature Champion', flavor: 'Sunday morning, sirf chole bhature.', stat: '47 Sundays', back: 'Punjab ne tujhe gold-membership di.' },
  { name: 'Aloo Paratha Aficionado', flavor: 'Breakfast paratha + butter cube.', stat: '156 parathas', back: 'Aalu ka rishtedaar hai tu.' },
  { name: 'Fish Curry Fanatic', flavor: 'Coastal cuisine, weekly fix.', stat: '38 fish orders', back: 'Bay of Bengal ne complaint diya.' },
  { name: 'Prawn Prince', flavor: 'Prawns hi prawns. Budget no bar.', stat: '₹24k prawns', back: 'Ocean ne tujhe blacklist kiya.' },
  { name: 'Mutton Maharaj', flavor: 'Sunday = mutton biryani.', stat: '52 Sundays', back: 'Bakri sangh ne dharna shuru kar diya.' },
  { name: 'Chicken Chronicler', flavor: 'Chicken in 14 forms ordered.', stat: '14 variants', back: 'Murgi ne tujhse counseling demand ki.' },
  { name: 'Ice Cream Ishq', flavor: 'Har dinner ke baad ice cream.', stat: '180 scoops', back: 'Winter ne tujhe disowned kar diya.' },
  { name: 'Gulab Jamun Guzra', flavor: 'Mithai weakness — gulab jamun primary.', stat: '156 jamuns', back: 'Sugar ne resignation letter likha hai.' },
  { name: 'Bubble Tea Believer', flavor: 'Boba addict — pearls forever.', stat: '88 cups', back: 'Taiwan ne tujhe goodwill ambassador banaya.' },
  { name: 'Smoothie Bowl Sinner', flavor: '"Healthy" bowl with chocolate top.', stat: 'Sneaky 67', back: 'Smoothie tera self-deception tool hai.' },
  { name: 'Energy Drink Enthusiast', flavor: 'Red Bull, Sting, Monster — sab.', stat: '212 cans', back: 'Heart rate ne resignation di.' },
  { name: 'Late Brunch Liberal', flavor: '12 PM utha, 2 PM brunch.', stat: 'Avg 1:47 PM', back: 'Morning ne tujhse dosti tod di.' },
  { name: 'Pre-Meeting Maggi', flavor: 'Office call se 5 min pehle Maggi.', stat: '34 calls saved', back: 'Calls audio mein tu chewing record karta.' },
  { name: 'Gymbro Gourmet', flavor: 'Post-workout protein deliverable.', stat: '120 protein meals', back: 'Bicep aur biryani — dono peak pe.' },
  { name: 'Weekend Warrior', flavor: 'Hafte mein 5 din diet, 2 din devastation.', stat: '5+2 cycle', back: 'Self-control ne tujhse divorce maanga hai.' },
  { name: 'Hostel Survivor', flavor: 'Wahi mess, wahi hostel staple.', stat: '142 hostel orders', back: 'Cooking sikhna apna option nahi tha?' },
  { name: 'Chef Cosplay Critic', flavor: 'Order karta hai, fir taste critique.', stat: '94 critiques', back: 'MasterChef ne tera audition reject kiya.' },
  { name: 'Birthday Cake Booker', flavor: 'Office mein har birthday tu order karta.', stat: '38 cakes', back: 'Office tera birthday ATM hai.' },
];

export const ARCHETYPE_POOL: Archetype[] = RAW.map((a, i) => ({
  ...a,
  numeral: toRoman(i + 1),
}));

function toRoman(n: number): string {
  const map: [number, string][] = [
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let out = '';
  for (const [v, sym] of map) { while (n >= v) { out += sym; n -= v; } }
  return out;
}

/**
 * Pick `count` distinct archetypes deterministically from a seed,
 * so SSR and client render the same set on first paint, but the seed
 * changes on every full refresh (we set it from a search param or
 * client-side post-mount).
 */
export function pickArchetypes(count: number, seed: number): Archetype[] {
  const pool = ARCHETYPE_POOL.slice();
  const out: Archetype[] = [];
  let s = seed >>> 0;
  while (out.length < count && pool.length > 0) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const idx = s % pool.length;
    out.push(pool[idx]!);
    pool.splice(idx, 1);
  }
  // Re-number with sequential I, II, III, IV, V, VI ...
  return out.map((a, i) => ({ ...a, numeral: toRoman(i + 1) }));
}
