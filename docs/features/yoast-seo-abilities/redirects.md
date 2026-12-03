---
id: redirects
title: "Yoast SEO Abilities - Redirects"
sidebar_label: Redirects
description: This documentation explains the Yoast SEO Premium ability that lists the redirects configured on a site.
---

Yoast SEO Premium registers one ability to work with its redirects: it lists the redirects configured in **Yoast SEO** → **Redirects**, optionally filtered by origin URL, destination URL, redirect type, or format. An agent can use it, for example, to check whether a redirect already exists for a URL.

## Permissions

The ability is gated behind the `wpseo_manage_redirects` capability, the same capability that gates the **Redirects** page. By default, administrators, editors, SEO managers, and SEO editors have it.

## Annotations

The ability declares a set of [behavior annotations](overview.md#annotations) as hints for AI agents and other MCP clients:

| Ability | Read-only | Destructive | Idempotent |
|---|---|---|---|
| `yoast-seo/get-redirects` | Yes | No | Yes |

## Availability

The ability is only available when Yoast SEO Premium is active. An unavailable ability does not appear in the `/wp-json/wp-abilities/v1/abilities` listing.

## `yoast-seo/get-redirects`

Returns the redirects that match the filters you provide, one page of results at a time.

### Input

Every field is optional. Without input, the ability returns the first 25 redirects.

| Field | Type | Description |
|---|---|---|
| `origins` | array of strings | The origin URLs to filter by. The ability returns the redirects whose origin matches any of the values. |
| `destinations` | array of strings | The destination URLs to filter by. The ability returns the redirects whose target matches any of the values. Use an empty string to match the redirects without a destination (410 and 451 redirects). |
| `types` | array of integers | The redirect types to filter by: `301` (moved permanently), `302` (found), `307` (temporary redirect), `410` (content deleted), or `451` (unavailable for legal reasons). |
| `format` | string | The redirect format to filter by: `plain` for redirects that match a single origin URL, or `regex` for redirects that match origins by regular expression. |
| `per_page` | integer | The number of redirects to return per page, from 1 to 100. Defaults to 25. |
| `page` | integer | The page of results to return. The first page is 1, which is also the default. |

A redirect must match every filter you provide. Within `origins`, `destinations`, and `types`, matching any one of the values is enough.

The `origins` and `destinations` filters match whole URLs only, never parts of them:

- For a page on the site, provide its full URL. The ability converts it to the stored form, so it matches with or without a trailing slash.
- For the home page, provide the home URL, with or without a trailing slash.
- For an external destination, provide the absolute URL exactly as the redirect stores it, including the protocol and any trailing slash.
- A regex redirect only matches an `origins` value that equals its stored pattern exactly.

The following inputs return a validation error: an unknown field, a value of the wrong type, an empty list, an empty string in `origins`, a type or format that isn't listed above, a `per_page` outside 1 to 100, or a `page` below 1.

**Usage:**

To list the first page of all redirects:

```
GET /wp-json/wp-abilities/v1/abilities/yoast-seo/get-redirects/run
```

To check whether a redirect exists for a URL, pass the URL (URL-encoded) in `origins`:

```
GET /wp-json/wp-abilities/v1/abilities/yoast-seo/get-redirects/run?input[origins][]=https%3A%2F%2Fexample.com%2Fold-page%2F
```

To list the second page of the 301 and 302 redirects, 50 per page:

```
GET /wp-json/wp-abilities/v1/abilities/yoast-seo/get-redirects/run?input[types][]=301&input[types][]=302&input[per_page]=50&input[page]=2
```

To list the redirects without a destination:

```
GET /wp-json/wp-abilities/v1/abilities/yoast-seo/get-redirects/run?input[destinations][]=
```

### Output

| Field | Type | Description |
|---|---|---|
| `redirects` | array of objects | The redirects on the requested page of results. |
| `redirects[].origin` | string | The origin as stored: a site-relative path for plain redirects, or the regular expression pattern for regex redirects. |
| `redirects[].origin_url` | string \| null | The absolute origin URL for plain redirects. `null` for regex redirects, because their origin is a pattern. |
| `redirects[].target` | string | The target as stored: site-relative when it points to the site, absolute when it is external, and empty when the redirect has no target (410 and 451 redirects). |
| `redirects[].target_url` | string \| null | The absolute target URL. `null` when the redirect has no target. |
| `redirects[].type` | integer | The redirect type: `301`, `302`, `307`, `410`, or `451`. |
| `redirects[].format` | string | The redirect format: `plain` or `regex`. |
| `total` | integer | The total number of redirects that match the filters, across all pages. |
| `page` | integer | The returned page of results. |
| `per_page` | integer | The number of redirects per page used for the response. |

**Response:**

```json
{
    "redirects": [
        {
            "origin": "old-page",
            "origin_url": "https://example.com/old-page",
            "target": "new-page",
            "target_url": "https://example.com/new-page",
            "type": 301,
            "format": "plain"
        },
        {
            "origin": "discontinued-product",
            "origin_url": "https://example.com/discontinued-product",
            "target": "",
            "target_url": null,
            "type": 410,
            "format": "plain"
        },
        {
            "origin": "^old-blog/.*",
            "origin_url": null,
            "target": "blog",
            "target_url": "https://example.com/blog",
            "type": 301,
            "format": "regex"
        }
    ],
    "total": 3,
    "page": 1,
    "per_page": 25
}
```

When `total` is higher than `per_page`, request the following pages to get the remaining redirects. A page after the last one returns an empty `redirects` list.

:::caution
The ability lists the redirects as stored and doesn't check that they are in effect. When the option in **Yoast SEO** → **Redirects** → **Redirect method** is set to **.htaccess** (on Apache) or **Web Server** (on other servers) instead of **PHP**, the web server serves the redirects from the `.htaccess` file or from a generated redirect file, which you may need to include in the server configuration. The ability's description then tells agents to request an origin URL to confirm that a redirect is in effect.

With that redirect method, the web server resolves relative origins and targets from the domain root: the actual URL is the domain, a slash, and the stored value. That URL can differ from `origin_url` and `target_url`, for example on a site whose home URL has a path. An `origins` filter can then miss redirects, so to find a redirect by its origin, list the redirects without the `origins` filter and compare the stored `origin` values. A `destinations` filter can return extra matches, which you need to discard.
:::

## How to disable it programmatically

You can unregister this ability through the WordPress-native `wp_abilities_api_init` action:

```php
<?php
add_action( 'wp_abilities_api_init', function() {
    if ( wp_has_ability( 'yoast-seo/get-redirects' ) ) {
        wp_unregister_ability( 'yoast-seo/get-redirects' );
    }
}, 20 ); // Run after Yoast SEO Premium registers at default priority 10.
```
