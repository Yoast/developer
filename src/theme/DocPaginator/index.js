import React from "react";
import DocPaginator from "@theme-original/DocPaginator";
import { useDocsSidebar } from "@docusaurus/plugin-content-docs/client";

/**
 * Finds the labels of the menu sections that lead to a page.
 *
 * @param {Object[]} items     The menu items to search in.
 * @param {string}   permalink The address of the page to find.
 * @param {string[]} trail     The labels of the sections that contain the items.
 *
 * @returns {string[]|null} The section labels, outermost first, or null if the page is not in the items.
 */
function findSectionTrail( items, permalink, trail = [] ) {
	for ( const item of items ) {
		if ( item.type === "category" ) {
			const categoryTrail = [ ...trail, item.label ];
			if ( item.href === permalink ) {
				return categoryTrail;
			}
			const found = findSectionTrail( item.items, permalink, categoryTrail );
			if ( found ) {
				return found;
			}
		} else if ( item.href === permalink ) {
			return trail;
		}
	}
	return null;
}

/**
 * Adds the label of the menu section to a navigation link.
 *
 * @param {Object|undefined} link    The navigation link, with a title and a permalink.
 * @param {Object|null}      sidebar The menu that is shown next to the page.
 *
 * @returns {Object|undefined} The navigation link, with a section when it has one.
 */
function withSection( link, sidebar ) {
	if ( ! link || ! sidebar ) {
		return link;
	}
	const trail = findSectionTrail( sidebar.items, link.permalink ) ?? [];
	const section = trail.filter( ( label ) => label.toLowerCase() !== link.title.toLowerCase() ).pop();
	return section ? { ...link, section } : link;
}

/**
 * Renders the previous and next links of a page, with the menu section of each link.
 *
 * @param {Object} props The props of the original component.
 *
 * @returns {JSX.Element} The previous and next links.
 */
export default function DocPaginatorWrapper( props ) {
	const sidebar = useDocsSidebar();
	return (
		<DocPaginator
			{ ...props }
			previous={ withSection( props.previous, sidebar ) }
			next={ withSection( props.next, sidebar ) }
		/>
	);
}
