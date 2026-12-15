import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home/home.tsx"),
	route("policy", "routes/policy/policy.tsx"),
] satisfies RouteConfig;
