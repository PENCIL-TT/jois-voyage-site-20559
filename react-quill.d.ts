declare module 'react-quill' {
    import React from 'react';
    
    export interface ReactQuillProps {
        theme?: string;
        modules?: any;
        formats?: string[];
        value?: string;
        onChange?: (value: string, delta: any, source: any, editor: any) => void;
        placeholder?: string;
        className?: string;
        ref?: React.Ref<any>;
    }

    export default class ReactQuill extends React.Component<ReactQuillProps> {
        getEditor(): any;
    }
}