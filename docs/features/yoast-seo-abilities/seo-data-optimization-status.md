---
id: seo-data-optimization-status
title: "Yoast SEO Abilities - SEO data optimization status"
sidebar_label: SEO data optimization status
description: This documentation explains the ability that returns the status of Yoast SEO's SEO data optimization.
---

Yoast SEO registers one read-only ability to get the status of its SEO data optimization: whether it is enabled and whether it has completed. It also returns the URL of the Tools page where an administrator can start or resume the optimization.

## Why this ability exists

Several Yoast SEO abilities—the abilities that read or update the SEO data of posts, terms, and authors, and the abilities that return analysis scores—are only available when the SEO data optimization is **enabled**, and they can only find content whose SEO data has already been optimized. While the optimization is running but not yet complete, those abilities may miss content that exists on the site.

Calling `yoast-seo/get-seo-data-optimization-status` before those abilities lets an agent (or other consumer) explain to the user why results may be incomplete, or prompt them to enable and complete the optimization first.

## Permissions

The `yoast-seo/get-seo-data-optimization-status` ability is gated behind the `wpseo_manage_options` capability. Only users who can manage the options of the site, like administrators, can call it.

## Annotations

The ability declares a set of [behavior annotations](overview.md#annotations) as hints for AI agents and other MCP clients:

| Ability | Read-only | Destructive | Idempotent |
|---|---|---|---|
| `yoast-seo/get-seo-data-optimization-status` | Yes | No | Yes |

## Input

This ability takes no input.

## Output

The response is an object with the following fields:

| Field | Type | Description |
|---|---|---|
| `optimization_enabled` | boolean | Whether the SEO data optimization is enabled. |
| `optimization_complete` | boolean | Whether the SEO data optimization is complete for the data that the SEO data and score abilities read. Always `false` when the optimization is disabled. |
| `optimization_url` | string (URI) | The URL of the Tools page of the plugin, where a user who can manage the options of the site, like an administrator, can start the SEO data optimization. |

**Example response:**

```json
{
    "optimization_enabled": true,
    "optimization_complete": false,
    "optimization_url": "https://example.com/wp-admin/admin.php?page=wpseo_tools"
}
```

## Usage

Send a GET request to the ability's `/run` endpoint:

```
GET /wp-json/wp-abilities/v1/abilities/yoast-seo/get-seo-data-optimization-status/run
```

## How to disable it programmatically

You can unregister this ability through the WordPress-native `wp_abilities_api_init` action:

```php
<?php
add_action( 'wp_abilities_api_init', function() {
    if ( wp_has_ability( 'yoast-seo/get-seo-data-optimization-status' ) ) {
        wp_unregister_ability( 'yoast-seo/get-seo-data-optimization-status' );
    }
}, 20 ); // Run after Yoast SEO registers at default priority 10.
```
