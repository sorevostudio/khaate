import { NextResponse } from 'next/server';
import { saveVerdict, shortId } from '@/lib/verdictStore';

const STUB_ROASTS = [
  {
    archetype: 'BIRYANI MONOGAMIST',
    text: '47 baar biryani. Wahi restaurant. Wahi waqt.\nYeh craving nahi, marriage hai bhai.\nMeghana Foods se rishta-naata fix ho gaya hai tera.',
    premiumText: '47 baar biryani. Wahi restaurant. Wahi waqt.\nYeh craving nahi, marriage hai bhai.\nMeghana Foods se rishta-naata fix ho gaya hai tera.\nTera bartan ka closet mein 12 plastic dabbey hain — sab usi ke.\nVariety mar gayi. Tu attend nahi gaya funeral mein.\n\nDiet plan jo tu follow karega (lekin sirf 4 din):\n· Monday-Thursday: roti aur dal. Bina tadka. Soul nahi hai.\n· Sunday: ek scoop biryani. Half plate. Cry karte huye.',
    stats: { totalOrders: 142, totalSpent: 48720, favoriteRestaurant: 'Meghana Foods', favoriteItem: 'Chicken Biryani', lateNightOrders: 38, avgOrderValue: 343 },
  },
  {
    archetype: 'TEEN BAJE KA MAGGI MAFIA',
    text: '3 AM par order. Roz. Bina exception ke.\nSooraj ne tujhe missing person declare kar diya hai.\nMaggi Inc. tujhe Diwali card bhejne wala hai.',
    stats: { totalOrders: 89, totalSpent: 14250, favoriteRestaurant: 'Wow Momo', favoriteItem: 'Maggi 2-min', lateNightOrders: 64, avgOrderValue: 160 },
  },
  {
    archetype: 'HEALTHY HONESTY KA DUSHMAN',
    text: 'Ek salad. Chalees biryani.\nQuinoa ek personality thi, meal nahi.\nDietician ne bolna chhod diya — ab woh bas dekhta hai chup-chaap.',
    stats: { totalOrders: 76, totalSpent: 28450, favoriteRestaurant: 'Cure Cafe', favoriteItem: 'Quinoa Bowl', lateNightOrders: 12, avgOrderValue: 374 },
  },
  {
    archetype: 'CART CHHOD DENE WALA',
    text: '84 baar cart bhara. 84 baar checkout nahi kiya.\nBhai, decision lene mein itni dikkat hai toh therapy le.\nSwiggy ke notifications bhi tujhse thak gaye hain.',
    stats: { totalOrders: 31, totalSpent: 9200, favoriteRestaurant: 'Burger King', favoriteItem: 'Whopper', lateNightOrders: 8, avgOrderValue: 296 },
  },
  {
    archetype: 'WAHI 4 ITEM WALA',
    text: '200 orders. 4 unique items.\nTu khaata nahi hai bhai, tu loop mein hai.\nSwiggy algorithm ne tujhe samjhaana band kar diya hai.',
    stats: { totalOrders: 213, totalSpent: 39580, favoriteRestaurant: 'Empire', favoriteItem: 'Chicken Roll', lateNightOrders: 22, avgOrderValue: 186 },
  },
  {
    archetype: 'GROUP ORDER KA SHIKAR',
    text: '₹14,200 group orders pe khilaye. Doston ne settle nahi kiya.\nTu Robin Hood hai, bas ulta — tu hi loota gaya.\nHR ko bata, woh kuch nahi karega, par try toh kar.',
    stats: { totalOrders: 67, totalSpent: 41320, favoriteRestaurant: 'Behrouz Biryani', favoriteItem: 'Group Combo', lateNightOrders: 4, avgOrderValue: 617 },
  },
];

export async function POST(req: Request) {
  await req.json().catch(() => ({}));
  const idx = Math.floor(Math.random() * STUB_ROASTS.length);
  const roast = STUB_ROASTS[idx]!;
  const id = shortId();
  const verdictNo = Math.floor(Math.random() * 9000) + 1000;

  const saved = saveVerdict({
    id,
    archetype: roast.archetype,
    text: roast.text,
    premiumText: ('premiumText' in roast ? (roast as { premiumText: string }).premiumText : roast.text),
    stats: roast.stats,
    verdictNo,
  });

  return NextResponse.json({ id: saved.id, verdictNo: saved.verdictNo });
}
