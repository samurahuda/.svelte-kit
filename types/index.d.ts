type DynamicRoutes = {
	"/jobs/[id]": { id: string };
	"/notifications/[id]": { id: string };
	"/product/[id]": { id: string }
};

type Layouts = {
	"/": { id?: string };
	"/buyer": undefined;
	"/jobs": { id?: string };
	"/jobs/[id]": { id: string };
	"/notifications": { id?: string };
	"/notifications/[id]": { id: string };
	"/product": { id?: string };
	"/product/[id]": { id: string };
	"/seller": undefined;
	"/tests": undefined;
	"/wishlist": undefined
};

export type RouteId = "/" | "/buyer" | "/jobs" | "/jobs/[id]" | "/notifications" | "/notifications/[id]" | "/product" | "/product/[id]" | "/seller" | "/tests" | "/wishlist";

export type RouteParams<T extends RouteId> = T extends keyof DynamicRoutes ? DynamicRoutes[T] : Record<string, never>;

export type LayoutParams<T extends RouteId> = Layouts[T] | Record<string, never>;

export type Pathname = "/" | "/buyer" | "/jobs" | `/jobs/${string}` & {} | "/notifications" | `/notifications/${string}` & {} | "/product" | `/product/${string}` & {} | "/seller" | "/tests" | "/wishlist";

export type ResolvedPathname = `${"" | `/${string}`}${Pathname}`;

export type Asset = "/robots.txt";