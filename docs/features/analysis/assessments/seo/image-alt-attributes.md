---
id: image-alt-attributes
title: "Assessments: Image alt attributes"
sidebar_label: Image alt attributes
description: How the Image alt attributes assessment of the Yoast SEO analysis works and how it is scored.
---
The **Image alt attributes** assessment checks whether all assessed images have alt attributes.

By default, it assesses the images in the text. A platform can limit all image assessments to the item's own images by providing the `providedImages` attribute of the `Paper`. An empty array counts as an item without images.

An empty alt attribute (`alt=""`) or an alt text of only whitespace counts as missing. An empty alt attribute is correct for decorative images, but the assessment can't yet tell decorative images from meaningful ones.

| **Image alt attributes** | |
|---|---|
| **Name in code** | [`ImageAltTagsAssessment`](https://github.com/Yoast/wordpress-seo/blob/trunk/packages/yoastseo/src/scoring/assessments/seo/ImageAltTagsAssessment.js) |
| **Title URL** | [https://yoa.st/33c](https://yoa.st/33c) |
| **Call to action URL** | [https://yoa.st/33d](https://yoa.st/33d) |
| **When it applies** | Always. With no images, it shows a red result next to the one from [Images](images.md). |
| **Product** | Yoast SEO (Free) |
| **Content types** | **WordPress**: posts and pages, products (WooCommerce SEO)<br/>**Shopify**: products, blog posts and pages<br/>**Google Docs**: documents |
| **Related keyphrases** | ❌ |
| **Uses synonyms** | ❌ |
| **Languages** | All languages |
| **Cornerstone** | ❌ Same scoring |
| **Uses highlighting** | ❌ |
| **Uses morphology (Premium)** | ❌ |

In Shopify, blog posts and pages link to [https://yoa.st/shopify40](https://yoa.st/shopify40) and [https://yoa.st/shopify41](https://yoa.st/shopify41) instead. Yoast SEO for Google Docs adds `-gdocs` to both links.

## Scoring

| Traffic light | Score | Criterion | Feedback |
|---|---|---|---|
| Red | 3 | No images | **Image alt attributes**: This page does not have images with alt attributes. **Add some**! |
| Red | 3 | None of the images have alt attributes (also when there is only one image) | **Image alt attributes**: None of the images have alt attributes. **Add alt attributes to your images**! |
| Red | 3 | Not all images have alt attributes | **Image alt attributes**: X image(s) out of Y don't have alt attributes. **Add alt attributes to your images**! |
| Green | 9 | All images have alt attributes | **Image alt attributes**: All images have alt attributes. Good job! |

X is the number of images without alt attributes. Y is the total number of images.

## Flagged items
The result names the images without alt text in `flaggedItems`, each once, by their `id`, or else by their `src`. An image with neither is counted, but not named.

## Product pages
On product pages, the criteria and the score are the same. WooCommerce SEO and Shopify both supply their own feedback strings and links, so a user sees the platform's strings, not the defaults. WooCommerce SEO registers its own version of the assessment with the same identifier (`imageAltTags`), which replaces the built-in one on products.

## Custom feedback strings
A platform can supply its own feedback strings through `callbacks.getResultTexts`. This callback receives `urlTitleAnchorOpeningTag`, `urlActionAnchorOpeningTag`, `numberOfImagesWithoutAlt`, `totalNumberOfImages` and `isVariableProduct`, and must return all four of `good`, `noImagesBad`, `noneHasAltBad` and `someHaveAltBad`. The returned object is used as is, so an omitted key renders as an empty result text. It does not fall back to the default.

Unlike most other assessments, `urlTitle` and `urlCallToAction` take plain URLs: the assessment builds the anchor tags itself.
