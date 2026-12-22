---
id: feature-toggles
title: "Yoast SEO Abilities - Feature toggles"
sidebar_label: Feature toggles
description: This documentation explains the abilities that check and enable or disable Yoast SEO features.
---

Yoast SEO registers one ability that lets agents check which features are enabled, and six abilities that let them enable or disable individual features. Each of the six writes the corresponding option and—when the feature has side-effects on toggle—performs the additional work (generating or removing a file, flushing a cache, etc.).

## Permissions

Every feature-toggle ability is gated behind the `wpseo_manage_options` capability, the same capability that gates the Yoast SEO settings page where those toggles live.

## Annotations

Every ability declares [behavior annotations](overview.md#annotations) as hints for AI agents and other MCP clients:

| Ability | Read-only | Destructive | Idempotent |
|---|---|---|---|
| `yoast-seo/get-feature-statuses` | Yes | No | Yes |
| `yoast-seo/set-llms-txt-status` | No | Not declared (`null`) | Yes |
| `yoast-seo/set-schema-aggregation-endpoint-status` | No | Not declared (`null`) | Yes |
| `yoast-seo/set-schema-framework-status` | No | Not declared (`null`) | Yes |
| `yoast-seo/set-xml-sitemap-status` | No | Not declared (`null`) | Yes |
| `yoast-seo/set-open-graph-status` | No | Not declared (`null`) | Yes |
| `yoast-seo/set-x-card-status` | No | Not declared (`null`) | Yes |

Here, the destructive hint of the set abilities is left undeclared because disabling a feature removes or stops serving content (the llms.txt file, Open Graph tags, the schema graph, sitemaps, etc.), which may be unwanted.

:::caution
Abilities can change settings that the Yoast UI normally double-checks with confirmation warnings, such as turning the Schema Framework off. That double check doesn't happen here, so it's worth knowing what you're changing before you change it. Use is at the user's discretion.
:::

## Features turned off by code

Some features can be turned off by code on the site, regardless of their setting:

- The **Schema Framework**, when a [`wpseo_json_ld_output` filter](/features/schema/api.md#to-disable-schema-entirely-on-the-frontend) returns `false` or an empty array.
- **X card data**, when a `wpseo_output_twitter_card` filter returns `false`.

In that case, [`get-feature-statuses`](#yoast-seoget-feature-statuses) reports the feature as disabled, even when its setting is on. Enabling the feature with its set ability still saves the setting, but has no effect until that code is removed, so the response includes a [`warning`](#input-and-output).

## Input and output

Every set ability accepts a single `enabled` boolean and returns an `enabled` boolean confirming the new state of the setting. Some of them additionally return a `warning` string, meant to be relayed to the user:

- `set-llms-txt-status`, when the feature was enabled but the llms.txt file could not be generated.
- `set-schema-framework-status` and `set-x-card-status`, when the feature was enabled but [code on the site turns it off](#features-turned-off-by-code).

**Request body (POST to `/run`):**

```json
{
    "input": {
        "enabled": true
    }
}
```

**Typical response:**

```json
{
    "enabled": true
}
```

**Response for `set-llms-txt-status` when file generation fails:**

```json
{
    "enabled": true,
    "warning": "The llms.txt file could not be generated."
}
```

**Response for `set-schema-framework-status` when code on the site turns the graph off:**

```json
{
    "enabled": true,
    "warning": "The Schema Framework setting is turned on, but code on the site, like a filter, turns the structured data graph off, so the graph is not output until that code is removed."
}
```

**Response for `set-x-card-status` when code on the site turns the tags off:**

```json
{
    "enabled": true,
    "warning": "The X card data setting is turned on, but code on the site, like a filter, turns the X card meta tags off, so the tags are not output until that code is removed."
}
```

## Availability

`yoast-seo/get-feature-statuses` and most set abilities are always available. Two set abilities have conditions:

- **`yoast-seo/set-llms-txt-status`** — not available on WordPress multisite installations. The llms.txt feature cannot be enabled on a network, so the ability is not offered rather than failing on every call.
- **`yoast-seo/set-xml-sitemap-status`** — not available when a network admin has forbidden the XML sitemap for the site. In that case the option validation silently forces the feature back off on save, making every call a no-op, so the ability is not offered instead.

An unavailable ability does not appear in the `/wp-json/wp-abilities/v1/abilities` listing.

## `yoast-seo/get-feature-statuses`

Returns whether each Yoast SEO feature is enabled and in effect on the site. A feature is `true` only when its setting is on and no [code on the site turns it off](#features-turned-off-by-code).

Every feature is listed, including one whose set ability is [not available](#availability) on the site, like llms.txt on multisite. The ability takes no input; an empty `input` object is also accepted.

| Key | Feature | Set ability |
|---|---|---|
| `llms_txt` | llms.txt | `yoast-seo/set-llms-txt-status` |
| `xml_sitemap` | XML sitemap | `yoast-seo/set-xml-sitemap-status` |
| `open_graph` | Open Graph data | `yoast-seo/set-open-graph-status` |
| `x_card` | X card data | `yoast-seo/set-x-card-status` |
| `schema_framework` | Schema Framework | `yoast-seo/set-schema-framework-status` |
| `schema_aggregation_endpoint` | Schema aggregation endpoint | `yoast-seo/set-schema-aggregation-endpoint-status` |

**Usage:**

```
GET /wp-json/wp-abilities/v1/abilities/yoast-seo/get-feature-statuses/run
```

**Response:**

```json
{
    "llms_txt": false,
    "xml_sitemap": true,
    "open_graph": true,
    "x_card": true,
    "schema_framework": true,
    "schema_aggregation_endpoint": false
}
```

## `yoast-seo/set-llms-txt-status`

Enables or disables Yoast SEO's llms.txt feature. Enabling it generates an llms.txt file for the site and keeps it up to date; disabling it removes the generated file.

**Usage:**

```
POST /wp-json/wp-abilities/v1/abilities/yoast-seo/set-llms-txt-status/run
```

```json
{
    "input": {
        "enabled": true
    }
}
```

## `yoast-seo/set-schema-aggregation-endpoint-status`

Enables or disables Yoast SEO's Schema aggregation endpoint feature. Enabling it serves the site's public structured data as a schema map at `/schemamap.xml` and through the schema aggregator REST endpoints, so conversational interfaces like NLWeb can query the site's content; disabling it stops serving them.

**Usage:**

```
POST /wp-json/wp-abilities/v1/abilities/yoast-seo/set-schema-aggregation-endpoint-status/run
```

```json
{
    "input": {
        "enabled": true
    }
}
```

## `yoast-seo/set-schema-framework-status`

Enables or disables Yoast SEO's Schema Framework feature. Enabling it outputs a single structured data graph (JSON-LD) on the site's pages, so search engines and language models can consistently read every person, product, organization, and piece of content; disabling it stops outputting the graph. If [code on the site](#features-turned-off-by-code), like a filter, turns the graph off, enabling it has no effect until that code is removed, and the response includes a `warning`.

**Usage:**

```
POST /wp-json/wp-abilities/v1/abilities/yoast-seo/set-schema-framework-status/run
```

```json
{
    "input": {
        "enabled": true
    }
}
```

## `yoast-seo/set-xml-sitemap-status`

Enables or disables Yoast SEO's XML sitemap feature. Enabling it serves the sitemap index at `/sitemap_index.xml` and its sub-sitemaps, and replaces the WordPress core sitemaps; disabling it stops serving them.

**Usage:**

```
POST /wp-json/wp-abilities/v1/abilities/yoast-seo/set-xml-sitemap-status/run
```

```json
{
    "input": {
        "enabled": true
    }
}
```

## `yoast-seo/set-open-graph-status`

Enables or disables Yoast SEO's Open Graph data feature. Enabling it outputs Open Graph meta tags on the site's pages, so Facebook and other social media can display a preview with an image and a text excerpt when a link to the site is shared; disabling it stops outputting the tags.

**Usage:**

```
POST /wp-json/wp-abilities/v1/abilities/yoast-seo/set-open-graph-status/run
```

```json
{
    "input": {
        "enabled": false
    }
}
```

## `yoast-seo/set-x-card-status`

Enables or disables Yoast SEO's X card data feature. Enabling it outputs X card meta tags on the site's pages, so X can display a preview with an image and a text excerpt when a link to the site is shared; disabling it stops outputting the tags. If [code on the site](#features-turned-off-by-code), like a filter, turns the tags off, enabling it has no effect until that code is removed, and the response includes a `warning`.

**Usage:**

```
POST /wp-json/wp-abilities/v1/abilities/yoast-seo/set-x-card-status/run
```

```json
{
    "input": {
        "enabled": false
    }
}
```

## How to disable them programmatically

You can unregister any of these abilities through the WordPress-native `wp_abilities_api_init` action. Remove a name from the array to keep that ability enabled:

```php
<?php
add_action( 'wp_abilities_api_init', function() {
    $abilities = [
        'yoast-seo/get-feature-statuses',
        'yoast-seo/set-llms-txt-status',
        'yoast-seo/set-schema-aggregation-endpoint-status',
        'yoast-seo/set-schema-framework-status',
        'yoast-seo/set-xml-sitemap-status',
        'yoast-seo/set-open-graph-status',
        'yoast-seo/set-x-card-status',
    ];
    foreach ( $abilities as $ability ) {
        if ( wp_has_ability( $ability ) ) {
            wp_unregister_ability( $ability );
        }
    }
}, 20 ); // Run after Yoast SEO registers at default priority 10.
```
