import { jokes } from "./jokes";
import type { Joke } from "./types";

export interface JokeCollection {
  slug: string;
  number: number;
  title: string;
  description: string;
  category: string;
  jokes: Joke[];
}

// Collections are assembled only from the existing joke records marked as user-submitted.
// No joke text is generated here.
const collectionDetails = [
  { title: "۱۰ جوک کوتاه و خاطره‌انگیز", category: "مجموعه منتخب", description: "ده مورد از جوک‌های ثبت‌شده در آرشیو مستر طنز؛ از شوخی‌های کوتاه تا موقعیت‌های آشنا." },
  { title: "۱۰ جوک موقعیتی و روزمره", category: "زندگی روزمره", description: "ده شوخی از موقعیت‌های روزمره که در آرشیو موجود مستر طنز ثبت شده‌اند." },
  { title: "۱۰ جوک برای دورهمی", category: "دورهمی", description: "بخش سوم آرشیو جوک‌های ثبت‌شده؛ مناسب خواندن و به‌اشتراک‌گذاشتن در جمع." },
  { title: "۱۰ جوک کوتاه فارسی", category: "جوک کوتاه", description: "ده مورد دیگر از آرشیو موجود جوک‌های فارسی مستر طنز." },
  { title: "۱۰ جوک موقعیتی فارسی", category: "موقعیتی", description: "ادامه آرشیو جوک‌های موقعیتی و کوتاه ثبت‌شده در سایت." },
  { title: "۱۰ جوک برای چند دقیقه خنده", category: "سرگرمی", description: "ده مورد دیگر از محتوای موجود آرشیو؛ بدون تولید متن طنز تازه." },
  { title: "۱۰ جوک منتخب آرشیو", category: "آرشیو", description: "بخش هفتم از جوک‌های ثبت‌شده در آرشیو مستر طنز." },
  { title: "۱۰ جوک پایانی این آرشیو", category: "آرشیو", description: "آخرین ده مورد از مجموعه فعلی جوک‌های ثبت‌شده در مستر طنز." },
] as const;

export const jokeCollections: JokeCollection[] = collectionDetails
  .map((details, index) => ({
    slug: `joke-${index + 1}`,
    number: index + 1,
    ...details,
    jokes: jokes.slice(index * 10, (index + 1) * 10),
  }))
  .filter((collection) => collection.jokes.length > 0);

export function getJokeCollectionBySlug(slug: string): JokeCollection | undefined {
  return jokeCollections.find((collection) => collection.slug === slug);
}
