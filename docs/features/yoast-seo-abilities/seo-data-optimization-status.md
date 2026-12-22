---
id: seo-data-optimization-status
title: "Yoast SEO Abilities - SEO data optimization status"
sidebar_label: SEO data optimization status
description: This documentation explains the ability that reports whether the Yoast SEO data optimization is enabled and complete.
---

Yoast SEO registers one ability that reports the status of its SEO data optimization: the process that builds Yoast SEO's [indexables](/features/indexables/functional-specification.md), started from the **Optimize SEO Data** section of **Yoast SEO** → **Tools**.

The [Analysis scores](analysis-scores.md), [Post's SEO data](posts-seo-data.md), [Term's SEO data](terms-seo-data.md), and [Author SEO data](author-seo-data.md) abilities depend on the indexables:

* They are only available when the SEO data optimization is enabled. It is disabled by default on non-production environments, and custom code can [disable it](/features/indexables/filters.md#disabling-indexables-completely) on any environment.
* They only find content whose SEO data has been optimized, so while the SEO data optimization hasn't finished, they can miss content that exists.

This ability lets an agent find out why those abilities are missing, or why they don't find content that exists, and point the user to where the optimization is started.

## Permissions

The ability is gated behind the `wpseo_manage_options` capability, the same capability that gates the Tools page where the SEO data optimization is started.

## Annotations

The ability declares a set of [behavior annotations](overview.md#annotations) as hints for AI agents and other MCP clients:

| Ability | Read-only | Destructive | Idempotent |
|---|---|---|---|
| `yoast-seo/get-seo-data-optimization-status` | Yes | No | Yes |

## Availability

The ability is always available, including when the SEO data optimization is disabled, since that is one of the situations it reports on.

## Input

The ability takes no input; an empty `input` object is also accepted.

## Output

| Field | Type | Description |
|---|---|---|
| `optimization_enabled` | boolean | Whether the SEO data optimization is enabled. It is disabled on non-production environments, unless custom code enables it, and custom code can also disable it on any environment. |
| `optimization_complete` | boolean | Whether the SEO data optimization is complete for the data that the SEO data and score abilities read. Always `false` when the SEO data optimization is disabled. |
| `optimization_url` | string (URI) | The URL of the Yoast SEO Tools page, where a user who can manage the options of the site, like an administrator, starts the SEO data optimization. |

The ability doesn't start the SEO data optimization itself.

## Usage

Send a _GET_ request to the ability's `/run` endpoint:

```
GET /wp-json/wp-abilities/v1/abilities/yoast-seo/get-seo-data-optimization-status/run
```

On a site where the SEO data optimization is enabled but hasn't finished yet, the response looks like this:

```json
{
    "optimization_enabled": true,
    "optimization_complete": false,
    "optimization_url": "https://example.com/wp-admin/admin.php?page=wpseo_tools"
}
```

## Full definition

A _GET_ request to `/wp-json/wp-abilities/v1/abilities` returns the complete definition of the ability:

```json
{
    "name": "yoast-seo/get-seo-data-optimization-status",
    "label": "Get SEO Data Optimization Status",
    "description": "Get whether the SEO data optimization of Yoast SEO is enabled, and whether it is complete. The abilities that get or update the SEO data of posts, terms and authors, and the abilities that get the scores, are only available when the SEO data optimization is enabled, and only find content whose SEO data has been optimized, so while the SEO data optimization has not finished, they can miss content that exists. This status explains why those abilities can be missing or not find content that exists. Only a user who can manage the options of the site, like an administrator, can start the SEO data optimization, from the Tools page of the plugin.",
    "category": "yoast-seo",
    "input_schema": {
        "type": "object",
        "additionalProperties": false,
        "default": {}
    },
    "output_schema": {
        "type": "object",
        "properties": {
            "optimization_enabled": {
                "type": "boolean",
                "description": "Whether the SEO data optimization is enabled. It is disabled on non-production environments, unless custom code enables it, and custom code can also disable it on any environment."
            },
            "optimization_complete": {
                "type": "boolean",
                "description": "Whether the SEO data optimization is complete for the data that the SEO data and score abilities read. Always false when the SEO data optimization is disabled."
            },
            "optimization_url": {
                "type": "string",
                "format": "uri",
                "description": "The URL of the Tools page of the plugin, where a user who can manage the options of the site, like an administrator, starts the SEO data optimization."
            }
        }
    },
    "meta": {
        "annotations": {
            "readonly": true,
            "destructive": false,
            "idempotent": true
        },
        "show_in_rest": true,
        "mcp": {
            "public": true
        }
    }
}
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
