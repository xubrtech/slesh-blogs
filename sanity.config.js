'use client';

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `\src\app\studio\[[...tool]]\page.jsx` route
 */
import { CustomMarkdownInput } from './src/sanity/components/custom-markdown-input';
import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
// import documentNode from '@/sanity/document-node';
// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, projectId } from './src/sanity/env';
import { schema } from './src/sanity/schemaTypes';
import { structure } from './src/sanity/structure';
import { presentationTool } from 'sanity/presentation';
import { codeInput } from '@sanity/code-input';
import documentNode from './src/sanity/document-node';
import { markdownSchema } from 'sanity-plugin-markdown';
export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  // Add and edit the content schema in the './sanity/schemaTypes' folder
  schema,
  plugins: [
    // https://www.sanity.io/docs/structure-tool-api
    // The Structure Tool is a top-level view within Sanity Studio
    // where editors can drill down to specific documents to edit them.
    structureTool({
      defaultDocumentNode: documentNode,
      structure,
    }),

    // https://www.sanity.io/docs/the-vision-plugin
    // Vision is a plugin that lets you quickly test your GROQ queries right from the Studio.
    visionTool({
      title: 'Query',
      defaultApiVersion: apiVersion,
      defaultDataset: dataset,
    }),

    // https://www.sanity.io/docs/configuring-the-presentation-tool
    // https://www.sanity.io/docs/draft-mode
    // The Presentation tool enables Visual Editing for interactive live previews.
    // demo: https://github.com/javayhu/sanity-press/blob/main/sanity/src/presentation.ts#L4
    // demo: https://github.com/javayhu/sanity-press/blob/main/sanity/sanity.config.ts#L32
    presentationTool({
      previewUrl: { previewMode: { enable: '/api/draft' } },
    }),
    // https://www.sanity.io/plugins/sanity-plugin-media
    // A convenient way to browse, manage and select all your Sanity assets.
    // media(),

    // https://www.sanity.io/plugins/code-input
    // Syntax highlighted editor for code.
    // if you need codeInput, you need to install @sanity/code-input
    codeInput(),

    // https://www.sanity.io/plugins/sanity-plugin-markdown
    markdownSchema({ input: CustomMarkdownInput }),
  ],
});
