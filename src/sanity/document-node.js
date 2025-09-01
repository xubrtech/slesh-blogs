import { Iframe } from "sanity-plugin-iframe-pane";
import { previewUrl } from "./lib/api";

/**
 * The default document node used when editing documents.
 */
const documentNode = (S, { schemaType }) => {
  const editorView = S.view.form();

  switch (schemaType) {
    // support preview Blog Post Page in Sanity Studio
    case "post":
      return S.document().views([
        editorView,
        S.view
          .component(Iframe)
          .title("Preview")
          .options({
            url: (doc) => {
              const base = previewUrl;
              const slug = doc?.slug?.current;
              const path = slug === "index" ? "" : slug;
              const directory = "blog";
              const url = [base, directory, path].filter(Boolean).join("/");
              return url;
            },
            reload: {
              button: true,
            },
          }),
      ]);

    // support preview Page in Sanity Studio
    case "page":
      return S.document().views([
        editorView,
        S.view
          .component(Iframe)
          .title("Preview")
          .options({
            url: (doc) => {
              const base = previewUrl;
              const slug = doc?.slug?.current;
              const url = [base, slug].filter(Boolean).join("/");
              return url;
            },
            reload: {
              button: true,
            },
          }),
      ]);

    // support preview User Link in Sanity Studio
    case "user":
      return S.document().views([
        editorView,
        S.view
          .component(Iframe)
          .title("Link")
          .options({
            url: (doc) => {
              const link = doc?.link;
              return link;
            },
            reload: {
              button: true,
            },
          }),
      ]);

    default:
      return S.document().views([editorView]);
  }
};

export default documentNode;
