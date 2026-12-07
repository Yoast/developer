---
id: overview
title: "Assessments: Overview"
sidebar_label: Overview
description: This documentation provides a list of all assessments in the Yoast SEO content analysis, and explains how they are scored.
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

The Yoast SEO content analysis is made up of separate checks, called **assessments**. Each assessment checks one aspect of a text, gives it a score, and shows feedback with a traffic light. This page explains how the scores work and lists all assessments. Each assessment has its own page with the details.

Most assessments are part of the [`yoastseo`](https://github.com/Yoast/wordpress-seo/tree/trunk/packages/yoastseo) JavaScript package. Some assessments are only available in [Yoast SEO Premium](https://yoast.com/product/yoast-seo-premium-wordpress/), in [Yoast SEO for Shopify](https://yoast.com/product/yoast-seo-shopify/), or in the add-ons [Yoast Local SEO](https://yoast.com/product/local-seo-wordpress/), [Yoast Video SEO](https://yoast.com/product/video-seo-wordpress/) and [Yoast WooCommerce SEO](https://yoast.com/product/yoast-woocommerce-seo/).

These pages describe the current analysis. If a page and the code disagree, the code in the [`yoastseo` package](https://github.com/Yoast/wordpress-seo/tree/trunk/packages/yoastseo) is correct. Please [open an issue](https://github.com/Yoast/developer/issues) so we can fix the page.

The inclusive language assessments are not documented here yet.

## How to read an assessment page
Each assessment page starts with a card with the main information:

| Field | Meaning |
|---|---|
| **Name in code** | The class name of the assessment, linked to its source code when the code is public. |
| **Title URL** | The link on the assessment name in the feedback. The linked part is shown in bold in the feedback strings. |
| **Call to action URL** | The link on the call to action in the feedback. The linked part is shown in bold in the feedback strings. |
| **When it applies** | When the assessment runs and shows a result. |
| **Product** | The product the assessment is part of: Yoast SEO (Free), Yoast SEO Premium, Yoast SEO for Shopify, or an add-on. |
| **Content types** | The content types the assessment runs on. See [Assessments per content type](#assessments-per-content-type). |
| **Related keyphrases** (SEO only) | Whether the assessment also runs for related keyphrases (a Yoast SEO Premium feature). |
| **Uses synonyms** (SEO only) | Whether keyphrase synonyms (a Yoast SEO Premium feature) are also used. |
| **Languages** | Whether the assessment works the same in all languages, or has language-specific behavior. |
| **Cornerstone** | Whether the scoring is different for [cornerstone content](https://yoast.com/cornerstone-content-guide/). |
| **Uses highlighting** | Whether the assessment can highlight the relevant parts of the text in the editor (the eye icon). |
| **Uses morphology (Premium)** (SEO only) | Whether the assessment also matches other word forms of the keyphrase (for example, plural forms) in Yoast SEO Premium. |

Below the card, a table shows the scoring criteria. In the feedback strings, `X` stands for a number that is filled in by the analysis.

The links and feedback strings on the assessment pages are the ones in Yoast SEO for WordPress. Yoast SEO for Shopify uses different shortlinks, which lead to the same articles. Yoast SEO for Google Docs can show the default feedback strings of the `yoastseo` package, which are sometimes slightly different (for example, without the percentage in the Word complexity feedback).

## SEO analysis: how are individual traffic lights assigned?
Each SEO assessment gives an individual score. The score defines the traffic light:

| Individual score | Rating |
|---|---|
| < 0 | Very bad (red traffic light) |
| 0 | Feedback (gray traffic light) |
| 1-4 | Bad (red traffic light) |
| 5-7 | OK (orange traffic light) |
| 8-9 | Good (green traffic light) |

An assessment that returns a result without a score is not shown. A score of exactly 0 always gives a gray traffic light.

## SEO analysis: how is the overall score calculated?

* Overall score = ( sum of individual scores from each assessment ) / ( number of individual scores * 9 ) * 100
* Round this number.
* Example with three individual scores of 3, 6, and 9:

( 3 + 6 + 9 ) / ( 3 * 9 ) * 100 = **66.67** → rounded to **67**

The logic behind the formula is as follows:
* The overall score is the mean of the individual scores, adjusted to fit a 0-100 scale.
* Multiplying the result by 100 is necessary to fit a 0-100 scale instead of a 0-1 scale.
* Dividing the sum of individual scores by the number of scores * 9 (rather than simply by the number of scores) is necessary because the maximum score an individual assessment can have is 9.

Assessments that return a result without a score (for example, image assessments when no image is flagged) are not shown and are not counted.

To get the overall traffic light, the overall score is divided by 10. The result is rated with the same scale as the individual scores (see [`getIndicatorForScore.js`](https://github.com/Yoast/wordpress-seo/blob/trunk/packages/js/src/analysis/getIndicatorForScore.js)):

| Overall score | Divided by 10 | Traffic light |
|---|---|---|
| 40 or lower | 4 or lower | Red |
| 41-70 | 4.1-7 | Orange |
| 71 or higher | 7.1 or higher | Green |

In the example above, 67 / 10 = 6.7, so the overall traffic light is orange. An overall score of exactly 0 gives a gray traffic light.

## Readability analysis: how are individual traffic lights assigned?
Each readability assessment gives an individual score. The score defines the traffic light. Unlike the SEO analysis, the readability analysis doesn't average the scores. Instead, it counts problems: each red or orange result adds **penalty points**. Green results add no penalty points.

| Individual score | Rating | Penalty (fully supported languages) | Penalty (other languages) |
|---|---|---|---|
| 0 | Feedback (gray traffic light) | 0 | 0 |
| 1-4 | Bad (red traffic light) | 3 | 4 |
| 5-7 | OK (orange traffic light) | 2 | 2 |
| 8-10 | Good (green traffic light) | 0 | 0 |

Fully supported languages are English, Dutch, German, Italian, Russian, French and Spanish. In these languages, all language-specific readability assessments are available. See the [readability support per language](https://github.com/Yoast/wordpress-seo/tree/trunk/packages/yoastseo/README.md#readability-analysis).

## Readability analysis: how is the overall score calculated?
If there is only one result or none, the overall readability score is not available, and the traffic light is gray. This is usually the case for an empty text, where only [Text presence](readability/text-presence.md) gives a result.

Otherwise, the penalties of all assessments are added up. The sum defines the overall score. To get the overall traffic light, the overall score is divided by 10, and the result is rated with the same scale as the individual scores (see [`getIndicatorForScore.js`](https://github.com/Yoast/wordpress-seo/blob/trunk/packages/js/src/analysis/getIndicatorForScore.js)):

| Sum of penalties (fully supported languages) | Sum of penalties (other languages) | Overall score | Divided by 10 | Traffic light |
|---|---|---|---|---|
| 7 or more | 5 or more | 30 | 3 | Red |
| 5-6 | 3-4 | 60 | 6 | Orange |
| 4 or less | 2 or less | 90 | 9 | Green |

Languages that are not fully supported have fewer readability assessments. Because there are fewer checks, each problem counts more: a red result gives 4 penalty points instead of 3, and the thresholds are lower.

Examples:

| Language | Results | Sum of penalties | Overall score | Traffic light |
|---|---|---|---|---|
| English (fully supported) | 1 red, 1 orange, all others green | 3 + 2 = 5 | 60 | Orange |
| English (fully supported) | 2 red, 1 orange, all others green | 3 + 3 + 2 = 8 | 30 | Red |
| English (fully supported) | 1 red, all others green | 3 | 90 | Green |
| Swedish (not fully supported) | 1 red, all others green | 4 | 60 | Orange |

## SEO assessments

### Keyphrase-based assessments
* [Keyphrase in introduction](seo/keyphrase-in-introduction.md)
* [Keyphrase length](seo/keyphrase-length.md)
* [Keyphrase density](seo/keyphrase-density.md)
* [Keyphrase in meta description](seo/keyphrase-in-meta-description.md)
* [Keyphrase in subheadings](seo/keyphrase-in-subheadings.md)
* [Competing links](seo/competing-links.md)
* [Keyphrase in SEO title](seo/keyphrase-in-seo-title.md)
* [Keyphrase in slug](seo/keyphrase-in-slug.md)
* [Previously used keyphrase](seo/previously-used-keyphrase.md)
* [Keyphrase distribution](seo/keyphrase-distribution.md) (Premium)

### Other SEO assessments
* [Text length](seo/text-length.md)
* [Outbound links](seo/outbound-links.md)
* [Internal links](seo/internal-links.md)
* [SEO title width](seo/seo-title-width.md)
* [Meta description length](seo/meta-description-length.md)
* [Single title](seo/single-title.md)
* [Function words in keyphrase](seo/function-words-in-keyphrase.md)
* [Images](seo/images.md)
* [Title](seo/title.md) (Premium)

### Alt text assessments
* [Image alt attributes](seo/image-alt-attributes.md)
* [Keyphrase stuffing in alt text](seo/keyphrase-stuffing-in-alt-text.md)
* [Alt text length](seo/alt-text-length.md)
* [Duplicate alt text](seo/duplicate-alt-text.md)
* [Redundant phrase in alt text](seo/redundant-phrase-in-alt-text.md)
* [Non-descriptive alt text](seo/non-descriptive-alt-text.md)

### Product page assessments (Yoast WooCommerce SEO and Yoast SEO for Shopify)
* [Product identifier](seo/product-identifier.md)
* [SKU](seo/sku.md)

## Readability assessments
* [Subheading distribution](readability/subheading-distribution.md)
* [Paragraph length](readability/paragraph-length.md)
* [Sentence length](readability/sentence-length.md)
* [Consecutive sentences](readability/consecutive-sentences.md)
* [Passive voice](readability/passive-voice.md)
* [Transition words](readability/transition-words.md)
* [Text presence](readability/text-presence.md)
* [Word complexity](readability/word-complexity.md) (Premium, Shopify)
* [Text alignment](readability/text-alignment.md) (Premium, block editor only)
* [Lists](readability/lists.md) (product pages)

## Add-on assessments

### Yoast Local SEO
* [Local schema](local-seo/local-schema.md)
* [Local title](local-seo/local-title.md)
* [Local slug](local-seo/local-slug.md)

### Yoast Video SEO
* [Video body](video-seo/video-body.md)
* [Video title](video-seo/video-title.md)

### Yoast WooCommerce SEO
* [Product description](woocommerce-seo/product-description.md)

## Assessments per content type
Different content types use a different set of assessments. Select your platform to see which assessments run on each content type. Some assessments use different boundaries on some content types. The assessment pages describe these differences.

Related keyphrases use a smaller set of assessments. See the **Related keyphrases** row on each assessment page.

### SEO

<Tabs groupId="platform">
<TabItem value="wordpress" label="WordPress">

| Assessment | Posts and pages | Taxonomies | Products (WooCommerce SEO) |
|---|---|---|---|
| [Keyphrase in introduction](seo/keyphrase-in-introduction.md) | ✅ | ✅ | ✅ |
| [Keyphrase length](seo/keyphrase-length.md) | ✅ | ✅ | ✅ |
| [Keyphrase density](seo/keyphrase-density.md) | ✅ | ✅ | ✅ |
| [Keyphrase in meta description](seo/keyphrase-in-meta-description.md) | ✅ | ✅ | ✅ |
| [Keyphrase in subheadings](seo/keyphrase-in-subheadings.md) | ✅ | ❌ | ✅ |
| [Competing links](seo/competing-links.md) | ✅ | ❌ | ✅ |
| [Keyphrase in SEO title](seo/keyphrase-in-seo-title.md) | ✅ | ✅ | ✅ |
| [Keyphrase in slug](seo/keyphrase-in-slug.md) | ✅ | ✅ | ✅ |
| [Previously used keyphrase](seo/previously-used-keyphrase.md) | ✅ | ✅ | ✅ |
| [Keyphrase stuffing in alt text](seo/keyphrase-stuffing-in-alt-text.md) | ✅ | ❌ | ✅ |
| [Text length](seo/text-length.md) | ✅ | ✅ | ✅ |
| [Outbound links](seo/outbound-links.md) | ✅ | ❌ | ❌ |
| [Internal links](seo/internal-links.md) | ✅ | ❌ | ❌ |
| [SEO title width](seo/seo-title-width.md) | ✅ | ✅ | ✅ |
| [Meta description length](seo/meta-description-length.md) | ✅ | ✅ | ✅ |
| [Single title](seo/single-title.md) | ✅ | ✅ | ✅ |
| [Function words in keyphrase](seo/function-words-in-keyphrase.md) | ✅ | ✅ | ✅ |
| [Images](seo/images.md) | ✅ | ❌ | ✅ |
| [Image alt attributes](seo/image-alt-attributes.md) | ✅ | ❌ | ✅ |
| [Alt text length](seo/alt-text-length.md) | ✅ | ❌ | ✅ |
| [Duplicate alt text](seo/duplicate-alt-text.md) | ✅ | ❌ | ✅ |
| [Redundant phrase in alt text](seo/redundant-phrase-in-alt-text.md) | ✅ | ❌ | ✅ |
| [Non-descriptive alt text](seo/non-descriptive-alt-text.md) | ✅ | ❌ | ✅ |
| [Product identifier](seo/product-identifier.md) | ❌ | ❌ | ✅ |
| [SKU](seo/sku.md) | ❌ | ❌ | ✅ |
| [Keyphrase distribution](seo/keyphrase-distribution.md) (Premium) | ✅ | ✅ | ✅ |
| [Title](seo/title.md) (Premium) | ✅ | ❌ | ✅ |

Taxonomies are category, tag and custom taxonomy pages.

</TabItem>
<TabItem value="shopify" label="Shopify">

| Assessment | Products | Collections | Blog posts and pages | Blogs |
|---|---|---|---|---|
| [Keyphrase in introduction](seo/keyphrase-in-introduction.md) | ✅ | ✅ | ✅ | ❌ |
| [Keyphrase length](seo/keyphrase-length.md) | ✅ | ✅ | ✅ | ✅ |
| [Keyphrase density](seo/keyphrase-density.md) | ✅ | ✅ | ✅ | ❌ |
| [Keyphrase in meta description](seo/keyphrase-in-meta-description.md) | ✅ | ✅ | ✅ | ✅ |
| [Keyphrase in subheadings](seo/keyphrase-in-subheadings.md) | ✅ | ❌ | ✅ | ❌ |
| [Competing links](seo/competing-links.md) | ✅ | ❌ | ✅ | ❌ |
| [Keyphrase in SEO title](seo/keyphrase-in-seo-title.md) | ✅ | ✅ | ✅ | ✅ |
| [Keyphrase in slug](seo/keyphrase-in-slug.md) | ✅ | ✅ | ✅ | ✅ |
| [Keyphrase stuffing in alt text](seo/keyphrase-stuffing-in-alt-text.md) | ✅ | ❌ | ✅ | ❌ |
| [Text length](seo/text-length.md) | ✅ | ✅ | ✅ | ❌ |
| [Outbound links](seo/outbound-links.md) | ❌ | ❌ | ✅ | ❌ |
| [Internal links](seo/internal-links.md) | ❌ | ❌ | ✅ | ❌ |
| [SEO title width](seo/seo-title-width.md) | ✅ | ✅ | ✅ | ✅ |
| [Meta description length](seo/meta-description-length.md) | ✅ | ✅ | ✅ | ✅ |
| [Single title](seo/single-title.md) | ✅ | ✅ | ✅ | ❌ |
| [Function words in keyphrase](seo/function-words-in-keyphrase.md) | ✅ | ✅ | ✅ | ✅ |
| [Images](seo/images.md) | ✅ | ❌ | ✅ | ❌ |
| [Image alt attributes](seo/image-alt-attributes.md) | ✅ | ❌ | ✅ | ❌ |
| [Alt text length](seo/alt-text-length.md) | ✅ | ❌ | ✅ | ❌ |
| [Duplicate alt text](seo/duplicate-alt-text.md) | ✅ | ❌ | ✅ | ❌ |
| [Redundant phrase in alt text](seo/redundant-phrase-in-alt-text.md) | ✅ | ❌ | ✅ | ❌ |
| [Non-descriptive alt text](seo/non-descriptive-alt-text.md) | ✅ | ❌ | ✅ | ❌ |
| [Product identifier](seo/product-identifier.md) | ✅ | ❌ | ❌ | ❌ |
| [SKU](seo/sku.md) | ✅ | ❌ | ❌ | ❌ |
| [Keyphrase distribution](seo/keyphrase-distribution.md) | ✅ | ✅ | ✅ | ❌ |

**Blogs** is the overview page of a blog.

</TabItem>
<TabItem value="google-docs" label="Google Docs">

| Assessment | Documents |
|---|---|
| [Keyphrase in introduction](seo/keyphrase-in-introduction.md) | ✅ |
| [Keyphrase length](seo/keyphrase-length.md) | ✅ |
| [Keyphrase density](seo/keyphrase-density.md) | ✅ |
| [Keyphrase in subheadings](seo/keyphrase-in-subheadings.md) | ✅ |
| [Competing links](seo/competing-links.md) | ✅ |
| [Keyphrase stuffing in alt text](seo/keyphrase-stuffing-in-alt-text.md) | ✅ |
| [Text length](seo/text-length.md) | ✅ |
| [Single title](seo/single-title.md) | ✅ |
| [Function words in keyphrase](seo/function-words-in-keyphrase.md) | ✅ |
| [Images](seo/images.md) | ✅ |
| [Image alt attributes](seo/image-alt-attributes.md) | ✅ |
| [Alt text length](seo/alt-text-length.md) | ✅ |
| [Duplicate alt text](seo/duplicate-alt-text.md) | ✅ |
| [Redundant phrase in alt text](seo/redundant-phrase-in-alt-text.md) | ✅ |
| [Non-descriptive alt text](seo/non-descriptive-alt-text.md) | ✅ |
| [Keyphrase distribution](seo/keyphrase-distribution.md) | ✅ |
| [Title](seo/title.md) | ✅ |

Yoast SEO for Google Docs always includes [Keyphrase distribution](seo/keyphrase-distribution.md) and [Title](seo/title.md), without Yoast SEO Premium. The assessments about the SEO title, meta description, slug, internal links and outbound links are not available in Google Docs.

</TabItem>
</Tabs>

### Readability

<Tabs groupId="platform">
<TabItem value="wordpress" label="WordPress">

| Assessment | Posts and pages | Taxonomies | Products (WooCommerce SEO) |
|---|---|---|---|
| [Subheading distribution](readability/subheading-distribution.md) | ✅ | ✅ | ✅ |
| [Paragraph length](readability/paragraph-length.md) | ✅ | ✅ | ✅ |
| [Sentence length](readability/sentence-length.md) | ✅ | ✅ | ✅ |
| [Consecutive sentences](readability/consecutive-sentences.md) | ✅ | ✅ | ❌ |
| [Passive voice](readability/passive-voice.md) | ✅ | ✅ | ✅ |
| [Transition words](readability/transition-words.md) | ✅ | ✅ | ✅ |
| [Text presence](readability/text-presence.md) | ✅ | ✅ | ✅ |
| [Lists](readability/lists.md) | ❌ | ❌ | ✅ |
| [Word complexity](readability/word-complexity.md) (Premium) | ✅ | ✅ | ✅ |
| [Text alignment](readability/text-alignment.md) (Premium) | ✅ (block editor only) | ❌ | ❌ |

Text alignment is only available in the block editor, not in the classic editor or Elementor. Taxonomies and WooCommerce products don't use the block editor.

</TabItem>
<TabItem value="shopify" label="Shopify">

| Assessment | Products | Collections | Blog posts and pages |
|---|---|---|---|
| [Subheading distribution](readability/subheading-distribution.md) | ✅ | ✅ | ✅ |
| [Paragraph length](readability/paragraph-length.md) | ✅ | ✅ | ✅ |
| [Sentence length](readability/sentence-length.md) | ✅ | ✅ | ✅ |
| [Consecutive sentences](readability/consecutive-sentences.md) | ❌ | ✅ | ✅ |
| [Passive voice](readability/passive-voice.md) | ✅ | ✅ | ✅ |
| [Transition words](readability/transition-words.md) | ✅ | ✅ | ✅ |
| [Text presence](readability/text-presence.md) | ✅ | ✅ | ✅ |
| [Lists](readability/lists.md) | ✅ | ❌ | ❌ |
| [Word complexity](readability/word-complexity.md) | ✅ | ✅ | ✅ |

Blogs (the overview page of a blog) don't have a readability analysis.

</TabItem>
<TabItem value="google-docs" label="Google Docs">

| Assessment | Documents |
|---|---|
| [Subheading distribution](readability/subheading-distribution.md) | ✅ |
| [Paragraph length](readability/paragraph-length.md) | ✅ |
| [Sentence length](readability/sentence-length.md) | ✅ |
| [Consecutive sentences](readability/consecutive-sentences.md) | ✅ |
| [Passive voice](readability/passive-voice.md) | ✅ |
| [Transition words](readability/transition-words.md) | ✅ |
| [Text presence](readability/text-presence.md) | ✅ |
| [Word complexity](readability/word-complexity.md) | ✅ |
| [Text alignment](readability/text-alignment.md) | ✅ |

</TabItem>
</Tabs>

### Add-ons
The [Yoast Local SEO](#yoast-local-seo), [Yoast Video SEO](#yoast-video-seo) and [Yoast WooCommerce SEO](#yoast-woocommerce-seo) assessments are only available in WordPress. See their pages for the content types.

The assessor configuration for each content type can be found in the [`assessors` folder](https://github.com/Yoast/wordpress-seo/tree/trunk/packages/yoastseo/src/scoring/assessors) of the `yoastseo` package.
