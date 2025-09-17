import { useRef } from "react";
import { useEffect } from "react";

/**
 * Custom React hook to update the document title.
 * 
 * This hook sets the document's title to the provided value when the component mounts
 * or when the `title` changes. When the component unmounts, it restores the previous title.
 *
 * @param {string} [title=""] - The new title to set for the document. If not provided, the original title is used.
 * @returns {void}
 *
 * @example
 * useDocumentTitle("My Page Title");
 */
export function useDocumentTitle(title = "") {

    const titleRef = useRef(document.title);

    useEffect(() => {
        const previousTitle = document.title;
        return () => {
            document.title = previousTitle;
        }
    }, []);


    useEffect(() => {
        // Set the document title to the provided value, or fallback to the original title if none is given
        document.title = title ? title : titleRef.current;

    }, [title]);

}