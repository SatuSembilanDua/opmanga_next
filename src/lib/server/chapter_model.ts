import { db } from './db';
import { chapter, page } from './db/schema';
import { and, asc, count, desc, eq, gt, ilike, lt, lte } from 'drizzle-orm';
import { ITEMS_PER_PAGE as ITP } from '$app/env/private';

const ITEMS_PER_PAGE: number = Number(ITP);

export type ChapterType = typeof chapter.$inferSelect;
export interface ChapterPageType extends ChapterType {
	pages: Array<typeof chapter.$inferSelect>;
}
export type NavChapterType = {
	prev: string | null;
	next: string | null;
};
export type PageType = {
	id: string;
	img: string;
	fallback?: string;
	chapterId: string | null;
};
export type ChapterSearchPaginType = {
	data: ChapterType[] | null;
	totalPage: number;
};

export const getChapterSearchPagin = async (
	search: string,
	page: number = 1
): Promise<ChapterSearchPaginType> => {
	try {
		const where = search ? ilike(chapter.title, `%${search}%`) : undefined;
		const [{ total }] = await db
			.select({ total: count() })
			.from(chapter)
			.where(and(where, eq(chapter.isDeleted, false)));
		if (where !== undefined) {
			const offset = (page - 1) * ITEMS_PER_PAGE;
			const data = await db
				.select()
				.from(chapter)
				.where(and(where, eq(chapter.isDeleted, false)))
				.orderBy(desc(chapter.num))
				.limit(ITEMS_PER_PAGE)
				.offset(offset);
			return { data, totalPage: Math.ceil(total / ITEMS_PER_PAGE) };
		}
		const offset = total + 1 - ITEMS_PER_PAGE * page - 1;
		const limit = page == 1 ? total : total - ITEMS_PER_PAGE * (page - 1);
		const data = await db
			.select()
			.from(chapter)
			.where(and(gt(chapter.num, offset), lte(chapter.num, limit), eq(chapter.isDeleted, false)))
			.orderBy(desc(chapter.num));
		return { data, totalPage: Math.ceil(total / ITEMS_PER_PAGE) };
	} catch (error) {
		console.log(error);
	}
	return { data: null, totalPage: 0 };
};

export const getChapterNav = async (num: number): Promise<NavChapterType> => {
	try {
		const [p, n] = await Promise.all([
			db
				.select({ id: chapter.id })
				.from(chapter)
				.where(and(eq(chapter.isDeleted, false), lt(chapter.num, num)))
				.orderBy(desc(chapter.num))
				.limit(1),
			db
				.select({ id: chapter.id })
				.from(chapter)
				.where(and(eq(chapter.isDeleted, false), gt(chapter.num, num)))
				.orderBy(asc(chapter.num))
				.limit(1)
		]);
		return { prev: p[0]?.id ?? null, next: n[0]?.id ?? null };
	} catch (error) {
		console.log(error);
		return { prev: null, next: null };
	}
};

export const getChapterTitle = async (id: string) => {
	const [data] = await db
		.select({ title: chapter.title })
		.from(chapter)
		.where(eq(chapter.id, id))
		.limit(1);
	return data.title ?? 'Not Found';
};

export const getChapterPage = async (id: string) => {
	try {
		const data = await db
			.select({ chapter, page })
			.from(chapter)
			.leftJoin(page, eq(chapter.id, page.chapterId))
			.where(eq(chapter.id, id));

		type ResultType = {
			id: string;
			link: string;
			title: string;
			date: string;
			num: number | null;
			pages: Array<PageType>;
			nav: NavChapterType;
		};

		if (data.length === 0) {
			return null;
		}
		const chapterRow = data[0].chapter;
		const result: ResultType = {
			id: chapterRow.id,
			link: chapterRow.link,
			title: chapterRow.title,
			date: chapterRow.date,
			num: chapterRow.num,
			pages: [],
			nav: await getChapterNav(chapterRow.num ?? 0)
		};
		for (const row of data) {
			if (row.page) {
				result.pages.push({
					id: row.page.id,
					img: row.page.img,
					fallback: row.page.imgBc,
					chapterId: row.page.chapterId
				});
			}
		}
		return result;
	} catch (error) {
		console.log(error);
		return null;
	}
};
