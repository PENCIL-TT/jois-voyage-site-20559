import React, { useMemo, useRef } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { supabase } from '@/lib/supabaseClient';
import { toast } from 'sonner';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({ value, onChange, placeholder }: RichTextEditorProps) {
  const quillRef = useRef<ReactQuill>(null);

  const formats = [
    'header',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet',
    'link', 'image', // Add image format
  ];

  const imageHandler = () => {
    const editor = quillRef.current?.getEditor();
    if (!editor) return;

    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      if (!input.files || input.files.length === 0) return;
      const file = input.files[0];
      const range = editor.getSelection(true);

      editor.insertText(range.index, ' [Uploading image...] ', 'user');

      try {
        const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '-')}`;
        const { data, error } = await supabase.storage
          .from('blog_images') // The bucket name from Step 1
          .upload(`public/${fileName}`, file);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
          .from('blog_images')
          .getPublicUrl(data.path);

        editor.deleteText(range.index, ' [Uploading image...] '.length);
        editor.insertEmbed(range.index, 'image', publicUrl);
        editor.setSelection(range.index + 1, 0);
        toast.success("Image uploaded successfully");
      } catch (err: any) {
        console.error("Image upload error: ", err);
        editor.deleteText(range.index, ' [Uploading image...] '.length);
        toast.error("Image upload failed: " + err.message);
      }
    };
  };

  const modules = useMemo(() => ({
    toolbar: {
      container: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image'], // Add image button
        ['clean'],
      ],
      handlers: {
        image: imageHandler,
      },
    },
  }), []);

  return (
    <div className="rich-text-editor border rounded-md overflow-hidden shadow-sm">
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        className="bg-white text-black"
      />
      <style>{`
        .ql-editor {
          min-height: 200px;
          font-size: 16px;
          background-color: white;
        }
        .ql-toolbar {
          background: #f3f4f6;
          border-bottom: 1px solid #e5e7eb;
        }
        .ql-container {
          border: none !important;
        }
        .ql-editor img {
          max-width: 100%;
          border-radius: 0.5rem;
          margin: 1rem 0;
        }
      `}</style>
    </div>
  );
}