/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from "@wordpress/i18n";

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from "@wordpress/block-editor";

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import "./editor.scss";

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit() {
	return (
		< div {...useBlockProps()} >
			< div className             = "todo-interactivity-api-editor" >
				< h3 > {__( "Todo List (Interactivity API)", "interactivity-api-demo" )} < / h3 >
				< p className           = "demo-description" >
					{__(
						"This todo list uses WordPress Interactivity API. Notice how the logic is declarative in HTML with data attributes.",
						"interactivity-api-demo",
					)}
				< / p >
				< div className         = "todo-preview" >
					< div className     = "todo-input-preview" >
						< input
							type        = "text"
							placeholder = {__( "Add a new todo...", "interactivity-api-demo" )}
							disabled
						/ >
						< button disabled > Add < / button >
					< / div >
					< ul className      = "todo-list-preview" >
						< li className  = "todo-item-preview" >
							< span > {__( "Sample todo item", "interactivity-api-demo" )} < / span >
						< / li >
					< / ul >
				< / div >
			< / div >
		< / div >
	);
}
