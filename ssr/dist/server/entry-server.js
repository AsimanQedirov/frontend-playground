import { renderToString } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/App.jsx
function App({ posts, error }) {
	return /* @__PURE__ */ jsxs("main", {
		className: "page",
		children: [
			/* @__PURE__ */ jsx("h1", { children: "SSR Example" }),
			/* @__PURE__ */ jsx("p", {
				className: "subtitle",
				children: "The server fetched this data and rendered the HTML below before sending the response — view-source to see it's already there, no client-side fetch required."
			}),
			error && /* @__PURE__ */ jsxs("p", {
				className: "error",
				children: ["Failed to load: ", error]
			}),
			posts && /* @__PURE__ */ jsx("ul", {
				className: "posts",
				children: posts.map((post) => /* @__PURE__ */ jsxs("li", {
					className: "post",
					children: [/* @__PURE__ */ jsx("h2", { children: post.title }), /* @__PURE__ */ jsx("p", { children: post.body })]
				}, post.id))
			})
		]
	});
}
//#endregion
//#region src/entry-server.jsx
var API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=10";
async function render() {
	let data;
	try {
		data = { posts: await (await fetch(API_URL)).json() };
	} catch (err) {
		data = { error: err.message };
	}
	return {
		html: renderToString(/* @__PURE__ */ jsx(App, { ...data })),
		data
	};
}
//#endregion
export { render };
