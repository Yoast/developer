import React from "react";
import PaginatorNavLink from "@theme-original/PaginatorNavLink";

/**
 * Renders a previous or next link, with the menu section of the linked page on a row below the sublabel.
 *
 * @param {Object}      props          The props of the original component.
 * @param {string}      props.section  The label of the menu section of the linked page.
 * @param {JSX.Element} props.subLabel The sublabel of the link.
 *
 * @returns {JSX.Element} The previous or next link.
 */
export default function PaginatorNavLinkWrapper( { section, subLabel, ...props } ) {
	return (
		<PaginatorNavLink
			{ ...props }
			subLabel={ section ? <>{ subLabel }{ " " }<span className="paginationNavSection">{ section }</span></> : subLabel }
		/>
	);
}
