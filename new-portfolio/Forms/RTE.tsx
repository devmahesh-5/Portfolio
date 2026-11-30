import React from 'react'
import { Editor } from '@tinymce/tinymce-react';
import { Controller, type Control, type FieldValues, type Path, type PathValue } from 'react-hook-form';

type FilePickerMeta = { filetype?: string };
type BlobInfo = { blobUri(): string };
type BlobCache = {
    create(id: string, file: File, base64?: string): BlobInfo;
    add(blobInfo: BlobInfo): void;
};
type TinyMCEWindow = Window & {
    tinymce?: { activeEditor: { editorUpload: { blobCache: BlobCache } } };
};

interface RTEProps<T extends FieldValues> {
    name: Path<T>;
    Control: Control<T>;
    label?: string;
    defaultValue?: string;
}

export default function RTE<T extends FieldValues>({ name, Control, defaultValue = "" }: RTEProps<T>) {
    return (
        <div className='w-full'>
            <Controller
                name={name}
                control={Control}
                defaultValue={defaultValue as PathValue<T, Path<T>>}
                render={({ field: { onChange, value } }) => (
                    <Editor
                        apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
                        value={value}
                        onEditorChange={(content) => onChange(content)}
                        init={{
                            height: 500,
                            menubar: true,
                            directionality: 'ltr',
                            plugins: `
  image media code autolink link
  lists table advlist
  anchor charmap preview
  searchreplace visualblocks fullscreen
  insertdatetime wordcount
`,
                            toolbar: `
  undo redo |
  blocks |
  bold italic underline forecolor backcolor |
  alignleft aligncenter alignright alignjustify |
  bullist numlist outdent indent |
  link image media anchor |
  table |
  charmap |
  preview fullscreen |
  code
`,

                            image_title: true,
                            automatic_uploads: true,

                            file_picker_types: 'image media',

                            file_picker_callback: (
                                cb: (url: string, meta?: { title?: string }) => void,
                                _value: string,
                                meta: FilePickerMeta,
                            ) => {
                                const input = document.createElement('input');

                                if (meta.filetype === 'image') {
                                    input.setAttribute('type', 'file');
                                    input.setAttribute('accept', 'image/*');
                                }

                                if (meta.filetype === 'media') {
                                    input.setAttribute('type', 'file');
                                    input.setAttribute('accept', 'video/*');
                                }

                                input.addEventListener('change', (event) => {
                                    const file = (event.target as HTMLInputElement)?.files?.[0];
                                    if (!file) return;

                                    const reader = new FileReader();

                                    reader.addEventListener('load', () => {
                                        const blobCache = (window as TinyMCEWindow).tinymce?.activeEditor.editorUpload.blobCache;
                                        if (!blobCache) return;

                                        const id = 'blobid' + new Date().getTime();
                                        const result = reader.result;
                                        let base64: string | undefined;

                                        if (typeof result === 'string') {
                                            base64 = result.split(',')[1];
                                        } else if (result instanceof ArrayBuffer) {
                                            const bytes = new Uint8Array(result);
                                            let binary = '';
                                            for (let i = 0; i < bytes.byteLength; i++) {
                                                binary += String.fromCharCode(bytes[i]);
                                            }
                                            base64 = btoa(binary);
                                        }

                                        const blobInfo = blobCache.create(id, file, base64);
                                        blobCache.add(blobInfo);

                                        cb(blobInfo.blobUri(), { title: file.name });
                                    });

                                    reader.readAsDataURL(file);
                                });

                                input.click();
                            },

                            content_style:
                                'body { font-family:Helvetica,Arial,sans-serif; font-size:16px }'
                        }}

                    />
                )}
            />
        </div>
    )
}
