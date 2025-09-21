import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

export default function RealTimeEditor({ label, control, name='content', defaultValue = "" }) {
    return (
        <div className="w-full">
            {label && (
                <label className="block mb-2 text-lg font-semibold text-gray-700 dark:text-gray-200">
                    {label}
                </label>
            )}
            <div className="rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
                <Controller
                    name={name}
                    control={control}
                    render={({ field: { onChange, value } }) => (
                        <Editor
                            apiKey="m6r4im0syjsownqh9zhehv3dpdgwhkveh32biu30iq0ppwwy"
                            value={value}
                            initialValue={defaultValue}
                            init={{
                                height: 400,
                                menubar: false,
                                skin: "oxide",
                                content_css: "default",
                                plugins: [
                                    "image", "advlist", "autolink", "lists", "link", "charmap", "preview",
                                    "anchor", "searchreplace", "visualblocks", "code", "fullscreen",
                                    "insertdatetime", "media", "table", "help", "wordcount",
                                ],
                                toolbar:
                                    "undo redo | formatselect | bold italic underline blockquote | " +
                                    "alignleft aligncenter alignright alignjustify | " +
                                    "bullist numlist outdent indent | image media | removeformat | code",
                                content_style: `
                                    body {
                                        font-family: 'Inter', Helvetica, Arial, sans-serif;
                                        font-size: 15px;
                                        color: #1f2937;
                                        line-height: 1.0;
                                        padding: 1rem;
                                    }
                                    h1,h2,h3,h4 {
                                        font-weight: 600;
                                        color: #111827;
                                    }
                                    a {
                                        color: #2563eb;
                                        text-decoration: underline;
                                    }
                                    blockquote {
                                        border-left: 4px solid #3b82f6;
                                        padding-left: 0.75rem;
                                        color: #374151;
                                        font-style: italic;
                                    }
                                `,
                            }}
                            onEditorChange={onChange}
                        />
                        )}
                />
            </div>
        </div>
    )
}
