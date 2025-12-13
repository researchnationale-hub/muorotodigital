import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  publicRoutes: ["/", "/shows", "/articles/:slug", "/podcasts", "/about", "/contact", "/api/contact"],
  ignoredRoutes: ["/api/upload/token"]
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};