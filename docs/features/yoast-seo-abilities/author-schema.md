---
id: author-schema
title: "Yoast SEO Abilities - Author schema"
sidebar_label: Author schema
description: This documentation explains the abilities that read and update a user's author schema settings, such as pronouns, social profiles, and (with Yoast SEO Premium) additional personal details.
---

Yoast SEO registers two abilities to work with a user's author schema settings: the pronouns, social profiles, and related details that are used to populate the Person schema for the user. One ability reads the settings and the other updates them. With Yoast SEO Premium active, they also read and update the user's additional details, such as their job title, employer, expertise, and awards.

## Permissions

Both abilities are gated behind the `edit_user` capability for the specific user whose settings are read or updated. This mirrors the capability that gates the user profile page:

* A user can always read and update their own author schema settings.
* An administrator can read and update any user's settings.

## Annotations

Each ability declares a set of [behavior annotations](overview.md#annotations) as hints for AI agents and other MCP clients:

| Ability | Read-only | Destructive | Idempotent |
|---|---|---|---|
| `yoast-seo/get-author-schema` | Yes | No | Yes |
| `yoast-seo/update-author-schema` | No | Not declared (`null`) | Yes |

## `get-author-schema`

Returns the current author schema settings of a user, keyed by field name, plus the `user_id`. This includes the [Yoast SEO Premium fields](#yoast-seo-premium-fields) when Premium is active. The only input is the required `user_id` (integer, ≥ 1) of the user whose settings to get.

The settings are returned as stored, so an empty value means the setting is not set. See the [`update-author-schema` input](#input) for what each field means.

When the `user_id` doesn't match an existing user, the ability returns a 404 error with the code `yoast_seo_user_not_found`.

### Usage

Send a _GET_ request to the ability's `/run` endpoint. To get the author schema settings of the user with ID 3:

```
GET /wp-json/wp-abilities/v1/abilities/yoast-seo/get-author-schema/run?input[user_id]=3
```

A successful response might look like this:

```json
{
    "user_id": 3,
    "wpseo_pronouns": "she/her",
    "facebook": "https://www.facebook.com/janedoe",
    "instagram": "",
    "linkedin": "https://www.linkedin.com/in/jane-doe/",
    "myspace": "",
    "pinterest": "",
    "soundcloud": "",
    "tumblr": "",
    "twitter": "janedoe",
    "youtube": "",
    "wikipedia": ""
}
```

## `update-author-schema`

Updates the author schema settings of a user and returns the new state of all of them.

### Input

Send a POST request to `/wp-json/wp-abilities/v1/abilities/yoast-seo/update-author-schema/run` with an `input` object containing `user_id` and any of the fields you want to change. Only the fields you include are changed; every other setting is left untouched.

| Field | Type | Description |
|---|---|---|
| `user_id` | integer (≥ 1) | **Required.** The ID of the user whose settings to update. |
| `wpseo_pronouns` | string | The pronouns of the user, such as `she/her`, `he/him`, or `they/them`. Can only be set when author archives are enabled and the current user can edit other users; a warning is returned otherwise. |
| `facebook` | string | The URL of the user's Facebook profile. Also used as the article author in the Open Graph meta tags of the user's posts. |
| `instagram` | string | The URL of the user's Instagram profile. |
| `linkedin` | string | The URL of the user's LinkedIn profile. |
| `myspace` | string | The URL of the user's MySpace profile. |
| `pinterest` | string | The URL of the user's Pinterest profile. |
| `soundcloud` | string | The URL of the user's SoundCloud profile. |
| `tumblr` | string | The URL of the user's Tumblr profile. |
| `twitter` | string | The X username of the user. A leading `@` is stripped automatically; a full X profile URL is also accepted and saved as the username. Also used in the X card meta tags: as the creator of the user's posts, and as the site's X account when the site represents this user. |
| `youtube` | string | The URL of the user's YouTube channel. |
| `wikipedia` | string | The URL of the Wikipedia page about the user. |

Social profile values are validated: an invalid URL is not saved and a warning is returned for that field. A provided empty string clears the setting. The other fields are still saved when one field fails validation.

#### Yoast SEO Premium fields

When Yoast SEO Premium is active, both abilities also include the fields below in their output schemas, and `update-author-schema` also accepts them in its input schema. Without Premium, sending them to `update-author-schema` is rejected as an unknown field.

| Field | Type | Description |
|---|---|---|
| `honorificPrefix` | string | The honorific prefix of the user, such as `Dr`, `Ms`, or `Mr`. |
| `honorificSuffix` | string | The honorific suffix of the user, such as `MD` or `PhD`. |
| `birthDate` | string (`YYYY-MM-DD`) | The birth date of the user. A date that does not exist (like `2024-02-31`) is not saved and returns a warning. |
| `gender` | string | The gender of the user, such as `female`, `male`, or `non-binary`. |
| `award` | array of strings | The awards the user received, such as `Most likely to succeed - 1991`. |
| `knowsAbout` | array of strings | The topics the user has expertise in, such as `PHP` or `90's rock music`. |
| `knowsLanguage` | array of strings | The languages the user speaks, such as `English` or `Dutch`. |
| `jobTitle` | string | The job title of the user, such as `software engineer`. |
| `worksFor` | string | The name of the user's employer, such as `Acme inc`. |
| `mastodon` | string | The URL of the user's Mastodon profile. Validated like the other social profiles. |

A provided list replaces the current one, and an empty list clears it. List items cannot contain commas, because the user profile page edits lists as comma-separated text; a list with such an item is not saved and returns a warning.

### Output

Returns the full set of author schema settings for the user after the update, in the same shape as [`get-author-schema`](#get-author-schema). When a field could not be saved as provided — for example because a social profile URL is invalid, or because pronouns cannot be set on this site — an extra `warning` field is included in the response explaining which fields were not saved.

When the `user_id` doesn't match an existing user, the ability returns a 404 error with the code `yoast_seo_user_not_found` and saves nothing.

### Usage

To update the LinkedIn profile and X username of the user with ID 3:

```
POST /wp-json/wp-abilities/v1/abilities/yoast-seo/update-author-schema/run
```

```json
{
    "input": {
        "user_id": 3,
        "linkedin": "https://www.linkedin.com/in/jane-doe/",
        "twitter": "janedoe"
    }
}
```

A successful response might look like this:

```json
{
    "user_id": 3,
    "wpseo_pronouns": "she/her",
    "facebook": "https://www.facebook.com/janedoe",
    "instagram": "",
    "linkedin": "https://www.linkedin.com/in/jane-doe/",
    "myspace": "",
    "pinterest": "",
    "soundcloud": "",
    "tumblr": "",
    "twitter": "janedoe",
    "youtube": "",
    "wikipedia": ""
}
```

When a field cannot be saved, the response includes a `warning`:

```json
{
    "user_id": 3,
    "wpseo_pronouns": "she/her",
    "facebook": "https://www.facebook.com/janedoe",
    "instagram": "",
    "linkedin": "https://www.linkedin.com/in/jane-doe/",
    "myspace": "",
    "pinterest": "",
    "soundcloud": "",
    "tumblr": "",
    "twitter": "janedoe",
    "youtube": "",
    "wikipedia": "",
    "warning": "The facebook setting could not be saved as provided, so its current value is returned. The other settings were saved."
}
```

## Full definition

A _GET_ request to `/wp-json/wp-abilities/v1/abilities` returns the complete definition of each ability. The following examples are shortened and leave out some of the field descriptions.

### `get-author-schema`

```json
{
    "name": "yoast-seo/get-author-schema",
    "label": "Get Author Schema",
    "description": "Get Yoast SEO's author schema settings of a user, which provide their pronouns, social profiles and, depending on the active add-ons, other details for the user's Person schema. That schema describes the user as the author of their posts, on their author archive, and as the site itself when the site represents this user. The settings are returned as stored, so an empty value means the setting is not set.",
    "category": "yoast-seo",
    "input_schema": {
        "type": "object",
        "additionalProperties": false,
        "required": ["user_id"],
        "properties": {
            "user_id": {
                "type": "integer",
                "minimum": 1,
                "description": "The ID of the user whose settings to get."
            }
        }
    },
    "output_schema": {
        "type": "object",
        "properties": {
            "user_id": { "type": "integer" },
            "wpseo_pronouns": {
                "type": "string",
                "description": "The pronouns of the user, like \"she/her\", \"he/him\" or \"they/them\"."
            },
            "facebook": { "type": "string" },
            "instagram": { "type": "string" },
            "linkedin": { "type": "string" },
            "myspace": { "type": "string" },
            "pinterest": { "type": "string" },
            "soundcloud": { "type": "string" },
            "tumblr": { "type": "string" },
            "twitter": {
                "type": "string",
                "description": "The X username of the user. It is also used in the X card meta tags: as the creator of the user's posts, and as the site's X account when the site represents this user."
            },
            "youtube": { "type": "string" },
            "wikipedia": { "type": "string" }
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

### `update-author-schema`

```json
{
    "name": "yoast-seo/update-author-schema",
    "label": "Update Author Schema",
    "description": "Update Yoast SEO's author schema settings of a user, which provide their pronouns, social profiles and, depending on the active add-ons, other details for the user's Person schema. That schema describes the user as the author of their posts, on their author archive, and as the site itself when the site represents this user. Only the settings you provide are changed; a provided empty string clears that setting. These settings are published as personal details about the user: only use values you were given, never guessed, inferred (for example pronouns from a name) or found elsewhere, and confirm them before saving. A leading @ is removed from the X username, and an X profile URL is also accepted and saved as the username. Only users who can edit other users can change the pronouns.",
    "category": "yoast-seo",
    "input_schema": {
        "type": "object",
        "additionalProperties": false,
        "required": ["user_id"],
        "properties": {
            "user_id": {
                "type": "integer",
                "minimum": 1,
                "description": "The ID of the user whose settings to update."
            },
            "wpseo_pronouns": {
                "type": "string",
                "description": "The pronouns of the user, like \"she/her\", \"he/him\" or \"they/them\"."
            },
            "facebook": {
                "type": "string",
                "description": "The URL of the user's Facebook profile. It is also used as the article author in the Open Graph meta tags of the user's posts."
            },
            "instagram": { "type": "string" },
            "linkedin": { "type": "string" },
            "myspace": { "type": "string" },
            "pinterest": { "type": "string" },
            "soundcloud": { "type": "string" },
            "tumblr": { "type": "string" },
            "twitter": {
                "type": "string",
                "description": "The X username of the user. It is also used in the X card meta tags: as the creator of the user's posts, and as the site's X account when the site represents this user."
            },
            "youtube": { "type": "string" },
            "wikipedia": { "type": "string" }
        }
    },
    "output_schema": {
        "type": "object",
        "properties": {
            "user_id": { "type": "integer" },
            "wpseo_pronouns": { "type": "string" },
            "facebook": { "type": "string" },
            "instagram": { "type": "string" },
            "linkedin": { "type": "string" },
            "myspace": { "type": "string" },
            "pinterest": { "type": "string" },
            "soundcloud": { "type": "string" },
            "tumblr": { "type": "string" },
            "twitter": { "type": "string" },
            "youtube": { "type": "string" },
            "wikipedia": { "type": "string" },
            "warning": {
                "type": "string",
                "description": "Only present when a requested setting could not be applied or saved, for example when a social profile is not a valid URL. Meant to be relayed to the user."
            }
        }
    },
    "meta": {
        "annotations": {
            "readonly": false,
            "destructive": null,
            "idempotent": true
        },
        "show_in_rest": true,
        "mcp": {
            "public": true
        }
    }
}
```

The last sentence of the `update-author-schema` description depends on the site: when author archives are disabled, it reads "Author archives are disabled on this site, so the pronouns cannot be changed." instead.

The definitions above are the ones returned on a site without Yoast SEO Premium. With Premium active, the [Yoast SEO Premium fields](#yoast-seo-premium-fields) are also listed in the output schema of both abilities, and in the input schema of `update-author-schema`.

## How to disable them programmatically

You can unregister either of these abilities through the WordPress-native `wp_abilities_api_init` action. Remove a name from the array to keep that ability enabled:

```php
<?php
add_action( 'wp_abilities_api_init', function() {
    $abilities = [
        'yoast-seo/get-author-schema',
        'yoast-seo/update-author-schema',
    ];
    foreach ( $abilities as $ability ) {
        if ( wp_has_ability( $ability ) ) {
            wp_unregister_ability( $ability );
        }
    }
}, 20 ); // Run after Yoast SEO registers at default priority 10.
```
