import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight'; // Added Highlight
import Superscript from '@tiptap/extension-superscript'; // Added Superscript
import Subscript from '@tiptap/extension-subscript'; // Added Subscript
// History is included in StarterKit, but we add buttons for it

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator"; // Added Separator for toolbar grouping
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  List, ListOrdered, Link2, Image as ImageIcon,
  Heading1, Heading2, Heading3, Quote,
  Undo, Redo, // Added Undo/Redo icons
  Highlighter, // Added Highlighter icon
  Superscript as SuperscriptIcon, // Added Superscript icon
  Subscript as SubscriptIcon, // Added Subscript icon
  RemoveFormatting, // Added Clear Formatting icon
  Palette, // Added Palette icon for color
} from "lucide-react";
import React from 'react'; // Import React for color input

export const RichTextEditor = () => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // Disable history extension from StarterKit if you want explicit control,
        // but it's usually fine to leave it enabled.
        // history: false,
      }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Link.configure({
        openOnClick: true, // Let links open on click by default
        autolink: true, // Automatically detect links
      }),
      Image.configure({
        inline: true, // Allow images inline
        allowBase64: true, // Allow pasting base64 images
      }),
      TextStyle, // Required for Color
      Color, // Enable text color
      Highlight.configure({ multicolor: true }), // Enable highlight with multiple colors
      Superscript, // Enable Superscript
      Subscript, // Enable Subscript
      // History, // Enable History for Undo/Redo (usually part of StarterKit)
    ],
    content: `
      <h1>Untitled Research Paper</h1>
      <p>Start outlining your introduction, methodology, results, and conclusion here...</p>
    `,
    editorProps: {
      attributes: {
        // Updated class for a more document-like feel
        class: 'prose prose-invert max-w-none focus:outline-none min-h-[calc(100vh-200px)] px-8 py-6 bg-card text-card-foreground',
      },
    },
  });

  // --- Callback Functions for Toolbar ---
  const setLink = React.useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('Enter URL', previousUrl);

    // cancelled
    if (url === null) {
      return;
    }

    // empty
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    // update link
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  const addImage = React.useCallback(() => {
    if (!editor) return;
    const url = window.prompt('Enter image URL');

    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  const setColor = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (!editor) return;
    editor.chain().focus().setColor(event.target.value).run();
  }, [editor]);

   const setHighlight = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (!editor) return;
    // Tiptap's highlight command uses the color directly for the style
    editor.chain().focus().toggleHighlight({ color: event.target.value }).run();
   }, [editor]);

  // --- Render ---
  if (!editor) {
    return null;
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-surface border border-border rounded-t-lg sticky top-16 z-10">

        {/* History */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          aria-label="Undo"
        >
          <Undo size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          aria-label="Redo"
        >
          <Redo size={18} />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Headings */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={editor.isActive('heading', { level: 1 }) ? 'bg-primary/20' : ''}
          aria-label="Heading 1"
        >
          <Heading1 size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={editor.isActive('heading', { level: 2 }) ? 'bg-primary/20' : ''}
          aria-label="Heading 2"
        >
          <Heading2 size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={editor.isActive('heading', { level: 3 }) ? 'bg-primary/20' : ''}
          aria-label="Heading 3"
        >
          <Heading3 size={18} />
        </Button>

         <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Basic Formatting */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={editor.isActive('bold') ? 'bg-primary/20' : ''}
          aria-label="Bold"
        >
          <Bold size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive('italic') ? 'bg-primary/20' : ''}
          aria-label="Italic"
        >
          <Italic size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={editor.isActive('underline') ? 'bg-primary/20' : ''}
          aria-label="Underline"
        >
          <UnderlineIcon size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={editor.isActive('strike') ? 'bg-primary/20' : ''}
          aria-label="Strikethrough"
        >
          <Strikethrough size={18} />
        </Button>
         <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleSuperscript().run()}
          className={editor.isActive('superscript') ? 'bg-primary/20' : ''}
          aria-label="Superscript"
        >
          <SuperscriptIcon size={18} />
        </Button>
         <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleSubscript().run()}
          className={editor.isActive('subscript') ? 'bg-primary/20' : ''}
          aria-label="Subscript"
        >
          <SubscriptIcon size={18} />
        </Button>

        {/* Color and Highlight */}
         <div className="flex items-center">
            <label htmlFor="color-picker" className="cursor-pointer p-2 rounded-md hover:bg-accent hover:text-accent-foreground">
                <Palette size={18} />
            </label>
            <input
                id="color-picker"
                type="color"
                className="w-0 h-0 opacity-0 absolute" // Hide the default input visually
                onInput={setColor}
                value={editor.getAttributes('textStyle').color || '#ffffff'} // Default or current color
                data-testid="setColor"
                aria-label="Set text color"
            />
         </div>
         <div className="flex items-center">
            <label htmlFor="highlight-picker" className="cursor-pointer p-2 rounded-md hover:bg-accent hover:text-accent-foreground">
                <Highlighter size={18} />
            </label>
             <input
                id="highlight-picker"
                type="color"
                className="w-0 h-0 opacity-0 absolute" // Hide visually
                onInput={setHighlight}
                // Tiptap highlight doesn't store color attribute like textStyle,
                // so we can use a default or manage highlight color state separately if needed.
                // Using a common default like yellow here.
                value={editor.getAttributes('highlight').color || '#ffff00'}
                data-testid="setHighlight"
                aria-label="Set highlight color"
            />
         </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().unsetAllMarks().run()}
            aria-label="Clear formatting"
          >
            <RemoveFormatting size={18} />
          </Button>


        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Alignment */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={editor.isActive({ textAlign: 'left' }) ? 'bg-primary/20' : ''}
          aria-label="Align left"
        >
          <AlignLeft size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={editor.isActive({ textAlign: 'center' }) ? 'bg-primary/20' : ''}
          aria-label="Align center"
        >
          <AlignCenter size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={editor.isActive({ textAlign: 'right' }) ? 'bg-primary/20' : ''}
          aria-label="Align right"
        >
          <AlignRight size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          className={editor.isActive({ textAlign: 'justify' }) ? 'bg-primary/20' : ''}
          aria-label="Justify"
        >
          <AlignJustify size={18} />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Lists & Block Elements */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={editor.isActive('bulletList') ? 'bg-primary/20' : ''}
          aria-label="Bullet list"
        >
          <List size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={editor.isActive('orderedList') ? 'bg-primary/20' : ''}
          aria-label="Numbered list"
        >
          <ListOrdered size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={editor.isActive('blockquote') ? 'bg-primary/20' : ''}
          aria-label="Blockquote"
        >
          <Quote size={18} />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Insertions */}
        <Button
          variant="ghost"
          size="sm"
          onClick={setLink}
          className={editor.isActive('link') ? 'bg-primary/20' : ''}
          aria-label="Add link"
        >
          <Link2 size={18} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={addImage}
          aria-label="Add image"
        >
          <ImageIcon size={18} />
        </Button>
      </div>

      {/* Editor Content */}
      <div className="bg-card border-x border-b border-border rounded-b-lg">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};