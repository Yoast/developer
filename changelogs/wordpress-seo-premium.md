## 29.1

Release date: 2026-12-14

Yoast SEO 29.1 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where users able to create redirects could make the server send requests to internal addresses when the redirect target was validated.

#### Other

* Bumps the minimum required version of Yoast SEO to 29.1.

## 29.0

Release date: 2026-12-02

Yoast SEO 29.0 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Makes related keyphrases, synonyms, and internal linking suggestions work in sidebar-only mode. Learn more [in our developer portal](https://developer.yoast.com/customization/yoast-seo/filters/disable-metabox-in-block-editor-filter/).
* Introduces a Yoast ability that lets agents retrieve information about existing Yoast SEO redirections.
* Makes related keyphrases, synonyms, and words-for-linking fields compatible with the `wpseo_disable_metabox_in_block_editor` filter by persisting them via the REST API instead of metabox hidden fields when the filter is active.

#### Bugfixes

* Fixes a bug where AI Optimize would not work in the Classic Editor when the WordPress heartbeat was disabled.

#### Other

* Bumps the minimum required version of Yoast SEO to 29.0.
* Sets the _WordPress tested up to_ version to 7.2.

## 28.9

Release date: 2026-11-18

Yoast SEO Premium 28.9 brings five new image alt text assessments, with synonyms, word forms and related keyphrases included in the keyphrase stuffing assessment. [Read the release post here](https://yoa.st/58a).

#### Enhancements

* Enhances the Yoast abilities about archives, special pages and non-static homepages with social settings.
* Enhances the Yoast ability that updates author Schema with Premium fields.
* Introduces a new Yoast Ability to allow agents to block unwanted bots via dynamic robots.txt rules.

#### Bugfixes

* Fixes a bug where AI Optimize would show an error when the post contained headings without content.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.9.

## 28.8

Release date: 2026-10-27

Released alongside Yoast SEO 28.8 and Yoast WooCommerce SEO 17.0, which introduces Yoast AI Generate for image alt text. [Read the release post here](https://yoa.st/57w).

#### Enhancements

* Enhances the Yoast ability that updates Site representation settings with Premium fields, like additional organization info and organization identifiers.

#### Other

* Improves the *SEO analysis required* error notice in the bulk editor, to include how to turn the SEO analysis on when it is disabled in the user profile.
* Bumps the minimum required version of Yoast SEO to 28.8.
* Sets the minimum supported WordPress version to 7.0.

## 28.7

Release date: 2026-10-13

Yoast SEO 28.7 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where a PHP warning was triggered when editing a post with some page builders, like Flatsome's UX Builder.
* Fixes a bug where a user was able to add arbitrary internal redirects regardless of their role.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.7.

## 28.6

Release date: 2026-09-29

#### Bugfixes

* Fixes a bug where the bulk editor still started an AI generation request when the SEO analysis was disabled.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.6.

## 28.5

Release date: 2026-09-15

Yoast SEO 28.5 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where the editor was unresponsive when WooCommerce's experimental block-based email editor was enabled.
* Fixes a bug where the SEO data optimization looped endlessly when the prominent words indexation script failed to initialize.
* Fixes a bug where all prominent words were saved instead of the configured per-indexable limit.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.5.

## 28.4

Release date: 2026-09-01

Yoast SEO 28.4 makes the Bulk editor easier to access by adding a Bulk edit option to the Posts and Pages sections of the WordPress dashboard. This allows you to quickly access the Bulk editor after selecting the posts or pages you want to optimize. [Read the full release post here](https://yoa.st/57o).

#### Enhancements

* Improves the copy and the actions of the notification that is shown when a redirect is automatically created after a slug change.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.4.

## 28.3

Release date: 2026-08-18

Yoast SEO 28.3 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Improves the performance of the SEO optimization, by warming post and term cache when building data for the prominent words of the website.

#### Bugfixes

* Fixes a bug where the editor would not scroll to the changes proposed by Yoast AI Optimize in WordPress 6.9 and higher.
* Fixes a bug where users without permission to manage redirects could delete existing redirects.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.3.
* Sets the minimum supported WordPress version to 6.9.
* Sets the _WordPress tested up to_ version to 7.1.

## 28.2

Release date: 2026-08-04

Yoast SEO 28.2 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where editing a redirect or saving the redirect settings would fail when the site was behind a proxy that strips the X-HTTP-Method-Override header.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.2.

## 28.1

Release date: 2026-07-21

Yoast SEO Premium 28.1 brings AI to the redesigned Bulk editor: draft SEO titles, meta descriptions, and social sharing titles and descriptions in bulk, and review every suggestion before it's saved. [Read the full release post here](https://yoa.st/57d).

#### Enhancements

* Adds the bulk generation feature, which allows users to get AI-powered Metadata suggestions for multiple posts directly from the bulk editor page.

#### Bugfixes

* Fixes a bug where Yoast SEO Premium could delete a version-controlled copy of Yoast SEO (for example a local Git checkout) when it automatically updated an outdated Yoast SEO installation in the background.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.1.

## 28.0

Release date: 2026-07-07

Yoast SEO now works smoothly with Elementor's version 4 release. [Read the full release post here](https://yoa.st/579).

#### Bugfixes

* Fixes a bug where keyphrase highlights were not applied when using the Elementor V4 atomic editor.

#### Other

* Bumps the minimum required version of Yoast SEO to 28.0.

## 27.9

Release date: 2026-06-23

#### Bugfixes

* Fixes the _Old URL_ field not being auto-populated when clicking _Create Redirect_ from the admin bar on a 404 page.

#### Other

* Adds the redirect-mode options to the tracked settings.
* Bumps the minimum required version of Yoast SEO to 27.9.

## 27.8

Release date: 2026-06-09

Yoast SEO 27.8 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Improves post editor rendering performance by stabilising the `getKeywords` Redux selector reference to prevent unnecessary re-renders.

#### Bugfixes

* Fixes a bug where the addon installer repeatedly downloaded Yoast SEO on every request when the installation failed or was outdated.
* Fixes a bug where the XML sitemap could fail to generate when redirects were combined with another plugin or theme that also filtered sitemap entries.

#### Other

* Bumps the minimum required version of Yoast SEO to 27.8.
* Improves cross-version PHP compatibility.

## 27.7

Release date: 2026-05-27

Yoast SEO 27.7 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Other

* Bumps the minimum required version of Yoast SEO to 27.7.

## 27.6.1

Release date: 2026-05-26

#### Bugfixes

* Fixes a bug where an authenticated user with the `edit_posts` capability could inject arbitrary Apache directives into the site-root `.htaccess` via a redirect AJAX endpoint when file-based redirects were enabled.

## 27.6

Release date: 2026-05-12

Introduces Yoast AI Content Planner, giving you five site-specific post ideas and a structured starter draft the moment you open a new post. [Read the full release post here](https://yoa.st/56o).

#### Enhancements
* Adds the Content Planner feature, which allows users to get AI-powered content suggestions and structured outlines for new posts directly from the block editor.

#### Bugfixes

* Fixes a bug where an empty Yoast Related Links block could not be selected or removed from the editor.

#### Other

* Bumps the minimum required version of Yoast SEO to 27.6.

## 27.5

Release date: 2026-04-28

Introduces Yoast SEO Abilities API, allowing AI tools, dashboards, and automated workflows to automatically read SEO, readability, and inclusive language scores from your most recent posts. Read more in the [release post](https://yoa.st/56j). 

#### Other

* Bumps the minimum required version of Yoast SEO to 27.5.

## 27.4

Release date: 2026-04-14

Yoast SEO 27.4 adds new tasks to the Task List, improves navigation within the editor, and fixes a bug where tasks were displaying in the wrong language. [Read the full release post here.](https://yoa.st/task-list)  

#### Enhancements

* Enhances the task list with a task about adding Open Graph images to recent content.

#### Other

* Bumps the minimum required version of Yoast SEO to 27.4.
* Informs users about the availability of a free trial for Yoast AI Brand Insights.

## 27.3

Release date: 2026-03-31

Yoast SEO 27.3 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Improves focus management restauration when the AI Optimize dialog is dissmissed.

#### Bugfixes

* Fixes a bug where the AI Optimize dialog did not have focus when visible.
* Fixes a console error in the editor related to AI Optimize feature that occurred when the “Enable SEO controls and assessments” option was disabled for a content type.

#### Other

* Sets the _WordPress tested up to_ version to 7.0.
* Bumps the minimum required version of Yoast SEO to 27.3

## 27.2

Release date: 2026-03-17

Yoast SEO 27.2 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Other

* Bumps the minimum required version of Yoast SEO to 27.2.

## 27.1

Release date: 2026-03-03

New: Introducing the Schema Aggregation feature, including additional Premium schema for organization identity, authors, and trust related coverage. Futureproof your website for an agentic future. [Read the full release post here.](https://yoa.st/55h)

#### Other

* Bumps the minimum required version of Yoast SEO to 27.1

## 27.0

Release date: 2026-02-17

Yoast SEO 27.0 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Other

* Bumps the minimum required version of Yoast SEO to 27.0
* Improves permission checks in REST API routes.
* Modernizes how translations of the plugin work by removing the unneeded `load_plugin_textdomain()` calls.

## 26.9

Release date: 2026-02-03

Yoast SEO 26.9 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where the Table of Contents block failed to register in the Widgets area when the Twenty Twenty-One theme was active.
* Fixes a bug where the EDD schema structure pointed to non-existent nodes when the website was configured to represent a person.
* Fixes a bug where the Yoast AI Optimize feature failed to function when content was edited in template-locked mode within the Block Editor.

#### Other

* Bumps the minimum required version of Yoast SEO to 26.9.
* Ensures no deprecated props are used for WordPress components `ToggleControl`, `TextControl`, and `SelectControl` for Estimated reading time and Table of Contents blocks.
* Makes AI Summarize block not available inside Widgets when Twenty Twenty-One theme is used.
* Only loads AI Summarize assets on Posts, Pages, and CPTs.
* Sets the minimum supported WordPress version to 6.8.

## 26.8

Release date: 2026-01-20

Yoast SEO 26.8 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Updates the design of the emoji picker button.

#### Bugfixes

* Fixes a bug where AI Summarize block's "Generate summary" button would be disabled when it's added in `template-locked` mode in Block editor regardless of content presence.
* Fixes a bug where Table of Contents block would not be not generated correctly when it's added in `template-locked` mode in Block editor.

#### Other

* Bumps the minimum required version of Yoast SEO to 26.8.
* Improves the translatability of some tasks' title and content in the task list.

## 26.7

Release date: 2026-01-07

Yoast SEO Premium 26.7 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where the thank you page redirect would interrupt Bluehost authentication flows when the first wp-admin visit was an AJAX request.
* Fixes a bug that caused workouts to be disabled when internal linking suggestions were turned off.

#### Other

* Bumps the minimum required version of Yoast SEO to 26.7.
* Improves redirect security by restricting non-privileged users to only create 301 and 410 redirects with relative URLs.

## 26.6

Release date: 2025-12-15

Yoast SEO Premium now includes an expanded SEO task list. [Read the full release post here](https://yoa.st/release-15-12-25).

#### Enhancements

* Adds Premium tasks to the newly-released task list.

#### Bugfixes

* Fixes a bug where empty AI Summarize block markers would remain in the content when users delete the summary in Classic Editor's visual mode.

#### Other

* Bumps the minimum required version of Yoast SEO to 26.6.

## 26.5

Release date: 2025-12-02

**New:** Yoast SEO Premium now includes full access to the Site Kit by Google integration in your Dashboard. [Read the full release post here](https://yoa.st/54t). 

#### Enhancements:

* Enables the Yoast Dashboard integration with Site Kit by Google for all Yoast SEO Premium users.
* Removes H1 from the AI Summarize block heading options.
* Makes the _keyphrase distribution_ assessment available when no content or keyphrase has been added.

#### Bugfixes:

* Fixes a bug where the location shortcodes blocks would not be excluded from the AI Optimize analyses assessments.

#### Other:

* Bumps the minimum required version of Yoast SEO to 26.5.

## 26.4

Release date: 2025-11-18

#### Enhancements

* Adds a warning when a user redirects a URL that includes `wp-json/`.

#### Other

* Bumps the minimum required version of Yoast SEO to 26.4.

## 26.3

Release date: 2025-11-04

Yoast SEO 26.3 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where users could activate the web server redirection method in multisite installations.

#### Other

* Bumps the minimum required version of Yoast SEO to 26.3.

## 26.2

Release date: 2025-10-21

#### Enhancements

* Makes the HelpScout Beacon in the `Support` page accessible to all users with any valid plan regardless of the add-ons they have installed/activated.

#### Other

* Bumps the minimum required version of Yoast SEO to 26.2.

## 26.1

Release date: 2025-10-07

Yoast SEO 26.1 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Adds tooltips to the AI Summarize `Generate summary` and `Regenerate summary` buttons when they are disabled.
* Excludes the content of the AI Summarize block from the content that should be summarized when re-generating a summary.
* Prevents AI Optimize from suggesting improvements to the content of the AI Summarize block.

#### Bugfixes

* Fixes a bug where the modals would be rendered every time on hovering over the transform options in the AI Summarize menu.

#### Other

* Adds the `wpseo_premium_orphaned_count_cache` filter to allow the ability to completely disable the `orphaned_count` object cache.
* Adds the `wpseo_premium_orphaned_count_cache_invalidation_method` filter as one more way to invalidate the `orphaned_count` object cache, apart from the `wpseo_premium_orphaned_count_cache` filter.
* Bumps the minimum required version of Yoast SEO to 26.1.

## 26.0

Release date: 2025-09-23

Yoast SEO 26.0 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where a redirect could not be removed if it included our own redirect routes.
* Fixes a bug where a string from the usage counter tooltip for AI features was missing in RTL languages.
* Fixes a bug where the filter and search values would be persistent when switching tabs in the redirects page.

#### Other

* Bumps the minimum required version of Yoast SEO to 26.0.
* Fixes a security defect where users with `edit_posts` capabilities (Contributor+) could execute stored cross-site scripting if the plugin's AI feature was enabled. Props to [stealthcopter](https://github.com/stealthcopter).

## 25.9

Release date: 2025-09-09

New: introduces Yoast AI Summarize, instantly condense long-form content into clear key takeaways, in seconds. [Read the release post here](https://yoa.st/release-9-9-2025).

#### Enhancements

* Introduces AI Summarize, the new Yoast custom block which generates a summary of the content using AI.

#### Other

* Bumps the minimum required version of Yoast SEO to 25.9.

## 25.8

Release date: 2025-08-26

Yoast SEO 25.8 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where redirect notification would be created when changing the slug on a non public term.
* Fixes a bug where redirect notification would not be created when changing the slug on a public term with url arguments in the permalink.

#### Other

* Bumps the minimum required version of Yoast SEO to 25.8.

## 25.7.1

Release date: 2025-08-13

#### Bugfixes

* Fixes a bug where a deprecation warning would be thrown when `WP_DEBUG` is enabled and a site is on PHP 8.1 or newer.

## 25.7

Release date: 2025-08-12

Yoast SEO 25.7 introduces an updated interface for Yoast SEO Redirect Manager and extends Yoast AI Optimize to the Classic Editor. [Read the release post here](https://yoa.st/release-12-8-25)!

#### Enhancements

* Re-introduces the improved AI Optimize feature in Classic Editor.
* Launches a brand new redesign of the Redirects page.

#### Bugfixes

* Fixes a bug where the AI Optimize introduction component would not be shown when the AI buttons were only available inside the SEO Analysis.
* Fixes a bug where the check icon of the Apply button inside AI Optimize notification would be displayed upside down in RTL languages.
* Fixes a bug where the text in the Apply, Dismiss and Learn more buttons of the AI Optimize notification would be missing in some RTL languages, such as Arabic.
* Fixes a bug where the user would be prompted to create a redirect for private terms.
* Fixes a bug where the wrong error message would be shown for AI Optimize in the following cases: unreachable site; subscription not found.
* Fixes a bug where the active Code tab would be switched to Visual when content was saved in Classic Editor.

#### Other

* Bumps the minimum required version of Yoast SEO to 25.7.
* Sets the minimum supported WordPress version to 6.7.

## 25.6

Release date: 2025-07-29

Yoast SEO Premium 25.6 brings support for Yoast SEO 25.6 and enhances the llms.txt feature with manual personalization.  [Read the release post here](https://yoa.st/release-29-7-25)!

#### Other

* Bumps the minimum required version of Yoast SEO to 25.6.

## 25.5

Release date: 2025-07-15

Yoast SEO 25.5 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Other

* Adds an announcement for the Google Docs add-on.
* Bumps the minimum required version of Yoast SEO to 25.5.

## 25.4

Release date: 2025-07-01

Yoast SEO 25.4 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where the AI Optimize Introduction notification would display behind the WordPress admin menu in some screen resolutions.

#### Other

* Bumps the minimum required version of Yoast SEO to 25.4.

## 25.3.1

Release date: 2025-06-18

Updates Yoast AI Optimize for the Classic Editor as part of ongoing improvements. [Learn more in the release post here](https://yoa.st/release-18-6-25).

#### Bugfixes

* Automatically cleans up the unexpected classes added by AI Optimize for the Classic editor.
* Fixes a bug where a console error would appear when Yoast AI was enabled and a post was opened, saved, or published when inside the Classic code editor.
* Fixes a bug where the class names used for AI Optimize feature in Classic editor were not cleaned up when a post is saved or published.

#### Other

* Bumps the minimum required version of Yoast SEO to 25.3.1.
* Temporarily disables the AI Optimize feature in the Classic editor.

## 25.3

Release date: 2025-06-10

*New:* Yoast SEO 25.3 introduces llms.txt support to help AI tools understand your site better. [Read the full release post here!](https://yoa.st/release-10-6-25)

#### Enhancements

* Improves the placement of the AI Optimize introduction popover in the Classic editor.

#### Other

* Bumps the minimum required version of Yoast SEO to 25.3.
* Disables the code editor switch button in Classic editor when the Yoast AI Optimize notification is visible.

## 25.2

Release date: 2025-05-27

Yoast SEO 25.2 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Adds support for Yoast AI Optimize in the Classic editor.

#### Bugfixes

* Fixes a bug where the AI grant/revoke consent on the profile page was not translated.

#### Other

* Bumps the minimum required version of Yoast SEO to 25.2.

## 25.1

Release date: 2025-05-13

Yoast SEO 25.1 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Other

* Bumps the minimum required version of Yoast SEO to 25.1.

## 25.0

Release date: 2025-04-29

Yoast SEO 25.0 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Improves the Yoast SEO Premium update process by decluttering the page from unnecessary admin notices.

#### Bugfixes

* Fixes a bug where the AI Generator usage counter would not be correctly styled when retrieving suggestions in the Classic Editor and Elementor.

#### Other

* Bumps the minimum required version of Yoast SEO to 25.0.
* Drops compatibility with PHP 7.2 and 7.3.

## 24.9

Release date: 2025-04-15

Yoast SEO 24.9 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where the AI generator modal would not be visible when using Astra plugins.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.9.

## 24.8

Release date: 2025-04-01

Yoast SEO 24.8 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Improves error messages related to AI features by updating the link directing to Yoast Support.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.8.
* Removes the beta label from the front-end SEO inspector.

## 24.7

Release date: 2025-03-18

Yoast SEO 24.7 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Improves keyphrase recognition for keyphrases that contain verbs in Spanish.

#### Bugfixes

* Fixes a bug where the help beacon would be displayed over table pagination the redirect page.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.7.

## 24.6

Release date: 2025-03-04

Yoast SEO 24.6 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Provides support for the Optimized Markup feature in Elementor.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.6.
* Sets the minimum supported WordPress version to 6.6.
* Uses approximation when counting tokens to be sent as Yoast AI Optimize prompt.

## 24.5

Release date: 2025-02-18

Yoast SEO 24.5 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Bugfixes

* Fixes a bug where the overall score for the Related keyphrase analysis would still be orange when all the individual assessment results were green.
* Fixes a bug where tooltips would exceed the width of the sidebar.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.5.

## 24.4

Release date: 2025-02-04

Yoast SEO 24.4 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Improves keyphrase recognition for German plural noun forms with an umlaut.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.4.

## 24.3

Release date: 2025-01-21

Yoast SEO 24.3 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/releases).

#### Enhancements

* Adds the Yoast AI Optimize feature to _sentence length_ and _paragraph length_ assessments.

#### Bugfixes

* Fixes a bug where interacting with the SEO/Readability/Inclusive language analysis tab/collapsible would disable the highlighting buttons when an AI Optimize button was present in the analysis results.
* Fixes a bug where modifying content in the editor that could lead to a different analysis score would disable the highlighting buttons when an AI Optimize button was present in the analysis results.
* Fixes a bug where switching between "visual" and "code" editors inside the Block editor would not disable the highlighting buttons when there was no AI Optimize button in the analysis results.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.3.

## 24.2

Release date: 2025-01-07

Yoast SEO 24.2 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-7-1-25).

#### Bugfixes

* Fixes a bug where an error modal requesting a Yoast WooCommerce SEO subscription was shown when clicking the 'Use AI' button for Custom Post Type (CPT) products and taxonomies.
* Fixes a bug where translations would break for the internal linking unindexed notice when in other languages.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.2.

## 24.1

Release date: 2024-12-18

Yoast SEO 24.1 adds the Yoast SEO Dashboard to monitor your site's SEO performance in one overview. Find more about Yoast SEO 24.1 in [our release post](https://yoa.st/release-18-12-24)!

#### Bugfixes

* Fixes a bug where the Yoast AI usage counter would only be displayed after a delay.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.1.

## 24.0

Release date: 2024-12-03

Yoast SEO 24.0 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-3-12-24).

#### Enhancements

* Improves keyphrase recognition for word forms ending in `-er` in English.

#### Bugfixes

* Fixes a bug where AI Optimize suggestions would not be styled correctly in tablet or mobile mode.
* Fixes a bug where AI Optimize suggestions would not be styled correctly in WordPress 6.7.
* Fixes a bug where the inclusive language filter would be displayed on the WooCommerce orders overview page.

#### Other

* Bumps the minimum required version of Yoast SEO to 24.0.

## 23.9

Release date: 2024-11-19

Yoast SEO 23.9 brings enhancements to the Yoast SEO Semrush integration and various bug fixes. Find more about Yoast SEO 23.9 in [our release post](https://yoa.st/release-19-11-24)!

#### Enhancements

* Implements a new design for the buttons for adding/removing related keyphrases in the Semrush integration.
* Improves the compatibility of the Yoast blocks with WordPress 6.7.

#### Bugfixes

* Fixes a bug where the highlighting marker button would be incorrectly enabled when switching the editor mode from code to visual, while the AI Optimize toast notification was still visible.

#### Other

* Bumps the minimum required version of Yoast SEO to 23.9.
* Stops PHP notices on WordPress 6.7 about `_load_textdomain_just_in_time` loading incorrectly.

## 23.8

Release date: 2024-11-05

Yoast SEO 23.8 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-5-11-24).

#### Other

* Bumps the minimum required version of Yoast SEO to 23.8.
* Sets the _WordPress tested up to_ version to 6.7.

## 23.7

Release date: 2024-10-22

Yoast SEO 23.7 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-22-10-24).

#### Enhancements

* Introducing a new feature: AI SEO title and meta description generation for WooCommerce product categories and tags! To unlock this SEO magic, make sure you have both Yoast SEO Premium and Yoast WooCommerce SEO installed.

#### Bugfixes

* Fixes a bug where the _Table of Contents_ block title would not be translated when it was added to a page.

#### Other

* Bumps the minimum required version of Yoast SEO to 23.7.

## 23.6

Release date: 2024-10-08

Yoast SEO 23.6 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-8-10-24).

#### Other

* Bumps the minimum required version of Yoast SEO to 23.6.
* Sets the minimum supported WordPress version to 6.5.

## 23.5

Release date: 2024-09-24

Yoast SEO 23.5 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-24-9-24).

#### Enhancements

* Improves the clarity of error messages that are shown when there is a problem with AI features.

#### Bugfixes

* Fixes a bug where the toast notification would appear in the wrong position when using _AI Generate_ with little or no content.
* Fixes a bug where two sentences in the internal linking suggestions would not be translated.

#### Other

* Bumps the minimum required version of Yoast SEO to 23.5.

## 23.4

Release date: 2024-09-03

Yoast SEO 23.4 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-3-9-24).

#### Enhancements

* Disables the highlighting buttons whenever _AI Optimize_ is used.
* Enables the _AI Optimize_ feature for the _keyphrase in introduction_ assessment when the introduction is part of a Classic block.
* Improves the success rate of _AI Optimize_ suggestions for a post that contains list blocks.
* Prevents showing the "not enough content" error message when _AI Generate_ is used before the content is fully loaded.

#### Bugfixes

* Fixes a bug where a full stop would be added at the end of a previous sentence instead of the newly suggested sentence when using _AI Optimize_.

#### Other

* Bumps the minimum required version of Yoast SEO to 23.4.

## 23.3

Release date: 2024-08-20

Yoast SEO 23.3 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-20-8-24).

#### Enhancements

* Adds automatic scroll in AI Optimize when the first suggestion is out of view.
* Ensures that AI suggestions don't include unnecessary quotes.

#### Other

* Bumps the minimum required version of Yoast SEO to 23.3.

## 23.2

Release date: 2024-08-06

**Introducing Yoast AI Optimize in beta for Yoast SEO 23.2!** Receive AI-powered suggestions to help your content cross the 'SEO' finish line, getting your content closer to a green traffic light at a click. Explore the details [in our latest release post](https://yoa.st/release-6-8-24)!

#### Enhancements
* Introduces the AI Optimize feature for the _keyphrase in introduction_, _keyphrase density_, and _keyphrase distribution_ assessments in the Block editor.
* Improves the user experience for Yoast AI Generate by checking if the user has an active subscription before asking for consent.
* Improves the _word complexity_ assessment by not flagging the focus keyphrase or related keyphrases as complex words.

#### Other

* Bumps the minimum required version of Yoast SEO to 23.2.
* Deprecates the `Ai_Generate_Titles_And_Descriptions_Introduction` class.

## 23.1

Release date: 2024-07-23

Yoast SEO 23.1 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-23-7-24).

#### Enhancements

* Converts the _Yoast Table of Contents_ block to use the Blocks V3 API.

#### Other

* Bumps the minimum required version of Yoast SEO to 23.1.
* Sets the _WordPress tested up to_ version to 6.6.

## 23.0

Release date: 2024-07-02

#### Enhancements

* Converts the _Yoast Estimated reading time block_ the Blocks V3 API.
* Converts the _Yoast Related links_ block to the Blocks V3 API and refactors it to an editable list of item blocks.

#### Other

* Bumps the minimum required version of Yoast SEO to 23.0.

## 22.9

Release date: 2024-06-18

Yoast SEO 22.9 brings more enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-18-6-24).

#### Enhancements

* Converts the _Siblings_ and _Subpages_ blocks to the V3 API.

#### Bugfixes

* Fixes a bug where a fatal error would occur when clicking `Click here to remove the redirect` after reverting the trashing of a post.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.9.

## 22.8

Release date: 2024-05-28

Yoast SEO 22.8 brings enhancements and bugfixes. [Find more information about our software releases and updates here](https://yoa.st/release-28-5-24).

#### Enhancements

* Enhances the UI for the AI title and meta description generator.

#### Bugfixes

* Fixes an incompatibility issue with the Genesis Blocks plugin.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.8.

## 22.7

Release date: 2024-05-14

Yoast SEO 22.7 brings multiple bugfixes and adds helpful error messages where AI title & description generator errors appear. [Find more information about our software releases and updates here](https://yoa.st/release-14-5-24).

#### Enhancements

* Adds more helpful error messages when the _AI title & description generator_ errors, for easier troubleshooting.

#### Bugfixes

* Fixes a bug where a fatal error would be thrown when using the _AI title & description generator_ but the request timed out.
* Fixes a bug where errors while saving a post would not contain the error explanation.
* Fixes a bug where existing tags would not be saved when adding them to a post.
* Fixes a bug where the _AI title & description generator_ would not work for variants of locales, like formal German.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.7.
* Sets the minimum supported WordPress version to 6.4.

## 22.6

Release date: 2024-04-30

Exciting news: Yoast SEO 22.6 is live! Explore the latest performance updates and enhancements in your favorite SEO tool. Don't forget: PHP version update required. [Learn more here](https://yoa.st/release-30-4-24)!

#### Enhancements

* Improves performance when it comes to storing user metadata for data specific to Yoast SEO Premium.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.6.

## 22.5

Yoast SEO 22.5 brings maintenance updates and bug fixes throughout the plugin, refined guidance on optimal taxonomy practices and a smoother user experience. Check out [the release post for version 22.5](https://yoa.st/release-16-4-24).

Release date: 2024-04-16

#### Enhancements
* Introduces a check for allowed MIME types when uploading images to a social appearance template.

#### Bugfixes

* Fixes a bug where some feedback strings in the content analysis would no longer be translated.
* Fixes a bug where a new field added to the `Add custom fields to page analysis` setting would sometimes be removed after being saved.
* Fixes a bug where the _Yoast Table of Contents_ block would throw a validation error when changing the heading level of the block's title.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.5.
* Renames all Twitter references to X.

## 22.4

Release date: 2024-04-03

We've been spring cleaning for Yoast SEO 22.4. Elementor users can wave goodbye to that unnecessary redirect when saving a post for the first time. Across the plugin, users can expects a smoother experience due to bug fixes and optimizations. Find more about Yoast SEO Premium 22.4 in [our latest release post](https://yoa.st/release-3-4-24)!

#### Bugfixes

* Fixes a bug where an AJAX request on the edit tags page that did not have `data` as a `string` would cause a JavaScript error on our side, stopping our redirect notification checks.

#### Other

*  Bumps the minimum required version of Yoast SEO to 22.4.

## 22.3

Release date: 2024-03-19

Yoast SEO 22.3 introduces a highly-requested AI feature exclusively for our Yoast SEO Premium customers: AI-generated titles and meta descriptions for taxonomies. You will also find additional refinements and fixes for a better user experience. Explore the details in [our latest release post](https://yoa.st/release-19-3-24)!

#### Enhancements

* Introducing the option to generate titles and meta descriptions for category and tag pages on your website (taxonomies). Optimize your site for higher click-through-rates at the touch of a button.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.3.
* Sets the WordPress tested up to version to 6.5.

## 22.2

Release date: 2024-03-05

Exciting news! Yoast SEO 22.2 is now live. We've fine-tuned translation features for Yoast News SEO. Plus, you can expect enhanced language analysis, ensuring even more accurate keyphrase recognition. Explore the details in [our latest release post](https://yoa.st/release-5-3-24)!

#### Bugfixes

* Fixes a bug where the link in the redirect overview would wrongly link to the home url + redirect url in the case of an absolute url.
* Fixes a bug where the upsell message for Yoast WooCommerce SEO would appear when using the AI feature on a non-WooCommerce product page.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.2.

## 22.1

Release date: 2024-02-20

Yoast SEO Premium 22.1 is out now. This release has an updated AI model that brings better results, especially for languages other than English. Try it!. Find out more about what's new in Yoast SEO Premium 22.1 in [our release post](https://yoa.st/release-20-2-24)!

#### Enhancements

* Improves the suggestions created by the AI title & description generator.
* Improved error handling for using the AI title & description generator for local sites and sites that don't have a publicly accessible REST API.
* Adds caching in the posts overview page for the query that counts cornerstone content.
* Adds caching in the posts overview page for the query that counts orphaned content.

#### Bugfixes

* Fixes a bug where special characters in headings such as ampersands (`&`) and non-breaking spaces (` `) would be displayed as their encoded HTML entity version inside the _Yoast Table of Contents_ block.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.1.

## 22.0

Release date: 2024-02-06

Yoast SEO Premium 22.0 is out. This release expands support for Organization schema, with numerous new details, which search engines use to fully understand your business. Find out more about what's new in Yoast SEO Premium 22.0 in [our release post](https://yoa.st/release-6-2-24)!

#### Enhancements

* Adds additional organization info fields and organization identifiers fields to the schema.

#### Other

* Bumps the minimum required version of Yoast SEO to 22.0.

## 21.9

Release date: 2024-01-23

Yoast SEO Premium 21.9 is out now. This release is mainly focused on maintenance. It comes with many behind-the-scenes improvements and general enhancements. Find out more about what's new in Yoast SEO Premium 21.9 in [our release post](https://yoa.st/release-23-1-24)!

#### Bugfixes

* Fixes a bug where Accordion and Tabs widgets in Elementor would not open a tab when clicking its header in the preview.
* Fixes a bug where calling a deprecated function would lead to a fatal error.
* Fixes a bug where the content analysis would not work properly when a _related links block_ had been added.

#### Other

* Adds a filter to suppress the notification shown in the block editor when a redirect is automatically created upon slug change.
* Bumps the minimum required version of Yoast SEO to 21.9.
* Make the required PHP extensions explicit.
* Removes Yoast SEO from the Premium zip which reduces the zip size. Also automatically installs Yoast SEO from the WordPress.org repository if it's not present.
* Sets the minimum supported WordPress version to 6.3.

## 21.8

Release date: 2024-01-09

Elementor users rejoice! Yoast SEO Premium 21.8 comes with functional highlighting within the Elementor editor. Now you can see where you need to make edits in the text. Find out more about what's new in Yoast SEO Premium 21.8 in [our release post](https://yoa.st/release-9-1-24)!

#### Enhancements

* Now available: highlighting for results of the SEO, readability, and inclusive language analyses in Elementor.
* Makes the AI Generator tip toaster visible until explicitly closed by the user.

#### Bugfixes

* Fixes a bug where exporting the keyphrase scores would result in a fatal error when additional keyphrases were stored in the database in a malformed way.
* Fixes a bug where highlighting would be applied incorrectly when keyphrase occurrences contained different types of apostrophes than `'` in the _keyphrase distribution_ assessment.
* Fixes a bug where the schema for a variable price product created with Easy Digital Downloads would be invalid.
* Fixes a bug where the Yoast *Table of Contents* block would prevent editing a post when using the latest version of Gutenberg (17.3.0).

#### Other

* Bumps the minimum required version of Yoast SEO to 21.8.

## 21.7

Release date: 2023-12-12

Yoast SEO Premium 21.7 is out now. This release brings an improved word complexity assessment for the French language. Also, we fixed several bugs and added some enhancements. Find out more about what's new in Yoast SEO Premium 21.7 in [our release post](https://yoa.st/release-12-12-23)!

#### Enhancements

* Improves the accuracy of the _word complexity_ assessment for French by recognizing more plural forms of non-complex words. For example, the plural form "résidences" is not marked as a complex word anymore, just like the singular form "résidence".

#### Other

* Bumps the minimum required version of Yoast SEO to 21.7.
* Adds checks to ensure that the plugin has no known incompatibilities with PHP 8.3.
* Improves the discoverability of the security policy.

## 21.6

Release date: 2023-11-28

Yoast SEO Premium 21.6 got a power-up with advanced AI technology -- now also for WooCommerce products! Create enticing titles and meta descriptions faster than ever. Own the search results with finely tuned, AI-crafted content that speaks directly to your audience. Upgrade to Premium and experience the future of SEO, where your content works smarter for you. Find out more about what's new in Yoast SEO Premium 21.5 in [our release post](https://yoa.st/release-28-11-23)!

#### Enhancements

* Get ready to supercharge your content! AI-powered meta description and title generation is now seamlessly enabled for all users as the default setting.
* Introducing a new feature: AI SEO title and meta description generation for WooCommerce products! To unlock this SEO magic, make sure you have both Yoast SEO Premium and Yoast WooCommerce SEO installed.

#### Bugfixes

* Fixes a bug where the focus style of the Use AI error message buttons would be cut off.
* Fixes a bug where the related links block would not be translated.

#### Other

* Bumps the minimum required version of Yoast SEO to 21.6.

## 21.5

Release date: 2023-10-31

In Yoast SEO Premium 21.5, we've enhanced our crawl optimization settings. You now have the option to block web crawlers used to train various AI, like OpenAI's GPTBot, Common Crawl's CCBot, and Google-Extended, from accessing your content. Find out more about what's new in Yoast SEO Premium 21.5 in [our release post](https://yoa.st/release-31-10-23)!

#### Enhancements

* Adds a filter to disable the `Table of Content` block to prevent auto generation of html anchors for headings.
* Adds optional blocking of the `Google-Extended`, `ChatGPT` and `CCBot` user-agents.
* Improves the _word compexity_ assessment for English by expanding the list of frequently used words.

#### Other

* Bumps the minimum required version of Yoast SEO to 21.5.
* Sets the WordPress tested up to version to 6.4.

## 21.4

Release date: 2023-10-17

Yoast SEO Premium 21.4 is out today. This release comes with several fixes that improve how various features function. Find out more about what's new in Yoast SEO Premium 21.4 in [our release post](https://yoa.st/release-17-10-23)!

#### Bugfixes

* Fixes a bug where the actionable buttons would not focus on the input fields when clicking on them in the sidebar.
* Fixes a bug where the _Maximum heading level_ option within the _Table of Contents_ block would not work as expected.

#### Other

* Adds output escaping to the redirect message after adding a new redirect.
* Bumps the minimum required version of Yoast SEO to 21.4.

## 21.3

Release date: 2023-10-03

Yoast SEO Premium 21.3 is out now. In this release, we've improved the word complexity assessment, making it more helpful to improve your content. Find out more about what's new in Yoast SEO Premium 21.3 in [our release post](https://yoa.st/release-3-10-23)!

#### Enhancements

* Improves the accuracy of the _word complexity_ assessment in English by recognizing more plural forms of non-complex words. For example, the plural form _universities_ is not marked as a complex word anymore, just like the singular form _university_.

#### Other

* Bumps the minimum required version of Yoast SEO to 21.3.

## 21.2

Release date: 2023-09-19

Yoast SEO Premium 21.2 is out now. This release brings fixes and enhancements, including an easier-to-use sidebar and improvements to the social media preview. Check it out! Find out more about what's new in Yoast SEO Premium 21.2 in [our release post](https://yoa.st/release-19-9-23)!

#### Enhancements

* Renames the _Social preview_ sections to clarify which preview applies to which platform.

#### Bugfixes

* Fixes a bug where the cornerstone and inclusive language columns would be inadvertently displayed on product attribute terms.
* Fixes a bug where the _Table of Contents_ block header would be displayed in the user language instead of the site language.

#### Other

* Allows user to manage their consent when using the `AI Generator` even if the feature is turned off.
* Avoids registering the routes related to the `AI Generator` when the feature is disabled.
* Bumps the minimum required version of Yoast SEO to 21.2.
* Sets the minimum supported WordPress version to 6.2.

## 21.1

Release date: 2023-09-05

Yoast SEO Premium 21.1 is out today. This release brings improvements and enhancements, including ones to our new AI feature. Be sure to try that feature if you still need to! Find out more about what's new in Yoast SEO Premium 21.1 in [our release post](https://yoa.st/release-5-9-23)!

#### Other

* Bumps the minimum required version of Yoast SEO to 21.1.
* The AI generator functionality is unavailable if the SEO Analysis is turned off. We now show an error immediately alerting users to this after leaving the AI introduction modal.

## 21.0

Release date: 2023-08-22

Yoast SEO Premium 21.0 comes with AI! You can now generate titles and meta descriptions with help from generative AI. Our AI reads your content, understands it, and creates accurate, engaging titles and descriptions. Find out more about what's new in Yoast SEO Premium 21.0 in [our release post](https://yoa.st/release-22-8-23)!

#### Enhancements

* Introduces the AI title & description generator. You can now speed up your workflow with high-quality suggestions for titles and descriptions for your search and social appearance, at the click of a button.

#### Other

* Bumps the minimum required version of Yoast SEO to 21.0.
* Sets the WordPress tested up to version to 6.3.

## 20.13

Release date: 2023-08-08

Yoast SEO Premium 20.13 is out today. This release brings performance improvements, leading to a better user experience. Read all about it! Find out more about what's new in Yoast SEO Premium 20.13 in [our release post](https://yoa.st/release-8-8-23)!

#### Enhancements

* Introduces the `Yoast\WP\SEO
edirects_options_autoload` filter, which can be used to override the default setting of having the redirect options autoloaded.

#### Other

* Bumps the minimum required version of Yoast SEO to 20.13.
* Sets the WordPress tested up to version to 6.3.

## 20.12

Release date: 2023-07-25

Yoast SEO Premium 20.12 is here and it brings you new fixes and enhancements. This update comes with optimized functionalities that will enhance your SEO efforts and simplify your journey towards better rankings. Find out more about what's new in Yoast SEO Premium 20.12 in [our release post](https://yoa.st/release-25-7-23)!

#### Enhancements

* Adds an edit button to the SKU and Product identifier assessments on product pages if the Yoast WooCommerce SEO plugin is installed (version 15.8 or higher).
* We've made it easier to select a value for the site policies.

#### Bugfixes

* Fixes a bug where a heading would not be included in the _table of contents_ when it was created by transforming a paragraph block.

#### Other

* Bumps the minimum required Free version to 20.12.

## 20.11

Release date: 2023-07-11

In Yoast SEO Premium 20.11, we've added a new way to help you improve your E-E-A-T. Add your publishing principles to your site settings, and we'll add the proper schema. Read all about it! Find out more about what's new in Yoast SEO Premium 20.11 in [our release post](https://yoa.st/release-11-7-23)!

#### Enhancements

* Adds support for structured data about a site's policies and publishing principles.

#### Other

* Bumps the minimum required version of Yoast SEO to 20.11.

## 20.10

Release date: 2023-06-27

Yoast SEO Premium 20.10 is here. We've added a new support page that helps Premium users contact our dedicated support team quickly. In addition, we've done a regular round of fixes and enhancements, including improvements to the crawl optimization settings. Find out more about what's new in Yoast SEO Premium 20.10 in [our release post](https://yoa.st/release-27-6-23)!

#### Bugfixes

* Fixes a bug where the icons for cornerstone and inclusive language in the taxonomy overview would not show a tooltip when hovering over them.

#### Other

* Bumps the minimum required version of Yoast SEO to 20.10.

## 20.9

Release date: 2023-06-13

Yoast SEO 20.9 has an exciting enhancement to the Wincher integration, namely a brand-new dashboard widget that makes tracking your keyphrase rankings a breeze. Plus, we've taken care of any pesky bugs and made general improvements to enhance your user experience. Find out more about what's new in Yoast SEO Premium 20.9 in [our release post](https://yoa.st/release-13-6-23)!

#### Enhancements

* Adds an inclusive language score filter to the posts overview.

#### Bugfixes

* Fixes a bug where a fatal error would be thrown in the block editor with PHP 8.0+ when additional keyphrases are stored in the DB in a malformed way.

#### Other

* Bumps the minimum required version of Yoast SEO to 20.9.

## 20.8

Release date: 2023-05-23

In the 20.8 release of Yoast SEO Premium, we've added a new feature to help you monitor inclusive language in your posts. You can now see your post's inclusive language scores in the WordPress post overview. Here's how that works! Find out more about what's new in Yoast SEO Premium 20.8 in [our release post](https://yoa.st/release-23-5-23)!

#### Enhancements

* Adds a column to the table on the post overview page which shows the inclusive language score.

#### Bugfixes

* Fixes a bug where warnings about duplicated keys for components would be thrown in the Block Editor.

#### Other

* Bumps the minimum required version of Yoast SEO to 20.8.

## 20.7

Release date: 2023-05-09

We've just released Yoast SEO 20.7. Packed with fixes and enhancements to help you boost your website. Yoast SEO Premium has a new feature that lets you quickly discover your cornerstone content articles on your WordPress post overview. Upgrade today and take your website to the next level! Find out more about what's new in Yoast SEO Premium 20.7 in [our release post](https://yoa.st/release-9-5-23)!

#### Enhancements

* Adds a column to the post overview page which shows whether a post has been marked as cornerstone content.
* Excludes the website home page from the Orphaned content workout in case the page is a static one.

#### Bugfixes

* Fixes a bug where a console error would appear when opening a post on English sites.

#### Other

* Bumps the minimum required version of Yoast SEO to 20.6.
* Bumps the minimum required version of Yoast SEO to 20.7.
* Deprecates the Zapier integration.
* Sets the minimum supported WooCommerce version to 7.1.
* Sets the minimum supported WordPress version to 6.1.

## 20.6

Release date: 2023-04-26

Yoast SEO 20.6, released today, has enhancements and fixes to help your SEO. The latest update incorporates a new readability analysis, an extremely useful feature that alerts you whenever you overuse center-aligned text. Of course, there's more to discover! Find out more about what's new in Yoast SEO Premium 20.6 in [our release post](https://yoa.st/release-26-4-23)!

#### Enhancements

* Adds a _text alignment_ assessment to the readability analysis in Block editor.

#### Bugfixes

* Fixes a bug where a wrong redirect preview URL would be shown when WordPress was installed in a subdirectory.

#### Other

* Adds a dismissible notification for the removal of the Zapier integration when the integration is enabled.
* Bumps the minimum required version of Yoast SEO to 20.6.

## 20.5

Release date: 2023-04-11

Yoast SEO 20.5 includes a host of exciting improvements and fixes. One of the most noteworthy updates is the improved Google SERP preview that aligns with Google's current styling for mobile and desktop. For more information about these updates, please read all about our latest release. Find out more about what's new in Yoast SEO Premium 20.5 in [our release post](https://yoa.st/release-11-4-23)!

#### Bugfixes

* Fixes a bug where the highlighting for the _word complexity_ assessment would not be applied to the first sentence of a paragraph when that paragraph contained a new line character.

#### Other

* Bumps minimum required version of Yoast SEO to 20.5.
* Drops compatibility with PHP 5.6, 7.0 and 7.1.
* Fixes security issues.

## 20.4

Release date: 2023-03-28

Have you tried the crawl optimization settings in Yoast SEO? We can lower your site's carbon footprint by reducing the number of irrelevant pages and resources crawled by search engines. With over 13 million Yoast SEO users, imagine our impact! Try it today and help our quest for a better and greener world. Find out more about what's new in Yoast SEO Premium 20.4 in [our release post](https://yoa.st/release-28-3-23)!

#### Bugfixes

* Fixes a bug where the _previously used keyword_ assessment would potentially link to an empty page of results when the focus keyphrase had been used as a related keyphrase.

#### Other

* Bumps minimum required version of Yoast SEO to 20.4.
* Sets the WordPress tested up to version to 6.2.

## 20.3

Release date: 2023-03-14

Yoast SEO Premium 20.3 is out today. For this release, we did a round of enhancements and fixes. For one, we made improvements to the redirect manager making it easier to use. Check out the post for more information! Find out more about what's new in Yoast SEO Premium 20.3 in [our release post](https://yoa.st/release-14-3-23)!

#### Enhancements

* Makes links in the redirect manager clickable, to help with testing.
* Defers redirect management to the `plugins_loaded` hook to avoid a timing misalignment between the redirect manager and the _Wordfence_ live traffic monitor.
* Enhances the _word complexity_ assessment for English by filtering out more function words.

#### Bugfixes

* Fixes a bug where reactivating Premium would switch usage tracking on regardless of the value set by the user.

#### Other

* Bumps minimum required version of Yoast SEO to 20.3.

## 20.2.1

Release date: 2023-03-02

#### Other

* Bumps the minimum required version of Yoast SEO to 20.2.1.

## 20.2

Release date: 2023-02-28

Today, we're launching Yoast SEO Premium 20.2. In this release, we've improved our indexables database technology. This database system helps us understand your site quicker while also making your site perform better. It also helps us do our best to make the web greener and lays the groundwork for exciting future possibilities. Find out more about what's new in Yoast SEO 20.2 Premium in [our release post](https://yoa.st/release-28-2-23)!


#### Bugfixes

* Fixes a bug where a fatal error would be thrown when Premium was installed alongside other plugins using the WHIP library.
* Fixes a bug where orphaned prominent words would remain in the database after their post or term had been deleted.

#### Other

* Bumps minimum required version of Yoast SEO to 20.2.

## 20.1

Release date: 2023-02-07

In Yoast SEO 20.1, we're launching an integration with Mastodon, the decentralized social network. Among other things, this makes it easy for Yoast SEO Premium users to verify their profile link. Additionally, we've improved our inclusive language analysis to help you reach a wider audience with your content. Upgrade now! Find out more about what's new in Yoast SEO 20.1 Premium in [our release post](https://yoa.st/release-7-2-23)!

#### Enhancements

* Adds an integration to easily verify the link to your website on your Mastodon profile.
* Adds an integration with Easy Digital Downloads to improve its Schema output and connect it to the Yoast Schema graph.

#### Other

* Bumps minimum required version of Yoast SEO to 20.1.

## 20.0

Release date: 2023-01-24

Yoast SEO 20.0 Premium comes with a brand new settings interface, which we've put in a lot of effort to make visually pleasing and functional. You'll find it a breeze to work on your SEO, and it's just the start of many amazing developments. Check it out! Find out more about what's new in Yoast SEO 20.0 Premium in [our release post](https://yoa.st/release-24-1-23)!

#### Other

* Bumps the Yoast SEO minimum required version to 20.0.

## 19.7

Release date: 2023-01-10

The latest version of Yoast SEO Premium, 19.7, includes the first set of improvements to the inclusive language analysis feature. These updates make the analysis more effective at identifying terms used in specific contexts and provide better feedback to writers. Give it a try! Read more about what’s new in Yoast SEO Premium 19.7 in [our release post](https://yoa.st/release-10-1-23)!

#### Enhancements

* Improves the prominent words section in _Insights_ and the _internal linking suggestions_ by excluding URLs and email addresses from the prominent words.

#### Bugfixes

* Fixes a redirect loop in the search cleanup, when search includes encoded characters.

#### Other

* Bumps the Yoast SEO minimum required version to 19.14.
* Sets minimum WP version to 6.0.

## 19.6

Release date: 2022-12-13

Yoast SEO Premium 19.6 is out today. In this release, we've mostly focused on smaller improvements. We've also made the inclusive language analysis available to all users of Yoast SEO. Haven't tried it yet? Please do; it can help you expand your audience. Read more about what’s new in Yoast SEO Premium 19.6 in [our release post](https://yoa.st/release-13-12-22)!

#### Enhancements

* Adds the `Internal linking suggestions` collapsible to the Yoast metabox.
* Removes a box in the Redirects page that prompts users to help with translating the plugin in their site language.

#### Bugfixes

* Fixes a bug where a fatal error would be thrown in the Classic editor when Yoast SEO Premium is used in combination with plugins that misuse metabox hooks.
* Fixes a bug where enabling the removal of unregistered URL parameters would trigger errors in the Block editor and would make the customizer and the Divi builder unusable.
* Fixes a bug where the `Internal linking suggestions` collapsible would be displayed wrongly when editing posts through the Classic editor.

#### Other

* Bumps the Yoast SEO minimum required version to 19.12.
* Reduces noise from PHP 8.1 deprecations.
* Improves compatibility with PHP 8.2.
* Disallows setting or unsetting any dynamic properties on the `Helpers_Surface`.
* Removes the beta badge from the _word complexity_ assessment.
* Removes the inclusive language analysis from Yoast SEO Premium as it has been moved to Yoast SEO.

## 19.5

Release date: 2022-11-08

Yoast SEO Premium 19.5 is out now. This release mostly consists of bug fixes and enhancements. In addition, we’re getting 
our WordPress plugins ready for the upcoming High Performance Order Storage feature in WooCommerce 7.1+. Check it out! 
Read more about what’s new in Yoast SEO Premium 19.5 in our [release post in English](https://yoa.st/release-8-11-22) or 
our [release post in Spanish](https://yoa.st/release-8-11-22-spanish)!

#### Other

* Bumps the Yoast SEO minimum required version to 19.10.
* Ensures compatibility with the High Performance Order Storage feature in WooCommerce 7.1+.
* Sets the WordPress tested up to version to 6.1.

## 19.4

Release date: 2022-10-25

Yoast SEO Premium 19.4 is out now. In this release, we've improved our Premium analysis with a new check for site titles. 
We've also added a new option to the crawl settings to manage the crawling of internal site search URLs. Plus, we've 
added several enhancements, fixes, and other improvements. Check it out! Read more about what's new in Yoast SEO Premium 
19.4 in [our release post in English](https://yoa.st/release-25-10-22) or [our release post in Spanish](https://yoa.st/release-25-10-22-spanish)!

#### Enhancements

* Introduces a new toggle in the Crawl Cleanup settings to redirect "pretty" URLs for searches ( `/search/term/` ) to the raw format (`/?s=term`).
* Introduces the _title_ assessment, which detects if the post is missing a title.

#### Bugfixes

* Fixes a bug where screen options added by a plugin to the Redirects page would not be working correctly.
* Fixes a bug where the copy of the notice in the _related links_ block would be hardly visible when using a dark theme.

#### Other

* Bumps the Yoast SEO minimum required version to 19.9.
* Ensures the permalink cleanup help article link opens in a new tab.
* Moves Zapier instructions to the post publish sidebar.

## 19.3

Release date: 2022-09-20

Today, we’re releasing Yoast SEO Premium 19.3. We’ve rolled out some general enhancements, bug fixes, and security improvements in this release. Update now! Read more about what's new in Yoast SEO Premium 19.3 in [our release post in English](https://yoa.st/release-20-9-22) or [our release post in Spanish](https://yoa.st/release-20-9-22-spanish)!

#### Enhancements

* Adds an option to prevent the crawling of site search pages.
* Adds an option to prevent the crawling of `/wp-json/`.

#### Bugfixes

* Fixes a bug where the `get_suggestions` method would also return unrelated post types when you passed a post_type parameter.

## 19.2.1

Release date: 2022-08-31

#### Other

* Fixes compliance with the wordpress.org plugin guidelines.

## 19.2

Release date: 2022-08-23

In Yoast SEO Premium 19.2, we’re introducing a new inclusive language analysis. This will help you get feedback on words that might exclude part of your audience and get inclusive alternatives. This is a beta launch and is only available in English for now. Plus, it is opt-in. Try it out! Read more about what's new in Yoast SEO Premium 19.2 in [our release post in English](https://yoa.st/release-23-8-22) or [our release post in Spanish](https://yoa.st/release-23-8-22-spanish)!

#### Enhancements

* NEW: Adds the inclusive language analysis for English as a beta feature. Get suggestions on how to improve non-inclusive phrases, to make your content appeal to a larger audience.
* Adds emoji suggestions to our replacevar editors, to make it possible to search emojis by typing a `:`.
* Prevents front-end-inspector hash from being added to the URL when toggling the front-end inspector.
* Fixes a performance issue for the internal linking suggestions on very large sites.

#### Bugfixes

* Fixes a bug where the prompt to connect Zapier in the post edit page would point to the old Integrations page.

#### Other

* Bumps the minimum required Free version to 19.6.

## 19.1

Release date: 2022-08-09

Yoast SEO Premium 19.1 is out today! We're introducing another new feature in this release: the front-end SEO Inspector. It's a tool that lets you check your SEO settings and metadata, right from the front-end of your website. Try it out! And read more about what's new in Yoast SEO Premium 19.1 in [our release post in English](https://yoa.st/release-9-8-22) or [our release post in Spanish](https://yoa.st/release-9-8-22-spanish)!

#### Enhancements

* Adds the new front-end SEO inspector to Yoast SEO. Browse your website on the front-end and see at a glance the Yoast SEO analyses scores and Schema output of your posts and pages.
* Adds an edit button next to certain assessments when they show an orange or red bullet. Clicking the icon takes you to the field that needs to be edited in order to turn the bullet green (e.g. the keyphrase input field for the Keyphrase length assessment). The buttons are also added to the related keyphrase analysis.
* Excludes the Table of Contents block from the SEO and readability analysis.

#### Other

* Replaces the Zapier icon with the Yoast icon in the Classic editor publish widget.

## 19.0.1

Release date: 2022-07-28

#### Bugfixes

* Fixes a bug where the custom IDs of headings would be overwritten when editing a post with the block editor while having Yoast SEO Premium activated.

#### Other

* Temporarily reverts a fix that automatically included subheadings in the Table of Content (ToC) when they were upgraded from a paragraph block in order to prevent the above bug. We will revisit this bug to bring back a more stable fix in the future.

## 19.0

Release date: 2022-07-26

In Yoast SEO Premium 19.0, we’re introducing a tool that lets you add emojis to your meta title and meta description. Check it out! Next to that, we're adding more languages to the word complexity assessment. But these are not the only things coming in this release. Read more about what's new in Yoast SEO Premium 19.0 in [our release post in English](https://yoast.com/yoast-seo-july-26-2022/) or [our release post in Spanish](https://yoast.com/es/yoast-seo-julio-26-2022/)!

#### Enhancements

* Adds the word complexity assessment for Spanish, German and French.
* Adds an emoji picker to the SEO title &amp; meta description inputs.
* Enhances the Zapier connection flow in the new Integrations page for a smoother user experience.
* Adds the option to select a maximum heading level for the table of contents block. Headings above this level will not be included in the table of contents.

#### Bugfixes

* Fixes a bug where a subheading was not included in the Table of Content (ToC) in the case that it was upgraded from a paragraph block.

#### Other

* Sets the minimum required Yoast SEO version to 19.4.

## 18.9

Release date: 2022-07-12

In Yoast SEO Premium 18.9, we’re introducing a new word complexity assessment. This will help you get actionable feedback on your use of difficult words. This is a beta launch and is only available in English for now. Try it out! Read more about what's new in Yoast SEO Premium 18.9 in [our release post in English](https://yoast.com/yoast-seo-july-12-2022/) or [our release post in Spanish](https://yoast.com/es/yoast-seo-julio-12-2022/)!

#### Enhancements

* Improves the readability analysis for English by adding a word complexity assessment. This assessment provides a score based on how many complex words you've used in your text. Highlight complex words and replace them with words that are easier to understand! This feature is in beta, so we welcome your feedback!

#### Bugfixes

* Fixes a bug where the keyphrase distribution assessment errors, or fails to mark the found keyphrases in the text, when using keyphrases that include some regular expression control characters, for example brackets.

#### Other

* Sets the minimum required Yoast SEO version to 19.3.

## 18.8

Release date: 2022-06-28

In Yoast SEO Premium 18.8, we’re expanding our recently introduced crawl settings with search spam blockers and URL parameters cleanup. In addition, we’re adding an integration with IndexNow to instantly ping search engines like Microsoft Bing whenever you publish or update content. Check it out! Read more about what's new in Yoast SEO Premium 18.8 in [our release post in English](https://yoast.com/yoast-seo-june-28-2022/) or [our release post in Spanish](https://yoast.com/es/yoast-seo-junio-28-2022/)!

#### Enhancements

* Enhances the Crawl settings with new features which allow filtering out long phrases, emojis, special characters and other patterns from searches, to prevent search spam.
* Enhances the Crawl settings with new features which allow filtering out campaign tracking and unregistered parameters from URLs, to redirect visitors and crawlers to the cleaned-up permalink.
* Adds a feature that allows pinging IndexNow to make sure newly published and/or changed URLs are indexed by Bing, Yandex, Seznam and other search engines more rapidly.

#### Other

* Bumps minimum required Free version to 19.2.

## 18.7

Release date: 2022-06-14

In Yoast SEO Premium 18.7, we’re expanding our recently introduced crawl settings. These features will let you turn off different things WordPress automatically adds to your site. Hardly anyone uses these, but these do add overhead to your site. You now have much more control over what you want search engines to crawl on your WordPress site. Check it out! Read more about what's new in Yoast SEO Premium 18.7 in [our release post in English](https://yoa.st/release-14-6-22) or [our release post in Spanish](https://yoa.st/release-14-6-22-spanish)!

#### Enhancements

* Adds a series of features to remove unneeded links and content from a site's `&lt;head&gt;` section.
* Adds more settings to disable the global feed, all the Atom/RDF feeds and the feeds for comments, post authors, categories, tags, custom taxonomies, post types and search results.
* Improves the accuracy of the Keyphrase in slug assessment by recognizing different word forms of hyphenated keyphrases in the slug (e.g. if keyphrase is `ex-husband` and slug is `ex-husbands`).

#### Bugfixes

* Fixes a bug where the term SEO title and meta description would not be exported.

#### Other

* Sets the minimum required version of Yoast SEO to 19.1.

## 18.6

Release date: 2022-05-31

Say hi to Yoast SEO Premium 18.6! In this release, we’re introducing more ways to control crawling on your site. We’re starting with a small addition to manage post comment feeds, but we’re expanding that in the coming releases. The feature is in beta, so we welcome your feedback! Read more about what's new in Yoast SEO Premium 18.6 in [our release post in English](https://yoa.st/release-31-5-22) or [our release post in Spanish](https://yoa.st/release-31-5-22-spanish)!

#### Enhancements

* Introducing a new feature set to manage crawling on your site. In Yoast SEO Premium 18.6, we're starting with an initial crawl setting to turn off RSS feeds of post comments. This will be expanded over time.

#### Other

* Sets minimum WordPress version to 5.9 and tested up to 6.0.
* Sets the minimum required version of Yoast SEO to 19.0.

## 18.5

Release date: 2022-05-17

Meet Yoast SEO Premium 18.5: This release includes some changes to make the Premium plugin work well with the new First-time configuration and some more fixes and enhancements to enjoy! Read more about what's new in Yoast SEO Premium 18.5 in [our release post in English](https://yoa.st/release-17-5-22) or [our release post in Spanish](https://yoa.st/release-17-5-22-spanish)!

#### Bugfixes

* Fixes a bug where a regex redirection would be created without a leading slash.
* Fixes a bug where the thank you page would not be fully visible on certain screen widths.

#### Other

* Sets the minimum required version of Yoast SEO to 18.9.

## 18.4

Release date: 2022-04-19

Meet Yoast SEO Premium 18.4: a small Yoast SEO update, fixing a number of bugs, including several bugs related to the Wincher integration. With the Wincher integration, you can track the rankings of your articles in the search results. If you haven’t checked that feature out, please do so! We’ve also improved compatibility with PHP 8.1. Read more about what's new in Yoast SEO Premium 18.4 in [our release post in English](https://yoa.st/release-19-4-22) or [our release post in Spanish](https://yoa.st/release-19-4-22-spanish)!

#### Other

* Sets the minimum required version of Yoast SEO to 18.6.
* Improves PHP 8.1 compatibility by preventing some deprecation warnings.
* Prevents an unnecessary PHP warning when installing the free version of the plugin and the destination folder is not writable.

## 18.3

Release date: 2022-04-05

Say hi to Yoast SEO Premium 18.3! You'll find a number of fixes and enhancements. We've also included more improvements to the rebuild of the AIOSEO importer, and we fixed a bug that prohibited us to display the text in the estimated reading time block in the site language. Happy updating! Read more about what's new in Yoast SEO Premium 18.3 in [our release post in English](https://yoa.st/release-5-4-22) or [our release post in Spanish](https://yoa.st/release-5-4-22-spanish)!
#### Bugfixes

* Fixes a bug where the word 'minute/minutes' would be in the user language, instead of the site language, for the estimated reading time block in the frontend.
* Fixes a bug where Yoast modals would close after opening after editing content in Elementor.

#### Other

* Sets the minimum required Yoast SEO version to 18.5.
* Sets the minimum required WordPress version to 5.8.

## 18.2.1

Release date: 2022-03-22

#### Other

* Reverts the 18.2 release due to errors in the WordProof integration in Yoast SEO.

## 18.2

Release date: 2022-03-22

#### Bugfixes

* Fixes a bug where the word 'minute/minutes' would be in the user language, instead of the site language, for the estimated reading time block in the frontend.

#### Other

* Sets the minimum required WordPress version to 5.8.
* Bumps the minimum required Yoast SEO version to 18.4.

## 18.1

Release date: 2022-02-22

Yoast SEO Premium 18.1 is out today! This release includes more fixes and enhancements to enjoy. We’ve improved word form recognition for the Turkish language. Happy optimizing! Read more about what's new in Yoast SEO 18.1 in [our release post in English](https://yoa.st/release-22-2-22) or [our release post in Spanish](https://yoa.st/release-22-2-22-spanish)!

#### Enhancements

* The Facebook and Twitter Preview now uses an image instead of a background image.
* Improves stemming of Turkish word forms with an apostrophe.
* Solidifies auto-redirect generation by not generating a redirect when updating a post from, or to, a non-public post status.

#### Bugfixes

* Fixes a bug where publishing a post in a secondary language in Polylang would generate an automatic redirect.
* Fixes a bug where the Zapier integration would show both connected and not connected messages.
* Fixes a bug where selecting .htaccess/Web Server as redirect method would to potentially dangerous outcomes on multisite.

#### Other

* Sets the minimum required Yoast SEO version to 18.2.

## 18.0

Release date: 2022-02-08

Yoast SEO Premium 18.0 is out today! This new release brings another round of bug fixes, plus a new way for us to handle the translations in our plugin — leading to a smaller plugin size for you to install. Plus: improved compatibility with WordPress 5.9. Read more about what's new in Yoast SEO Premium 18.0 in [our release post in English](https://yoa.st/release-8-2-22) or [our release post in Spanish](https://yoa.st/release-8-2-22-spanish)!

#### Other

* Switches from packaged script translations to those from wordpress.org in order to reduce ZIP size and disk usage.
* Improves compatibility with WordPress 5.9 by preventing a Javascript error in the Site Editor.
* Sets WooCommerce tested up to version to 6.1.
* Sets the WordPress tested up to version to 5.9.
* Sets the minimum required Yoast SEO version to 18.1.

## 17.9

Release date: 2022-01-11

Yoast SEO 17.9 is now available! Yoast SEO now comes with a keyphrase tracking tool powered by Wincher that lets you monitor your keyphrases, straight from the plugin! Make sure to try out this new keyphrase tracking feature and let us know what you think. Read more about what's new in Yoast SEO 17.9 in [our release post in English](https://yoa.st/release-17-9) or [our release post in Spanish](https://yoa.st/release-17-9-spanish)!

#### Enhancements

* Introduces word form support for Japanese.

#### Bugfixes

* Fixes a bug where a fatal error would be thrown when trying to retrieve the URL of a non-existing taxonomy.

#### Other

* Replaces the workout assistant images in the Cornerstone and Orphaned workout.
* Bumps minimum required Free version to 17.9.

## 17.8

Release date: 2021-12-14

Yoast SEO 17.8 is out now and ready for you to download. In this release, we fix a number of bugs and added a few enhancements for you to enjoy! Read more about what's new in Yoast SEO 17.8 in [our release post in English](https://yoa.st/release-17-8) or [our release post in Spanish](https://yoa.st/release-17-8-spanish)!

#### Enhancements

* Updates the social previews to adapt to the most recent social media platform changes.

#### Bugfixes

* Fixes a bug where the Orphaned Content and Cornerstone Content workouts wouldn't display translations.

#### Other

* Sets the minimum required version of Yoast SEO to 17.8.

## 17.7

Release date: 2021-11-30

Meet Yoast SEO 17.7! This release introduces a new configuration workout to help you set up the Yoast SEO plugin properly from the get-go. Get the basic settings right in Yoast SEO and create a solid foundation for your SEO! Read more about what's new in Yoast SEO 17.7 in [our release post in English](https://yoa.st/release-17-7) or [our release post in Spanish](https://yoa.st/release-17-7-spanish)!

#### Enhancements

* Optimizes the loading of the redirect options by reducing the amount of queries to the database.

#### Other

* Updates the minimum Yoast SEO version to 17.7.

## 17.6

Release date: 2021-11-16

Yoast SEO 17.6 is out today! This new release brings several fixes and enhancements to improve how the plugin works. And we’re getting it ready for the upcoming WordPress 5.9 release. Go check it out! Read more about what's new in Yoast SEO 17.6 in [our release post in English](https://yoa.st/release-17-6) or [our release post in Spanish](https://yoa.st/release-17-6-spanish)!

#### Bugfixes

* Fixes a bug where the social media share previews images, when in landscape mode, did not match the aspect ratio of their respective platform.
* Fixes a bug where anchors of headings used in the table of contents block were not generated correctly for headers with non-Latin characters.
* Fixes a bug where the Block titles of our `Table of Contents`, `Related Links`, `Siblings` and `Subpages` blocks weren't translatable.

#### Other

* The plugin will no longer block installation on PHP 8.0+ when installed via Composer.
* Ups the minimum required Free version to 17.6.

## 17.5

Release date: 2021-11-02

Say hello to Yoast SEO 17.5! Or maybe γεια would fit better, as this release introduces full Greek language support. Plus: you’ll also be able to find | and ~ title separators again. Happy updating! Read more about what's new in Yoast SEO 17.5 in [our release post in English](https://yoa.st/release-17-5) or [our release post in Spanish](https://yoa.st/release-17-5-spanish)!

#### Enhancements

* Introduces word form support for Greek.

#### Other

* Ups the minimum required Free version to 17.5.

## 17.4

Release date: 2021-10-19

Yoast SEO 17.4 is out today! This release comes with several fixes and enhancements to help database performance on larger sites by cleaning up data and streamlining retrieval. Happy updating! Read more about what’s new in Yoast SEO 17.4 in [our release post in English](https://yoa.st/release-17-4) or [our release post in Spanish](https://yoa.st/release-17-4-spanish)!

#### Enhancements

* Cleans up old unused database items related to a previous version of the internal linking suggestion feature. This will reduce the size of your website's database and make your site a little bit faster.

#### Other

* Changes some copy in the Orphaned Content and Cornerstone Content workouts.
* Ups the minimum required Free version to 17.4.

## 17.3

Release date: 2021-10-05

Yoast SEO 17.3 is out today! We’ve revamped the two available SEO workouts. It’s become really easy to identify what content you should optimize. Start cleaning up your website and improve your internal linking structure for optimized results in search engines! If you haven’t tried the SEO workouts yet, now is the time to do so!

#### Enhancements

* Improvements to the Cornerstone workout:
  * Merges the first three steps, allowing users to search and add cornerstone articles from within the workout.
  * Improves the step where users can check how well their cornerstones are doing. Cornerstone articles with few links are now listed at the bottom of the table to better indicate they need attention.
  * Gives users control over which cornerstones they want to optimize, instead of always only showing linking suggestions for the three least linked cornerstones.
  * Loads all data for the workout when the workout is opened instead of on the page load.
* Improvements to the Orphaned workout:
  * No longer includes terms (categories / tags) as part of the orphaned workout. In the majority of cases terms are very shallow in content and should be optimized in different ways.
  * Fixes a bug where redirect suggestions were fetched for all orphaned articles instead of only when an article is being removed.
  * Makes sure the reset button actually resets the entire workout.
* Makes sure linking suggestions in both the Cornerstone and the Orphaned workout no longer include articles which already link towards the article you are trying to optimize.

#### Bugfixes

* Fixes a bug where the sitewide social image was provided to the Algolia search service, instead of the post specific featured image. If you use the social image from the Algolia search results on your search results page, you will have to reindex your Algolia database.
* Fixes a bug where a notification would be shown to redirect a post that was already redirected while trashing it via the Orphaned Content workout.

## 17.2

Release date: 2021-09-21

Yoast SEO 17.2 is out now! Yoast SEO comes with many powerful tools that will help you write SEO-proof and readable texts. And as of today, you can also work on your readability in the Farsi language. Readable content is awesome content! Read more about what’s new in Yoast SEO 17.2 in [our release post](https://yoa.st/release-17-2)!

#### Enhancements

* Optimizes performance for saving a post and running the SEO Optimization tool, by inserting and deleting prominent words into and from the database in one query, instead of word by word.
* Introduces word form support for more Russian irregular nouns.
* Introduces word form support for the most common perfective verbs in Russian.

#### Other

* Prevents loading Premium if Free is on an outdated version, to prevent backwards compatibility issues.

## 17.1.2

Release date: 2021-09-09

Bugfixes:

* Fixes a bug where internal linking suggestions, in either the editor or the orphaned content workout, and the related links block would not load on WordPress installations that have a different database table prefix than the default `wp_`.

## 17.1.1

Release date: 2021-09-08

Bugfixes:

* Fixes a bug where newly added Yoast Related Links blocks would load indefinitely.

## 17.1

Release date: 2021-09-07

Yoast SEO 17.1 is out today! In this release, you’ll find a couple of small changes that’ll help you write great titles that stand up to Google’s scrutiny. It also includes some behind-the-scenes improvements, including several fixes for our indexables data management. For now, please enjoy Yoast SEO and write the best possible content in the language of your choice! Read more about what’s new in Yoast SEO 17.1 in [our release post](https://yoa.st/release-17-1)!

#### Enhancements

* Only calculates internal link suggestions when the internal links sidebar (or metabox in the classic editor) is opened. This should improve performance in all editors, especially for large sites.
* Makes the internal linking suggestions load faster by improving query performance.
* Improves word form recognition for irregular stem-changing verbs in Italian (e.g., `fare, dire, piacere, scegliere, produrre`).

#### Bugfixes

* Fixes a bug where the weights of prominent words in your post would always be updated in the database, even when their weights were unchanged. This should improve performance when updating a post.
* Fixes a bug which caused additional loading time for admin pages, when multiple languages and plugins were installed.
* Fixes a bug where we incorrectly labeled a related keyphrase as the focus keyphrase in the keyphrase length assessment on cornerstone pages.

## 17.0

Release date: 2021-08-24

Say hello to Yoast SEO 17.0! This release includes some behind-the-scenes improvements, like an improved Spanish word form feature and several fixes for our indexables data management. For now, please enjoy Yoast SEO and write the best possible content in the language of your choice! Read more about what’s new in Yoast SEO 17.0 in [our release post](https://yoa.st/release-17-0)!

#### Enhancements

* Speeds up load times of admin pages by preventing unnecessary counts of unindexed posts and terms related to our internal linking suggestions.
* Improves word form recognition for stem-changing verbs in Spanish.
* Cleans up items from the database that are not used anymore, thereby reducing the size of many sites' database.

#### Bugfixes

* Fixes a bug where the Zapier settings were not visible and available when the site interface was in another language than English.
* Fixes a bug where noindexed posts would show up in the orphaned content workout.

#### Other

* Deprecates the `Yoast\WP\SEO\Routes\Link_Suggestions_Route` class in favor of the `Yoast\WP\SEO\Premium\Repositories\Link_Suggestions_Route` class.
* Deprecates the `Yoast\WP\SEO\Routes\Prominent_Words_Route` class in favor of the `Yoast\WP\SEO\Premium\Repositories\Prominent_Words_Route` class.
* Deprecates the `Yoast\WP\SEO\Routes\Zapier_Route` class in favor of the `Yoast\WP\SEO\Premium\Repositories\Zapier_Route` class.

## 16.9

Release date: 2021-08-10

Meet Yoast SEO 16.9: This release comes with a brand-new SEO workout that helps you make sure that your content is findable! It shows you if your website is suffering from orphaned content problems and helps you fix them. Moreover, the plugin now comes with two image SEO assessments and improved performance. Read more about what’s new in Yoast SEO 16.9 in [our release post](https://yoa.st/release-16-9)!

#### Enhancements

* Introduces a new SEO workout: the Orphaned content workout. This workout will take you through a step-by-step process of deciding what to do with content with very few links, potentially updating it and adding links to it. It will help you to clean up your site and to make your content more findable by linking to it.
* Reduces the load time of admin pages, by reducing the number of database queries and optimizing the queries themselves.

#### Bugfixes

* Fixes a compatibility issue with WordPress 5.6 in the workouts feature.

#### Other

* Deprecates the `Yoast\WP\SEO\Repositories\Prominent_Words_Repository` class in favor of the `Yoast\WP\SEO\Premium\Repositories\Prominent_Words_Repository` class.
* Bumps the minimum required Yoast SEO Free version to `16.9`.

## 16.8

Release date: 2021-07-27

Yoast SEO 16.8 is out today! This release comes with an updated readability analysis with support for two new languages: Norwegian and Slovak. Slovak doesn’t just get full readability support but also support for our word forms feature. This Premium language feature helps you improve your content in a much more natural way. Did you know that Yoast SEO is nearing language support for twenty languages? Read more about what’s new in Yoast SEO 16.8 in [our release post](https://yoa.st/release-16-8)!

#### Enhancements

* Introduces word form support for Slovak.

#### Other

* Deprecates the `Yoast\WP\SEO\Integrations\Watchers\Zapier_APIKey_Reset_Watcher` class in favor of the `Yoast\WP\SEO\Premium\Integrations\Watchers\Zapier_APIKey_Reset_Watcher` class.
* Deprecates the `Yoast\WP\SEO\Integrations\Watchers\Premium_Option_Wpseo_Watcher` class in favor of the `Yoast\WP\SEO\Premium\Integrations\Watchers\Premium_Option_Wpseo_Watcher` class.

## 16.7

Release date: 2021-07-13

Meet Yoast SEO Premium 16.7! This release comes with extended support for headless WordPress. And the new Premium Algolia integration will improve the quality of your site search and help users find your most important content! Read more about what’s new in Yoast SEO 16.7 in [our release post](https://yoa.st/release-16-7)!

#### Enhancements

* Introduces an integration with the [Algolia plugin by WebDevStudios](https://wordpress.org/plugins/wp-search-with-algolia/). This will improve the quality of your site search if you use Algolia!

#### Bugfixes

* Fixes a bug where the SEO data optimization did not work on subsites in a multisite environment.
* Fixes a bug where posts with post types that no longer exist could be shown in the cornerstone workout.
* Fixes a bug that caused the new Workouts feature to always display in English.

## 16.6

Release date: 2021-06-29

Make working on your SEO easy as ABC! Yoast SEO 16.6 introduces SEO workouts to help your site keep fit. In this first SEO workout we’ll help you improve your internal linking based on the cornerstone approach. This SEO workflow will make this crucial process insightful for you and improve your SEO fitness! Read more about what’s new in Yoast SEO 16.6 in [our release post](https://yoa.st/release-16-6)!

#### Enhancements

* Introduces SEO workouts to help users improve their site's SEO fitness. This release adds the Cornerstone approach, an SEO workout to help users rank their most important pages better.
* Adds a thank you page that triggers after Yoast SEO Premium has been activated.
* Excludes the Table of Contents block from the SEO and readability analysis.
* Optimizes the generation of linking suggestions.

#### Bugfixes

* Fixes a bug where activating Yoast SEO would result in a fatal error on all admin pages, when Yoast SEO Premium was installed through Composer but not activated. Props to [andyblackwell](https://github.com/andyblackwell).
* Fixes a bug where Premium users with an inactive Premium subscription would be prompted indefinitely to restart their SEO data optimization. We now show an error message informing them how to activate their subscription.

## 16.5

Release date: 2021-06-15

Yoast SEO 16.5 is out today! This release introduces an addition to Yoast’s social media features: the Social Appearance Templates. With these templates, you can set a default social template for every page, custom post type, taxonomy, and archive. No more ugly images, weird titles or meta descriptions for you! Read more about what’s new in Yoast SEO 16.5 in [our release post](https://yoa.st/release-16-5)!

#### Enhancements

* Introduces the Social Appearance Templates feature. This will give you the possibility to set title and description templates and a default image for social sharing of all your content types, archives and taxonomies.
* Improves the stemming of Spanish words that look like ending in suffix `-mente`, e.g. `"clemente"` was incorrectly stemmed to `"cl"`, now it's stemmed to `"clement"`.

#### Bugfixes

* Fixes a bug where the `Yoast\WP\SEOnable_notification_{$watch_type}_{$notification_type}` filter name was not correctly registered.

#### Other

* Deprecates the `Yoast\WP\SEO\Integrations\Admin\Prominent_Words\Indexing_Integration` class in favor of the `Yoast\WP\SEO\Premium\Integrations\Admin\Prominent_Words\Indexing_Integration` class.
* Deprecates the `Yoast\WP\SEO\Integrations\Admin\Prominent_Words\Metabox_Integration` class in favor of the `Yoast\WP\SEO\Premium\Integrations\Admin\Prominent_Words\Metabox_Integration` class.
* Deprecates the `Yoast\WP\SEO\Helpers\Prominent_Words_Helper` class in favor of the `Yoast\WP\SEO\Premium\Helpers\Prominent_Words_Helper` class.
* Deprecates the `Yoast\WP\SEO\Helpers\Zapier_Helper` class in favor of the `Yoast\WP\SEO\Premium\Helpers\Zapier_Helper` class.
* Deprecates the `Yoast\WP\SEO\Conditionals\Zapier_Enabled_Conditional` class in favor of the `Yoast\WP\SEO\Premium\Conditionals\Zapier_Enabled_Conditional` class.
* Deprecates the `Yoast\WP\SEO\Integrations\Third_Partylementor_Premium` class in favor of the `Yoast\WP\SEO\Premium\Integrations\Third_Partylementor_Premium` class.
* Deprecates the `Yoast\WP\SEO\Integrations\Third_Party\Zapier` class in favor of the `Yoast\WP\SEO\Premium\Integrations\Third_Party\Zapier` class.
* Deprecates the `Yoast\WP\SEO\Integrations\Third_Party\Zapier_Classic_Editor` class in favor of the `Yoast\WP\SEO\Premium\Integrations\Third_Party\Zapier_Classic_Editor` class.
* Deprecates the `Yoast\WP\SEO\Integrations\Third_Party\Zapier_Trigger` class in favor of the `Yoast\WP\SEO\Premium\Integrations\Third_Party\Zapier_Trigger` class.

## 16.4

Release date: 2021-06-01

Meet Yoast SEO 16.4: This brand-new version of Yoast SEO Premium comes with a rewritten language analysis, plus a newly supported language: Czech. People who write in this language can now fully use our tools to improve their content. We hope you enjoy this update! Read more about what’s new in Yoast SEO 16.4 in [our release post](https://yoa.st/release-16-4)!

#### Enhancements

* Introduces word form support for Czech.
* Improves Hungarian word form recognition of certain words with the letter combinations `cs`, `dz`, `dzs`, `gy`, `ly`, `ny`, `ty`, and `zs`, for example `balszerencséjük` and `balszerencséjére`.

#### Bugfixes

* Fixes a bug where word form support for languages other than English would not work in Elementor.

## 16.3

Release date: 2021-05-18

Out now: Yoast SEO 16.3! This release helps you with one of the key aspects of modern SEO: Structured data. Yoast SEO 16.3 comes with a lot of enhancements for the Schema.org implementation. You can now enhance your personal profile in Schema, for instance! Read more about what’s new in Yoast SEO 16.3 in [our release post](https://yoa.st/release-16-3)!

#### Enhancements

* Adds user profile controls for richer profile Schema. If you fill in (for example) your job title, birthdate or honorific prefix in the newly added input fields in your user profile settings, that data will be used in the profile Schema output.
* Implements TranslationsPress to reduce the zip size, by no longer shipping translations for Premium in the zip but loading them dynamically instead.
* Moves the "Custom fields to include in page analysis" input fields to above the archives settings for supported post types on the Search Appearance &gt; Content types tab, updates the styling of the field, and adds a help icon that links to the related help page.

#### Other

* Restricts access for managing redirects to Editors and Administrators, and other users with the `wpseo_manage_redirects` capability.

## 16.2

Release date: 2021-04-28

#### Bugfixes

* Fixes a bug where users with a role of Editor, or SEO Manager, or SEO Editor could no longer access the administration page to manage the Redirects.
* Fixes a bug where the protocol instead of the domain would be displayed in the social previews.

## 16.1

Release date: 2021-04-06

Yoast SEO Premium 16.1 is out today! It features several fixes that make the plugin chug along nicely. Happy updating! Read more about what’s new in Yoast SEO Premium 16.1 in [our release post](https://yoa.st/release-16-1)!

#### Bugfixes

* Fixes a bug where the Insights and Link suggestions features would always be re-enabled upon plugin activation, even if the user had disabled them.
* Fixes a bug where upgrade routines would only be run in the admin, which meant they would not be triggered when updating the plugin via the CLI without visiting the admin.
* Fixes a bug where the Premium as an addon installation status could be reset when it didn't have to be.

## 16.0.3

Release date: 2021-03-23

#### Bugfixes

* Fixes a bug where the “Activate your subscription” link would be in the wrong place on the Plugins page. Sorry for the confusion.
* Fixes a bug where the strip category base class would be wrongly instantiated under specific circumstances.

## 16.0.2

Release date: 2021-03-18

#### Bugfixes

* Fixes a bug where a fatal error would occur on plugin activation if Yoast SEO was not activated and the automatic installation for Yoast SEO had been completed successfully before.

## 16.0.1

Release date: 2021-03-16

#### Other

* Upgrades the automatic installation of Yoast SEO to install Yoast SEO 16.0.1.

## 16.0

Release date: 2021-03-16

Yoast SEO 16.0: The Sweet Sixteen release is out! It comes with several fixes and improvements. Happy updating and thank you for using Yoast SEO Premium! Read more about what’s new in Yoast SEO 16.0 in [our release post](https://yoa.st/release-16-0)!

#### Other

* Yoast SEO Premium now requires Yoast SEO to be installed and activated. The first time you upgrade to Yoast SEO Premium 16.0, Yoast SEO 16.0 will automatically be installed and activated for you.
* Hides the 'deactivate' button for Yoast SEO on the Plugins page, as long as Yoast SEO Premium is active, because Yoast SEO Premium cannot function properly without Yoast SEO. When Yoast SEO Premium is deactivated, the 'deactivate' button for Yoast SEO will reappear.
* Sets the minimum supported WordPress version to 5.6.
* Includes every change in Yoast SEO core 16.0. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.9.2

Release date: 2021-03-11

#### Bugfixes

* Fixes a bug where Zapier calls would not trigger in timezones west of GMT.
* Fixes a bug where a deprecation notice was displayed in the Redirects page when using WordPress 5.7.

#### Other

* Includes every change in Yoast SEO core 15.9.2. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.9.1

Release date: 2021-03-04

Welcome to Yoast SEO 15.9.1! This release contains an improvement for the FAQ block schema output, and makes sure the plugin is compatible with WordPress Core's auto-update feature and `robots` changes. Read more about those changes in [our post about Yoast SEO 15.9.1 and WordPress 5.7](https://yoa.st/release-15-9-1)!

#### Other

* Adds a notification to prompt users to enable auto-updates for Yoast SEO Premium, in case they also have auto-updates for WordPress Core enabled.
* Enables/disables auto-updates for the Yoast Woocommerce, News, Video and Local SEO plugins when auto-updates for Yoast SEO Premium are enabled/disabled.
* Includes every change in Yoast SEO core 15.9.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.9

Release date: 2021-02-23

Yoast SEO 15.9 is out! This release comes with performance improvements and general enhancements. Happy updating and thanks for using Yoast SEO Premium! Read more about what’s new in Yoast SEO 15.9 in [our release post](https://yoa.st/release-15-9)!

#### Enhancements

* Improves the performance of loading redirects.
* Fixes possible misinterpretations or deprecation errors in the redirect manager due to an outdated SQL operator.

#### Bugfixes

* Fixes a bug where `Yoast SEO` instead of `Yoast SEO Premium` would be shown as the plugin name in the taxonomy metabox in Internet Explorer.

#### Other

* Includes every change in Yoast SEO core 15.9. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.8.2

Release date: 2021-02-12

#### Bugfixes

* Fixes a bug where JavaScript and CSS files were missing for customers who downloaded 15.8.1 immediately after it was released.

## 15.8.1

Release date: 2021-02-12

#### Bugfixes

* Fixes a bug where no Zapier API key would be generated when enabling the Zapier integration.

## 15.8

Release date: 2021-02-10

Say hi to Yoast SEO 15.8! This release comes with a brand-new breadcrumbs block for the block editor. Try it out and guide your users - and Google! Read more about what’s new in Yoast SEO 15.8 in [our release post](https://yoa.st/release-15-8)!

#### Enhancements

* You no longer have to type your name and email address when you send a support request via the HelpScout beacon. They’re taken from your WordPress profile.

#### Bugfixes

* Fixes a bug where the wrong HelpScout beacon would load, thus not showing an ‘Ask’ option.
* Fixes a bug where the Estimated Reading Time icon placeholder would be output as `ICON_PLACEHOLDER` when the post content was rendered directly, for example in a Latest Posts block. The icon is no longer visible when the post content is rendered directly.

#### Other

* Includes every change in Yoast SEO core 15.8. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.7

Release date: 2021-01-26

Meet Yoast SEO 15.7! Do you already use the state-of-the-art Premium analysis in Yoast SEO? Great! It now also comes with full language support for Turkish! Read more about what’s new in Yoast SEO 15.7 in [our release post](https://yoa.st/release-15-7)!

#### Enhancements

* Introduces word form support for Turkish.
* Adds block previews for the table of contents block, the related links block and the estimated reading time block.

#### Bugfixes

* Fixes a bug where the Estimated Reading Time block would not handle the icon correctly for non-administrator and non-editor users. The affected posts need to be saved again in order to add the icon on the frontend.
* Fixes a bug where the Estimated Reading Time block would not support additional CSS classes.

#### Other

* Includes every change in Yoast SEO core 15.7. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.6.2

Release date: 2021-01-12

#### Other

* Includes every change in Yoast SEO core 15.6.2 See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.6.1

Release date: 2021-01-12

#### Other

* Includes every change in Yoast SEO core 15.6.1 See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.6

Release date: 2021-01-12

Say hi to Yoast SEO 15.6! You can now add an Estimated reading time block to your posts! You can also find the estimated reading time in the Insights Tab on your posts/pages. Plus: Word form support for Norwegian writers! Read more about what’s new in Yoast SEO 15.6 in [our release post](https://yoa.st/release-15-6)!

#### Enhancements

* Adds a Block Editor block that shows the estimated reading time for a Page or Post.
* Adds the estimated reading time to the Insights Modal.
* Introduces word form support for Norwegian.

#### Bugfixes

* Fixes a bug where the Yoast siblings and subpages blocks were not active in certain edge cases.

#### Other

* Reduces JavaScript bundle sizes, which should result in slightly faster page loads of the editor.
* Includes every change in Yoast SEO core 15.6. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.5

Release date: 2020-12-15

Out now: Yoast SEO 15.5! In this release, you’ll find full language support for Hungarian!<br />This means that Yoast SEO recognizes different word forms of your focus keyphrase. Helping for better readability and for you to rank better! Read more about what’s new in Yoast SEO 15.5 in [our release post](https://yoa.st/release-15-5)!

#### Enhancements

* Introduces word form support for Hungarian.

#### Other

* Includes every change in Yoast SEO core 15.5. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.4

Release date: 2020-12-02

It’s here: Yoast SEO 15.4! In this release, you’ll find a seamless, easy-to-use integration of Yoast SEO with Elementor. Building websites and optimizing content for the search engines now in one workflow! Read more about what’s new in Yoast SEO 15.4 in [our release post](https://yoa.st/release-15-4)!

#### Other

* Includes every change in Yoast SEO core 15.4. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.3

Release date: 2020-11-17

Out now: Yoast SEO 15.3! In this release, you’ll find the new Zapier integration that makes it easy as ABC to share your content. Use zaps to automatically share your published posts! You’ll also find full language support for Hebrew in our analysis, helping you write high-quality content! Read more about what’s new in Yoast SEO 15.3 in [our release post](https://yoa.st/release-15-3)!

#### Enhancements

* Adds an integration with Zapier to easily create zaps that instantly share your published posts with 2000+ destinations like Twitter, Facebook, and more. This is released in beta.
* Introduces word form support for Hebrew.

#### Other

* Includes every change in Yoast SEO core 15.3. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.2.1

Release date: 2020-11-02

#### Other

* Includes every change in Yoast SEO core 15.2.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.2

Release date: 2020-10-27

#### Enhancements

* Adds word forms support for Swedish keyphrase recognition.
* Improves the recognition of Indonesian passive voice, including for non-passives that are spelled like passives.

#### Bugfixes

* Fixes a bug where the title of the table of contents block would not be translatable.
* Fixes a bug where an admin notice about adding a redirect would be shown when non-public taxonomy was deleted.
* Fixes a bug where the `Start SEO data optimization` button was not shown after a page refresh in case the indexables had been indexed correctly, but the prominent words indexing had failed.
* Fixes a bug where, after restoring a post from the trash, it was not possible to remove any redirects that were created when that post was moved to the trash.
* Fixes a bug where using the SEMRush integration to fetch related keyphrases would fail in the classic editor.

#### Other

* Includes every change in Yoast SEO core 15.2. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.1.2

Release date: 2020-10-15

#### Other

* Includes every change in Yoast SEO core 15.1.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.1.1

Release date: 2020-10-14

#### Bugfixes

* Fixes a bug where a fatal error would be thrown on the post edit screen in cases where SEO data had never been indexed.

## 15.1

Release date: 2020-10-14

#### Enhancements

* Adds buttons to easily add related keyphrases from the SEMrush integration.
* Improves the styling of the link suggestions by adding labels and showing just one list of items.
* Adds an activation link to the plugins overview page that is shown when your plugin is not activated in MyYoast.
* Always shows a link to the FAQ on the plugins overview page.

#### Bugfixes

* Fixes a bug where the related links block would thrown an error when the metabox was disabled.

#### Other

* Integrates the internal linking suggestions indexing tool on the tools page into the general indexing tool of Yoast SEO.
* Includes every change in Yoast SEO core 15.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 15.0

Release date: 2020-09-29

#### Enhancements

* Introduces word form support for Arabic.
* Introduces a new table of contents block. In order for the table of contents block to work, all heading blocks will automatically have anchors generated for them.
* Improves internal linking suggestions for languages without function word recognition by increasing the number of prominent words that are saved for a post, page or term.
* Improves internal linking suggestions and insights for Arabic and Urdu by improving the prominent word recognition when words in the text occur with specific punctuation marks.

#### Bugfixes

* Fixes a bug where no plugin icon and compatibility data would be displayed on the plugins update screen.

#### Other

* Removes the feedback link underneath the focus keyphrase input field.
* Includes every change in Yoast SEO core 15.0. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.9

Release date: 2020-09-01

#### Enhancements

* Adds word form functionality for Polish.
* Improves internal linking suggestions and Insights for Hebrew by filtering function words.

#### Bugfixes

* Fixes a bug where a PHP error would be thrown about the `WPSEO_Replace_Vars` service being private.

#### Other

* Includes every change in Yoast SEO core 14.9. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.8.1

Release date: 2020-08-25

#### Other

* Includes every change in Yoast SEO core 14.8.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.8

Release date: 2020-08-18

#### Enhancements

* Adds the Yoast Related Posts block which generates a list of links to related posts.
* Improves the text of the user feedback link in the SEO analysis tab and shows it for all languages.
* Improves internal linking suggestions and Insights for Arabic by filtering function words.

#### Bugfixes

* Fixes a bug where opening the sidebar would make the user feedback link disappear inside the metabox.

#### Other

* Sets minimum supported WordPress version to 5.4.
* Includes every change in Yoast SEO core 14.8. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.7

Release date: 2020-08-05

#### Enhancements

* Improves the algorithm used for generating internal linking suggestions, taking the relative frequency of the prominent words in your content into account.
* Enables internal linking suggestions for all languages.
* Adds internal linking support for terms. Terms can now be suggested as internal linking suggestions for posts.
* Adds a label to the internal linking suggestions, indicating the post type or taxonomy name of the suggested post or term.
* Changes the description of the site-wide internal linking analysis on the SEO tools page to better describe when it should be used.
* Sets the minimum amount of words before generating prominent words to 100 words.
* Notifies the user to add a meta description and title to get better internal linking suggestions by a message above the internal linking suggestions.
* Adds recognition of common irregular plural nouns (e.g., uomo - uomini) and adjectives (e.g., ampio - ampli) in Italian.
* Adds recognition of common irregular diminutives in Italian, such as nouns (e.g., ovetto - uovo), adjectives (e.g., dolciastro - dolce), and verbs (e.g., scribacchiare - scrivere).
* Improves word form recognition of Russian nouns with stems that have endings similar to noun case suffixes (e.g., сиптом, гром, запах).
* Improves keyword recognition of Russian irregular plurals.
* Improves stemming of common irregular verbs in French (e.g., connusse, suiviez).
* Improves recognition of several French first person plural verb forms with suffix -ons (not -ions), e.g. _aimons_, _aidons_, _oisons_, _aerons_.
* Compatibility with WordPress 5.5: makes sure Yoast internal linking blocks are searchable, have examples and a description.

#### Other

* Enables tracking when activating premium. Previously tracking was always on. It can now be disabled in the configuration wizard.
* Includes every change in Yoast SEO core 14.7. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.6.1

Release date: 2020-07-21

#### Other

* Includes every change in Yoast SEO core 14.6.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.6

Release date: 2020-07-21

#### Enhancements

* Adds Internal linking suggestions and Insights for Indonesian.
* Adds word form support for Portuguese.
* Adds word form support for Indonesian.
* Shows the `Yoast didn’t recognize my keyphrase` button when the site language is set to Portuguese or Indonesian.
* Shows the language beacon when the site language is set to Indonesian.
* Improves word form recognition of Russian nouns with stems that have endings similar to noun case suffixes. Example: сипт<strong>ом</strong>, гр<strong>ом</strong>, зап<strong>ах</strong>.
* Improves word form recognition of Russian nouns that have irregular plurals.
* Adds recognition of common irregular diminutives in Italian, such as nouns (e.g., `ovetto` - `uovo`), adjectives (e.g., `dolciastro` - `dolce`), and verbs (e.g., `scribacchiare` - `scrivere`). It also stops filtering out `scrivere`, `scrive`, and `scritto` as function words during the keyphrase analysis.
* Adds recognition of common irregular plural nouns (e.g., `uomo` - `uomini`) and adjectives (e.g., `ampio` - `ampli`) in Italian.

#### Other

* Includes every change in Yoast SEO core 14.6. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.5

Release date: 2020-07-08

#### Enhancements

* Adds a siblings block and a subpages blocks which can be used to improve internal linking.

#### Bugfixes

* Fixes a bug where an empty string set as `rest_base` for a post type would give JavaScript errors.

#### Other

* Includes every change in Yoast SEO core 14.5. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.4.1

Release date: 2020-06-23

#### Other

* Includes every change in Yoast SEO core 14.4.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.4

Release date: 2020-06-23

#### Enhancements

* Adds a fix for French nouns ending in `-ition` and `-itions` (e.g., `supposition`, `suppositions`) so that they can be recognized and matched with the corresponding verb and/or adjective (e.g., `supposer`).
* Improves recognition of first person plural verb forms in French (e.g., `chantons`).
* Adds keyphrase recognition for infinitives in Russian on `ть` (`ать`, `ять`, `еть`) and improves recognition of perfective infinitives in Russian on `уть` (`блеснуть`).

#### Other

* Includes every change in Yoast SEO core 14.4. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.3

Release date: 2020-06-09

#### Enhancements

* Adds word form support for Italian.
* Improves keyphrase recognition of certain French verbs ending on `-oir` or `-re` in the infinitive (e.g. `asseoir`, `apprendre`) as well as of some irregular verbs (e.g. `appertenir`, `vivre`).
* Improves word form recognition of short French words (e.g. `ours` - `our`; `âmes` - `âme`).
* Improves the way keyphrases containing words ending in `-ent` are recognized in the text.
* Improves keyword recognition of words ending in `-is`/`-us`/`-os` in French.

#### Bugfixes

* Fixes a bug where `.htaccess` redirects in a multisite were overwritten by other sites in the same network.
* Fixes a bug where the replacement variables coming from Yoast SEO WooCommerce were not replaced correctly in the Social Previews.

#### Other

* Adds a feedback link underneath the focus keyphrase input field to allow users to report problems with keyphrase recognition for languages with rudimentary morphology support.
* Improves security for AJAX routes used in the social previews.
* Includes every change in Yoast SEO core 14.3. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.2

Release date: 2020-05-26

#### Bugfixes

* Fixes a bug where the buttons in several notifications didn't work.

#### Enhancements

* Adds word form support for Russian.
* Improves keyphrase recognition in French when the keyphrase contains a word which gets the -x suffix in plural (e.g., jeux).
* Improves keyphrase recognition in French when the keyphrase contains irregular nouns or adjectives.
* Improves keyphrase recognition in French when the keyphrase contains words ending in -issement(s).
* Updates the copy of the notification displayed when the Premium plugin subscription isn't activated.

#### Other

* Includes every change in Yoast SEO core 14.2. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.1

Release date: 2020-05-13

#### Bugfixes

* Fixes a bug where the styling of the score column heading on the post overview would be broken.
* Fixes a bug when the keyphrase distribution assessment might return skewed results if a text contains lists of single words.

#### Enhancements

* Adds word forms support for French (beta version).
* Improves the way Dutch diminutive nouns are recognized as forms of the keyphrase.

#### Other

* Includes every change in Yoast SEO core 14.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.0.4

Release date: 2020-04-30

#### Other

* Includes every change in Yoast SEO core 14.0.4. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.0.3

Release date: 2020-04-30

#### Other

* Includes every change in Yoast SEO core 14.0.3. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.0.2

Release date: 2020-04-29

#### Other

* Includes every change in Yoast SEO core 14.0.2. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.0.1

Release date: 2020-04-28

#### Other

* Includes every change in Yoast SEO core 14.0.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 14.0

Release date: 2020-04-28

#### Other

* Includes every change in Yoast SEO core 14.0. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 13.5

Release date: 2020-04-14

#### Enhancements

* Adds word form support for Spanish.

#### Bugfixes

* Fixes a bug where the text analysis would break if the text contains the word "Ying".

#### Other

* Includes every change in Yoast SEO core 13.5. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 13.4.1

Release date: 2020-04-01

Bugfixes:

* Replaces the use of the deprecated `category_link` filter by `term_link`. Props to [Chouby](https://github.com/Chouby)

## 13.4

Release date: 2020-03-31

#### Enhancements

* Adds word form support for Dutch.

#### Other

* Includes every change in Yoast SEO core 13.4. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 13.3

Release date: 2020-03-17

#### Other

* Includes every change in Yoast SEO core 13.3. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 13.2

Release date: 2020-03-03

#### Other

* Includes every change in Yoast SEO core 13.2. See the [core changelog.](https://wordpress.org/plugins/wordpress-seo/#developers" rel="nofollow)

## 13.1

Release date: 2020-02-18

#### Other

* Includes every change in Yoast SEO core 13.1. See the [core changelog.](https://wordpress.org/plugins/wordpress-seo/#developers" rel="nofollow)

## 13.0

Release date: 2020-02-04

Bugfixes:

* Fixes a bug where the redirect file for apache or nginx wasn't written.

#### Other

* Includes every change in Yoast SEO core 13.0. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.9.2

Release date: 2020-01-30

#### Bugfixes

* Fixes a bug where a fatal error would be thrown when malformed redirect URLs were present in the database.

## 12.9.1

Release date: 2020-01-21

#### Other

* Includes every change in Yoast SEO core 12.9.1. See the [core changelog.](https://wordpress.org/plugins/wordpress-seo/#developers" rel="nofollow)

## 12.9

Release date: 2020-01-21

#### Bugfixes

* Fixes a bug where saved options weren't reflected on the redirect settings page.

#### Other

* Includes every change in Yoast SEO core 12.9. See the [core changelog.](https://wordpress.org/plugins/wordpress-seo/#developers" rel="nofollow)

## 12.8.1

Release date: 2020-01-15

#### Bugfixes

* Fixes a bug where a fatal error would be thrown when the plugin was activated on a site with thousands of users.

#### Other

* Includes every change in Yoast SEO core 12.8.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers" rel="nofollow).

## 12.8

Release date: 2020-01-07

Bugfixes:

* Fixes a bug where incorrect redirects would be created on multisite environments in combination with MultilingualPress.
* Fixes a bug where the notification to analyze your content for better internal linking suggestions was not shown.

#### Other

* Includes every change in Yoast SEO core 12.8. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers" rel="nofollow).

## 12.7.1

Release date: 2019-12-12

#### Other

* Includes every change in Yoast SEO core 12.7.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.7

Release date: 2019-12-10

#### Other

* Includes every change in Yoast SEO core 12.7. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.6.1

Release date: 2019-11-27

#### Other

* Includes every change in Yoast SEO core 12.6.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.6

Release date: 2019-11-26

#### Enhancements

* Adds the HelpScout Beacon to the plugins redirect page.

#### Bugfixes

* Fixes a bug where the verb form 'landscape' was not recognized in the text when the keyphrase contained the verb 'landscaping'.

#### Other

* Includes every change in Yoast SEO core 12.6. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.5.1

Release date: 2019-11-21

#### Other

* Includes every change in Yoast SEO core 12.5.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.5

Release date: 2019-11-13

#### Other

* Includes every change in Yoast SEO core 12.5. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.4

Release date: 2019-10-29

#### Other

* Includes every change in Yoast SEO core 12.4. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.3

Release date: 2019-10-15

#### Bugfixes

* Fixes a bug where internal linking suggestions were not aligned correctly, but were indented instead.

#### Other

* Includes every change in Yoast SEO core 12.3. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.2

Release date: 2019-10-01

#### Other

* Enables the tracking of diagnostic data.
* Includes every change in Yoast SEO core 12.2. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.1

Release date: 2019-09-17

#### Other

* Includes every change in Yoast SEO core 12.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 12.0.1

Release date: 2019-09-04

Bugfixes:

* Fixes a bug where custom replacement variables would not be replaced in some implementations.

## 12.0

Release date: 2019-09-03

#### Other

* Includes every change in Yoast SEO core 12.0. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.9

Release date: 2019-08-20

#### Bugfixes

* Fixes a bug where multiple redirects would be created when editing taxonomies on a multisite environment.
* Fixes a bug where the social preview forms were shown twice on taxonomies.

#### Other

* Includes every change in Yoast SEO core 11.9. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.8

Release date: 2019-08-06

Bugfixes:

* Fixes a bug where regex redirects starting with a forward slash could not be deleted.

#### Other

* Includes every change in Yoast SEO core 11.8. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.7

Release date: 2019-07-23

#### Enhancements

* Improves the feedback message for internal linking suggestions when a text contains prominent words, but no linking suggestions were found.
* Improves the modal that is shown during the site-wide internal linking analysis.
* Adds a description to the site-wide internal linking analysis button on the Tools page.

#### Bugfixes

* Fixes a bug where no help buttons would be shown in the social preview tabs in the metabox.
* Fixes a bug where the site-wide internal linking analysis would not stop when the `Stop analyzing` was clicked.
* Fixes a bug where CSV imports would always fail on multisite environments.

#### Other

* Includes every change in Yoast SEO core 11.7. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.6

Release date: 2019-07-09

#### Enhancements

* Added caching for AJAX requests regarding social preview images.

Bugfixes

* Fixes a bug where an AJAX request would be sent on every keystroke when an image was present in the content, which would also result in '400 bad request' HTTP errors.

#### Other

* Includes every change in Yoast SEO core 11.6. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.5

Release date: 2019-06-25

#### Bugfixes

* Fixes a bug where the alert icon would be missing in the warning that is shown in the metabox when the user doesn't have an active license.

#### Other

* Includes every change in Yoast SEO core 11.5. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.4

Release date: 2019-06-12

#### Other

* Includes every change in Yoast SEO core 11.4. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.3

Release date: 2019-05-28

#### Bugfixes

* Fixes fatal error when creating a redirect containing a double quote when .htaccess redirects were active.
* Fixes a bug where the update notification counter would show an incorrect count when the plugin was out of date.

#### Other

* Includes every change in Yoast SEO core 11.3. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.2.1

Release date: 2019-05-16

#### Other

* Includes every change in Yoast SEO core 11.2.1. See the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 11.2.0

Release date: 2019-05-15

#### Bugfixes

* Fixes a bug where the `create redirect` button would be shown for users without the right permissions.

#### Enhancements

* Improves the keyphrase recognition for additional irregular verbs in German (e.g., `brennen`, `senden`, `kennen`).
* Fixes a performance problem relating to collecting post cache including Prominent Words. These were being primed but are only used in internal functionality.

#### Other

* Includes every change in [Yoast SEO 11.2](/changelog/yoast-seo/11.2/).

## 11.1.1

Release date: 2019-05-06

#### Other

* Includes every change in [Yoast SEO 11.1.1](/changelog/yoast-seo/11.1.1/).

## 11.1

Release date: 2019-04-30

#### Bugfixes

* Improves the recognition of German keyphrases that include words with an `i` or `e` in between vowels (e.g., `schrieen`, `schreien`, `speie`).
* Improves recognition of German 3rd person singular verb forms (e.g., `arbeitet`).

#### Other

* Includes every change in [Yoast SEO 11.1](/changelog/yoast-seo/11.1/).

## 11.1.0

Release date: 2019-04-30

#### Bugfixes

* Improves the recognition of German keyphrases that include words with an `i` or `e` in between vowels (e.g., `schrieen`, `schreien`, `speie`).
* Improves recognition of German 3rd person singular verb forms (e.g., `arbeitet`).

#### Other

* Includes every change in [Yoast SEO 11.1](/changelog/yoast-seo/11.1/).

## 11.0

Release date: 2019-04-16

We've made huge changes to the schema.org markup we output, adding multiple different types of Schema. Be sure to check [our posts on yoast.com about this release](https://yoa.st/schema-release-post)!

#### Enhancements

* Schema changes:
* Adds `Person` markup for author pages.
* Adds `WebPage` markup for all pages.
* Adds `Article` markup for posts, with `Person` markup for the author.
* Changes the ‘Organization or Person’ section of the Knowledge graph settings to allow selecting an author that is the ‘Person’ that the website represents.
* Adds MySpace, SoundCloud, Tumblr and YouTube URL input fields to people’s profiles.

#### Bugfixes

* Fixes an issue where the metabox would not display on term edit pages when running the development build of Gutenberg.

## 10.1.3

Release date: 2019-04-04
#### Other

* Includes every change in [Yoast SEO 10.1.3](/changelog/yoast-seo/10.1.3/).

## 10.1.2

Release date: 2019-04-03
#### Bugfixes

* Fixes a bug where the license information from MyYoast is being saved aggressively, causing updates in MyYoast to take 24 hours to show up in the site.

## 10.1.1

Release date: 2019-04-02

#### Other

* Includes every change in [Yoast SEO 10.1.1](/changelog/yoast-seo/10.1.1/).

## 10.1.0

Release date: 2019-04-02

#### Enhancements

* Introduces recognition of grammatical forms for German keyphrases. This means that plural forms such as `Häuser` will be recognized if your keyphrase is `Haus`, for example. Doesn't just work for those of you who have multiple homes by the way.

#### Bugfixes

* Fixes a bug where the Internal Linking metabox would show a warning that not all posts were analyzed, while all eligible posts actually _were_ indexed.
* Fixes a bug that impeded recognition of word forms for keyphrases on taxonomy pages.

#### Other

* Removes all functionality that has been deprecated before Yoast SEO 6.1.
* Includes every change in [Yoast SEO 10.1.0](/changelog/yoast-seo/10.1/).

## 10.0.1

Release date: 2019-03-19

#### Other

* Includes every change in [Yoast SEO 10.0.1](/changelog/yoast-seo/10.0.1/).

## 10.0

Release date: 2019-03-12

#### Bugfixes

* Fixes a bug where a related keyphrase or synonym field containing a backslash or consecutive double quotes would be emptied when saving a post or term.
* Fixes a bug where backslashes would be removed from the Twitter and Facebook title and description when saving a term.

#### Other

* Includes every change in [Yoast SEO 10.0](/changelog/yoast-seo/10.0/).

## 9.7.0

Release date: 2019-02-26

#### Enhancements

* Implements analysis markers for related keyphrases.

#### Bugfixes

* Fixes a bug where quotes in the related keyphrases and synonyms could stop those fields from appearing.

#### Other

* Includes every change in [Yoast SEO 9.7.0](/changelog/yoast-seo/9.7/).

## 9.6.1

Release date: 2019-02-12

#### Bugfixes

* Fixes a bug where translations would be rendered incorrectly.

## 9.6.0

Release date: 2019-02-12

#### Enhancements

* Adds an "Ok" button to dismiss redirect notifications in the quick edit menu.
* Improves the Redirects table accessibility by removing a duplicate button.

#### Other

* Includes every change in [Yoast SEO 9.6.0](/changelog/yoast-seo/9.6/).

## 9.5.0

Release date: 2019-01-22

#### Enhancements

* Adds a validator to the redirect manager to check if the redirect origin is relative.
* Adds internal linking suggestions and insights for Swedish.
* Improves the error logging for certain types of errors in the prominent words analysis and internal linking suggestions.

#### Other

* Includes every change in [Yoast SEO 9.5.0](/changelog/yoast-seo/9.5/).

## 9.4.2

Release date: 2019-01-15

#### Bugfixes

* Fixes a bug where Premium features in the metabox might not work for custom post types.

## 9.4.1

Release date: 2019-01-14

#### Bugfixes

* Fixes a bug where additional keyphrases and synonyms would not be saved for taxonomies.

## 9.4.0

Release date: 2019-01-08

Content analysis recalibration (beta):

* When the recalibration beta is enabled a "Stale cornerstone content"-filter is added to relevant content types.

#### Bugfixes

* Fixes a bug where admin-assets would be loaded on pages where they are not relevant.
* Fixes a bug where changing the slug of an inaccessible post type creates a redirect for that object.

#### Enhancements

* Improves the feedback given when importing redirects.

#### Other

* Includes every change in [Yoast SEO 9.4.0](/changelog/yoast-seo/9.4/).

## 9.3.0

Release date: 2018-12-18

#### Bugfixes

* Fixes a bug where redirects that contained URI encodable characters couldn't be removed individually.

#### Other

* Includes every change in [Yoast SEO 9.3.0](/changelog/yoast-seo/9.3/).

## 9.2.1

Release date: 2018-11-21

#### Bugfixes

* Fixes a bug where editing a content type item (page/post) would result in a blank page (Fatal error) when the metabox is disabled for that type.

## 9.2.0

Release date: 2018-11-20

#### Bugfixes

* Fixes a bug where the internal linking box is shown for post types that has the Yoast Metabox disabled.
* Fixes internal linking button size in the document settings sidebar in Gutenberg.
* Fixes a bug where no redirect notification was shown in Gutenberg when the permalink was updated.
* Fixes a bug where the social previews won't reflect the entered post/page title realtime.

#### Other

* Adds additional context to the wpseo_premium_post_redirect_slug_change filter call.

## 9.1.0

Release date: 2018-11-06
#### Enhancements

* Improves an SQL query to perform better on sites with a lot of orphaned content.

#### Bugfixes

* Fixes a bug where the activation warning would be incorrectly displayed on a sub-site within a multisite environment.
* Fixes a bug where a PHP warning would be displayed when `php_uname` has been disabled for security reasons.
* Fixes a bug where a PHP notice would be displayed when visiting a non-existing post.

#### Other

* Includes every change in [Yoast SEO 9.1.0](/changelog/yoast-seo/9.1/).

## 9.0.3

Release date: 2018-10-30

#### Other

* Includes every change in [Yoast SEO 9.0.3](/changelog/yoast-seo/9.0.3/).

## 9.0.2

Release date: 2018-10-24

#### Bugfixes

* Fixes a bug where the Gutenberg (v4.1) editor was partially hidden behind the metabox.

#### Other

* Includes every change in [Yoast SEO 9.0.2](/changelog/yoast-seo/9.0.2/).

## 9.0.1

Release date: 2018-10-23

#### Other

* Includes every change in [Yoast SEO 9.0.1](/changelog/yoast-seo/9.0.1/).

## 9.0

Release date: 2018-10-23

#### Enhancements

* Implements support for word form recognition for keyphrases in English. This means that e.g. `book` will be recognized in the text when the keyphrase is `books`.
* Implements an improved algorithm for the keyphrase distribution assessment to check whether the keyphrase usage is evenly distributed throughout the text.
* The following assessments will also count synonym matches as keyphrase matches:
  * Image alt attributes
  * Keyphrase in introduction
  * Keyphrase in meta description
  * Keyphrase in subheading
  * Keyphrase distribution
* The analysis for related keyphrases only shows assessments relevant for the specific keyphrase. It omits assessments that are non-keyphrase-related and assessments that should only be applied to the focus keyphrase.
* For the keyphrase density assessment, the upper boundary for a good score is higher when word form recognition is available, since in that case the analysis is able to pick up more matches.

#### Bugfixes

* Fixes a bug where the insights analysis on the tools page would not work.

#### Other

* Includes every change in [Yoast SEO 9.0](/changelog/yoast-seo/9.0/).

## 8.4.0

Release date: 2018-10-09
#### Enhancements

* Adds multiple keyword support for taxonomies.
* Adds synonyms to taxonomies.
* Adds the keyword distribution assessment for taxonomies.

#### Bugfixes

* Fixes a bug where automatic redirects would be created for non-public post types.

#### Other

* Adds the `wpseo_premium_include_automatic_redirection_post_types` filter to allow users to include more post types to create automatic redirects for.
* Includes every change in [Yoast SEO 8.4.0](/changelog/yoast-seo/8.4/).

## 8.3.0

Release date: 2018-09-25

#### Bugfixes

* Fixes a bug where the automatic redirect notification was not shown when a post was trashed from within Gutenberg.
* Fixes a bug where the target of redirects from a subdirectory site to a path on the main domain were incorrectly disallowed.

#### Other

* Includes every change in [Yoast SEO 8.3.0](/changelog/yoast-seo/8.3/).

## 8.2.2

Release date: 2018-09-20

#### Other

* Includes every change in [Yoast SEO 8.2.1](/changelog/yoast-seo/8.2.1/).

## 8.2.1

Release date: 2018-09-20

#### Other

* Includes every change in [Yoast SEO 8.2.1](/changelog/yoast-seo/8.2.1/).

## 8.2.0

Release date: 2018-09-11

#### Enhancements

* Adds Polish Insights and Linking Suggestions. Props [@tmotyl](https://github.com/tmotyl) and [@oskardydo](https://github.com/oskardydo) from [@macopedia](https://github.com/macopedia).

#### Other

* Includes every change in [Yoast SEO 8.2.0](/changelog/yoast-seo/8.2/).

## 8.1.2

Release date: 2018-09-05
#### Other

* Includes every change in [Yoast SEO 8.1.2](/changelog/yoast-seo/8.1.2/).

## 8.1.1

Release date: 2018-09-03
#### Other

* Includes every change in [Yoast SEO 8.1.1](/changelog/yoast-seo/8.1.1/).

## 8.1.0

Release date: 2018-08-28

#### Other

* Includes every change in [Yoast SEO 8.1.0](/changelog/yoast-seo/8.1/).

## 8.0

Release date: 2018-08-14

#### Enhancements

* Revamps the design for multiple focus keywords to fit in the new metabox and Gutenberg sidebar.
* Improves the UX of multiple focus keywords. Adding and removing keywords became easier.

#### Bugfixes

* Fixes a bug where the keyword analysis was not updated after changing or adding synonyms.
* Fixes a bug where the analysis icon for additional keywords would be red for an empty keyword.

#### Other

* Adds the Internal Linking section to the Gutenberg sidebar.
* Adds the Insights section to the Gutenberg sidebar.
* Improved plugin performance by lazy loading the `WPSEO_Redirects_Option` instead of instantiating that on every request. Props to [stayallive](https://github.com/stayallive)
* Includes every change in [Yoast SEO 8.0](/changelog/yoast-seo/8.0/).

## 7.9.1

Release date: 2018-08-07
#### Other

* Removes the Internal Linking meta box from the Gutenberg sidebar.
* Includes every change in [Yoast SEO 7.9.1](/changelog/yoast-seo/7.9.1/).

## 7.9.0

Release date: 2018-07-24

#### Bugfixes

* Fixes a bug where the prominent words for attachments can't be indexed when the attachment has an other post status than trash, inherit or private.

#### Other

* Includes every change in [Yoast SEO 7.9.0](/changelog/yoast-seo/7.9/).

## 7.8.1

Release date: 2018-07-16

#### Bugfixes

* Fixes a bug where the snippet editor changes were not saved when the SEO Analysis feature is turned off.

## 7.8.0

Release date: 2018-07-10

#### Enhancements

* Shows a notification regarding the creation of redirects when deleting a category or tag.
* Introduces an action (`wpseo_premium_redirects_modified`) that will be executed when a redirect has been added, edited or deleted.
* Adds the possibility to enter keyword synonyms.
* Adds an assessment the checks the distribution of the focus keyword in the text.
* Adds an assessment that checks the distribution of keywords and synonyms.

#### Bugfixes

* Fixes a bug where advertisements were being displayed next to video tutorials.
* Fixes a bug where redirected URLs would show up in the sitemap.
* Filters out prominent word combinations ending in 's in English. Props to [swekkiekekkie](https://github.com/swekkiekekkie).

#### Other

* Includes every change in [Yoast SEO 7.8.0](/changelog/yoast-seo/7.8/).

## 7.7.3

Release date: 2018-07-02

* Includes every change in [Yoast SEO 7.7.3](/changelog/yoast-seo/7.7.3/).

## 7.7.2

Release date: 2018-06-29

* Includes every change in [Yoast SEO 7.7.2](/changelog/yoast-seo/7.7.2/).

## 7.7.1

Release date: 2018-06-27

* Includes every change in [Yoast SEO 7.7.1](/changelog/yoast-seo/7.7.1/).

## 7.7.0

Release date: 2018-06-26

#### Bugfixes

* Fixes a bug where non-public posts were given as a link suggestion.
* Fixes a bug where a redirect would redirect to the currently requested URL.
* Fixes a bug where the fallback for the Facebook title in the social preview was not showing the correct title.
* Fixes a bug where Yoast product advertisements were shown in the Help Center video tab.
* Fixes a bug where the analysis would only show results for the main keyword when multiple keywords are used.
* Fixes a bug where the analysis results were being hidden while they were being calculated.

## 7.6.1

Release date: 2018-06-07

* Includes every change in [Yoast SEO 7.6.1](/changelog/yoast-seo/7.6.1/).

## 7.6.0

Release date: 2018-06-05

#### Enhancements

* Adds WP-CLI commands to manage redirects. Use `wp yoast redirect` to see the list of available commands.

#### Bugfixes

* Fixes a bug where the link to run the internal linking count for orphaned content did not work.
* Fixes a bug where unpublished posts and password protected posts where taken into account in the orphaned content overview and notifications.
* Includes every change in [Yoast SEO 7.6.0](/changelog/yoast-seo/7.6/).

## 7.5.3

Release date: 2018-05-30

* Includes every change in Yoast SEO 7.5.3.

## 7.5.2

Release date: 2018-05-28

* Fixes a bug where the determination of "Orphaned content" tries to account for `noindex` items, resulting in a lot of additional database querying.

## 7.5.1

Release date: 2018-05-16

* Includes every change in [Yoast SEO 7.5.1](/changelog/yoast-seo/7.5.1/).

## 7.5.0

Release date: 2018-05-15

#### Enhancements

* Adds Russian Insights and Linking Suggestions.

#### Bugfixes

* Fixes a bug where the subdirectory is added twice to the origin form field when pressing the create redirect link on the adminbar.
* Fixes a bug where the subdirectory is stripped out of the redirect target when it's provided as a full url.
* Fixes a bug where posts set to `noindex` would show in the orphaned content filter.

#### Other

* Sets the maximum amount of Linking Suggestions to 10.
* Includes every change in [Yoast SEO 7.5](/changelog/yoast-seo/7.5/).

## 7.4.2

Release date: 2018-05-03

* 
* Includes every change in [Yoast SEO 7.4.2](/changelog/yoast-seo/7.4.2/).

## 7.4.1

Release date: 2018-05-02

* 
* Includes every change in [Yoast SEO 7.4.1](/changelog/yoast-seo/7.4.1/).

## 7.4.0

Release date: 2018-05-01

* Includes every change in [Yoast SEO 7.4.0](/changelog/yoast-seo/7.4/).

## 7.3.0

Release date: 2018-04-17

* Fixes a bug where the pagination overlaps the orphaned content information message, on post overview pages in combination with low resolutions.
* Includes every change in [Yoast SEO 7.3.0](/changelog/yoast-seo/7.3/).

## 7.2.0

Release date: 2018-04-03

* Fixes an issue where no new redirect was created after a parent/child relationship of a page was changed.
* Fixes an issue where reverting the parent/child relationship of two pages could result in a redirect loop.
* Removes plugin suggestions from the dashboard.
* Includes every change in [Yoast SEO 7.2.0](/changelog/yoast-seo/7.2/).

## 7.1.1

Release date: 2018-03-22

#### Bugfix

* Fixes a fatal error on the Import/Export pages where a method on an import status property is called which is not always available.

## 7.1.0

Release date: 2018-03-20

#### Enhancements

* Adds Portuguese Insights and Linking suggestions. Props to [amesdigital](https://github.com/amesdigital).

#### Others

* Includes every change in [Yoast SEO 7.1.0](/changelog/yoast-seo/7.1/).

## 7.0.3

Release date: 2018-03-12

* Includes every change in [Yoast SEO 7.0.3](/changelog/yoast-seo/7.0.3/).

## 7.0.2

Release date: 2018-03-08
* Includes every change in [Yoast SEO 7.0.2](/changelog/yoast-seo/7.0.2/).

## 7.0.1

Release date: 2018-03-06

* Includes every change in [Yoast SEO 7.0.1](/changelog/yoast-seo/7.0.1/).

## 7.0.0

Release date: 2018-03-06

#### Enhancements

* Adds SEO titles and meta descriptions to the focus keyword export.

#### Bugfixes

* Removes unnecessary HTML from button.

#### Other

* Includes every change in [Yoast SEO 7.0.0](/changelog/yoast-seo/7.0/).
* Removes the deprecated `WPSEO_Premium:: add_admin_pages` method.

## 6.3.1

Release date: 2018-02-19

* Includes every change in [Yoast SEO 6.3.1](/changelog/yoast-seo/6.3.1/).

## 6.3.0

Release date: 2018-02-13

#### Enhancements

* Adds a new sentence to the Internal Linking analyzer after completing a full site scan. This gives you more insight into what the effects are of running the analyzer.
* Adds additional explanation on entries on the features tab.
* Adds links to explanatory articles on the features tab.

#### Bugfixes

* Fixes a bug where a core WordPress function wasn't available when getting the `.htaccess` file path on an Apache installation.
* Adds support for including custom post types in the prominent words recalculation process.

#### Other

* Includes every change in [Yoast SEO 6.3.0](/changelog/yoast-seo/6.3/).

## 6.2.0

Release date: 2018-01-23

* Includes every change in [Yoast SEO 6.2.0](/changelog/yoast-seo/6.2/).

## 6.1.2

Release date: 2018-01-12

* Fixes a bug where the Regex redirects don't work anymore.

## 6.1.1

Release date: 2018-01-10

* Includes every change in [Yoast SEO 6.1.1](/changelog/yoast-seo/6.1.1/).

## 6.1.0

Release date: 2018-01-09

* Fixes a bug in the redirects where an url decoded origin isn't found when the request uri isn't decoded.
* Fixes a bug where on certain servers (using FastCGI) redirects could not be filtered.
* Includes every change in [Yoast SEO 6.1.0](/changelog/yoast-seo/6.1/).

## 6.0.0

Release date: 2017-12-20

* Converts the list of post types to a format which is compatible with the REST API format.
* Includes every change in [Yoast SEO 6.0.0](/changelog/yoast-seo/6.0/).

## 5.9.4

Release date: 2017-12-13

* Fixes an issue where any keyword except the first keyword would show the results of the first keyword.

## 5.9.3

Release date: 2017-12-11

* Includes every change in [Yoast SEO 5.9.3](/changelog/yoast-seo/5.9.3/).

## 5.9.2

Release date: 2017-12-11

* Includes every change in [Yoast SEO 5.9.3](/changelog/yoast-seo/5.9.3/).

## 5.9.1

Release date: 2017-12-05

* Fixes a bug where the configuration wizard could not be loaded, caused by a missing JavaScript dependency.

## 5.9.0

Release date: 2017-12-05

* Insights are now shown in a separate section below the text analysis.
* Includes every change in [Yoast SEO 5.9.0](/changelog/yoast-seo/5.9/).

## 5.8.0

Release date: 2017-11-15

* Includes every change in [Yoast SEO 5.8.0](/changelog/yoast-seo/5.8/).

## 5.7.1

Release date: 2017-10-25

* Prefixes `$redirect_handler` as `$wpseo_redirect_handler` as this is globally available.

## 5.7.0

Release date: 2017-10-24

* Improved the copy of the notice that will be displayed when a post has been stored from the trash.
* Fixes a bug by removing the accessibility check of a redirect target for regular expression redirects because these are likely to be dynamic.
* Fixes a bug in the redirect search where the search string that starts or ends with a slash doesn't match with an expected result.
* Fixes a bug where the "focus keyword used in another post"-check could not detect when a keyword was used at the 2nd, 3rd, 4th or 5th keyword spot.

## 5.6.1

Release date: 2017-10-13

* Fixes a bug where a user with granted `wpseo_manage_redirects` would see settings which should not be shown.
* Includes every change in [Yoast SEO 5.6.1](/changelog/yoast-seo/5.6.1/).

## 5.6.0

Release date: 2017-10-10

* Introduces the `Orphaned content` filter and notifications.
* Fixes an issue where the 'You are not receiving updates or support!' notification would be wrongfully shown on a sub-site of a multisite installation.
* Includes every change in [Yoast SEO 5.6](/changelog/yoast-seo/5.6/).

## 5.5.1

Release date: 2017-09-28

* Includes every change in [Yoast SEO 5.5.1](/changelog/yoast-seo/5.5.1/).

## 5.5.0

Release date: 2017-09-26

* Introduces `wpseo_manage_redirects` to allow any role or user to manage redirects without having to be an administrator.
* Added filter for filtering redirects by redirect-type.
* Added a tool to export Focus Keywords.

## 5.4.2

Release date: 2017-09-21

* Includes every change in [Yoast SEO 5.4.2](/changelog/yoast-seo/5.4.2/).

## 5.4.1

Release date: 2017-09-20

* Includes every change in [Yoast SEO 5.4.1](/changelog/yoast-seo/5.4.1/).

## 5.4.0

Release date: 2017-09-06

* Adds importing of exported redirects in CSV format via `SEO &gt; Tools &gt; import and export &gt; import redirects`.
* Includes every change in [Yoast SEO 5.4.0](/changelog/yoast-seo/5.4/).

## 5.3.3

Release date: 2017-08-28

* Includes every change in [Yoast SEO 5.3.3](/changelog/yoast-seo/5.3.3/).

## 5.3.2

Release date: 2017-08-23

* Includes every change in [Yoast SEO 5.3.2](/changelog/yoast-seo/5.3.2/).

## 5.3.1

Release date: 2017-08-22

* Includes every change in [Yoast SEO 5.3.1](/changelog/yoast-seo/5.3.1/).

## 5.3.0

Release date: 2017-08-22

* Add feature to export redirects, via SEO - Tools - Import/Export
* Removes the `DC.date.issued` meta tag
* When creating a redirect to a file, it will no longer show a warning that the target location does not exist

## 5.2.0

Release date: 2017-08-08

* Adds a watcher for private posts to be redirected correctly after trashing them.
* Adds collecting technical environment data to send to Yoast.
* Includes every change in [Yoast SEO 5.4.0](/changelog/yoast-seo/5.4/).

## 5.1.0

Release date: 2017-07-25

* Adds Italian Insights and Linking Suggestions, props Abramo Tesoro.
* Fixes a bug where multiple redirect notices pop up when having WooCommerce Tab Manager installed.
* Includes every change in [Yoast SEO 5.1.0](/changelog/yoast-seo/5.1/).

## 5.0.2

Release date: 2017-07-13

* Includes every change in [Yoast SEO 5.0.2](/changelog/yoast-seo/5.0.2/).

## 5.0.1

Release date: 2017-07-06

* Includes every change in [Yoast SEO 5.0.1](/changelog/yoast-seo/5.0.1/).

## 5.0

Release date: 2017-07-06

* Fixes a bug where the redirect notice popped up unnecessarily.
* Introduces insights and linking suggestions for French, props Sylvain Perret and [Evoque](https://github.com/evoqueio).
* Includes every change in [Yoast SEO 5.0](/changelog/yoast-seo/5.0/).

## 4.9.0

Release date: 2017-06-07

* Includes every change in [Yoast SEO 4.9.0](/changelog/yoast-seo/4.9/).

## 4.8.0

Release date: 2017-05-23

* Fixes a bug where there is a double trailing slash in the javascript for the social previews that was causing errors.
* Fixes a bug on the Redirects page where spaces were stripped when using the search field.
* Removes the prominent words version for non-supported languages.
* Changes the string 'current url' to 'old url' in the Search Console Redirect to match the language in the Redirect Manager.

## 4.7.1

Release date: 2017-05-09

* Includes every change in [Yoast SEO 4.7.1](/changelog/yoast-seo/4.7.1/).

## 4.7.0

Release date: 2017-05-02

* Fixes a bug where 410 redirects could not be imported from `.htaccess`.
* Fixes a bug where the 'email support tab' did not work on the edit post page.
* Adds the slug of a deleted post to the redirect notification.
* Includes every change in [Yoast SEO 4.7.0](/changelog/yoast-seo/4.7/).

## 4.6.0

Release date: 2017-04-11

* Adds the ability to mark a post as cornerstone content and display this in the link suggestions box.
* Fixes a bug where the post_modified was updated whenever the prominent words were calculated.
* Fixes a bug where a JavaScript error was thrown when creating a new taxonomy with a custom field plugin active.
* Fixes a bug where websites ran into timeouts due to a big query when calculating the prominent words.
* Includes every change in [Yoast SEO 4.6.0](/changelog/yoast-seo/4.6/).

## 4.5.0

Release date: 2017-03-21

* Fixes a bug where the SEO score wouldn’t be saved correctly, resulting in gray bullets on the post overview screen.
* Includes every change in [Yoast SEO 4.5.0](/changelog/yoast-seo/4.5/).

## 4.4.0

Release date: 2017-02-28

* Adds redirect types in the Search Console settings page.
* Checks for links that are already used in the text when suggesting links.
* Change links to shortlinks in premium translation promo box.
* Includes every change in [Yoast SEO 4.4.0](/changelog/yoast-seo/4.4/).

## 4.3.2

Release date: 2017-02-17

* Fixes a bug where CSS &amp; JavaScript would be loaded with incorrect version numbers.

## 4.3.1

Release date: 2017-02-16

* Fixes a bug where a slow query would be run on every page of the admin.

## 4.3.0

Release date: 2017-02-14

* Adds link suggestions and insights for Spanish.
* Adds variable that indicates the recalculation is running already to prevent double executed recalculations.
* Adds a warning when there are posts or pages that need to be analyzed for link suggestions.
* Improves the site wide calculation of the prominent words for the link suggestions.
* Fixes a bug where the rendering of the columns in the post overview was incorrect.
* Includes every change in [Yoast SEO 4.3.0](/changelog/yoast-seo/4.3/).

## 4.2.1

Release date: 2017-02-02

* Includes every change in [Yoast SEO 4.2.1](/changelog/yoast-seo/4.2.1/).

## 4.2.0

Release date: 2017-01-31

* Adds link suggestions and insights for Dutch.
* Includes every change in [Yoast SEO 4.2.0](/changelog/yoast-seo/4.2/).

## 4.1.0

Release date: 2017-01-17

* Adds a feature toggle to disable link suggestions (site wide).
* Allows contributors to also use the prominent words that link suggestions depend on, these generated a 403.
* Adds German support for Yoast internal linking.
* Improves the user interface for the prominent word recalculation.

## 4.0.2

Release date: 2016-12-20

* Adds site wide calculation of prominent words for pages.
* Fixes a notice that would be thrown on custom post types: "Undefined property: WP_Post_Type::$rest_base".
* Fixes a bug where the site language would be used for the social previews and select2.
* Fixes a bug where the link suggestions wouldn't work when the insights block was disabled.
* Includes every change in [Yoast SEO 4.0.2](/changelog/yoast-seo/4.0.2/).

## 4.0.1

Release date: 2016-12-14

* Fixes a JavaScript error when editing pages in the admin, this fixes conflicts with page builders.
* Fixes an uncaught (in promise) error when using the prominent words in combinations with Fusion builder or Divi themes.
* Adds link suggestions meta box to pages.
* Fixes a bug where prominent words would be saved too often when editing a post.

## 4.0

Release date: 2016-12-13

* Adds a metabox "Yoast internal linking" that contains link suggestions for the current post.
* Adds import functionality for Safe Redirect Manager.
* Adds import support for Simple 301 Redirects.
* Fixes import messaging when importing redirects.
* .htaccess import no longer overwrites the real htaccess file.
* .htaccess import properly imports all redirects.
* .htaccess import properly imports redirects with quotes.
* Fixes a bug where post format archives showed up in sitemap when disabled.
* Fixes a bug where an old update notice would not be removed.
* Fixes a bug where keywords with periods where not highlighted in the snippet.
* Includes every change in [Yoast SEO 4.0](/changelog/yoast-seo/4.0/).

## 3.9.0

Release date: 2016-11-29

* Improves the title updates in the social previews.
* Fixes a bug where the wrong URLs were used in redirect notices.
* Includes every change in [Yoast SEO 3.9.0](/changelog/yoast-seo/3.9/).

## 3.8.0

Release date: 2016-11-08

* Fixes a bug where keyword tabs didn't have a correct screen reader text.
* Fixes a bug where certain translations weren't translatable, props [Pedro Mendonça](https://github.com/pedro-mendonca)
* Removes React debugging tools from eventual build JavaScript files.
* Includes every change in [Yoast SEO 3.8.0](/changelog/yoast-seo/3.8/).

## 3.7.2

Release date: 2016-10-20

* Includes every change in [Yoast SEO 3.7.1](/changelog/yoast-seo/3.7.1/).

## 3.7.1

Release date: 2016-10-11

* Adds a message when no prominent words were detected in the text.

## 3.7.0

Release date: 2016-10-11

* Adds an insights section to the Yoast SEO metabox that shows authors the most prominent words in their text.
* Adds a validation to check if the origin url in a redirect contains the subdirectory in case WordPress is installed in a subdirectory.
* Improved accessibility of the redirects manager.
* Fixes a bug where some form fields in the import and export tools were missing labels.
* Makes the redirects new rows action links translatable.
* Fixes a PHP Warning when hitting 301 redirect on subdomain multisites.
* Fixes a bug where the Twitter preview would no longer work when Facebook is disabled in Social.
* Includes every change in [Yoast SEO 3.7.0](/changelog/yoast-seo/3.7/).

## 3.6.1

Release date: 2016-10-03

#### Bugfixes

* Fixes a bug where the admin bar would still show advanced settings when the advanced settings were disabled.

## 3.6

Release date: 2016-09-27

* Includes every change in [Yoast SEO 3.6.0](/changelog/yoast-seo/3.6/).

## 3.5.2

Release date: 2016-09-08

* Fixes a JavaScript error that was thrown from redirect notifications when attempting to edit the redirect destination. These notifications are thrown whenever a slug is edited or when a post or term is deleted.

## 3.5.1

Release date: 2016-09-07

* Fixes a fatal error when network activating.

## 3.5.0

Release date: 2016-09-07

 
* Includes every change in [Yoast SEO 3.5.0](/changelog/yoast-seo/3.5/).
* Fixes the slug change and redirects in the quick edit for posts and terms.
* Fixes title on the redirect settings page.

## 3.4.2

Release date: 2016-08-08

* Includes every change in [Yoast SEO 3.4.2](/changelog/yoast-seo/3.4.2/).

## 3.4.1

Release date: 2016-08-02

* Security hotfix: includes every change in [Yoast SEO 3.4.1](/changelog/yoast-seo/3.4.1/).

## 3.4.0

Release date: 2016-07-19

* Includes every change in [Yoast SEO 3.4.0](/changelog/yoast-seo/3.4/).
* Visually improves the redirect dialog by using an overlay.
* Fixes a bug where a trailing slash was added when redirecting to a file.
* Fixes a fatal JavaScript error for the featured image on attachment edit pages.

## 3.3.3

Release date: 2016-06-30

* Includes every change in Yoast SEO core 3.3.3 and 3.3.4, see the [core changelog](https://wordpress.org/plugins/wordpress-seo/#developers).

## 3.3.2

Release date: 2016-06-21

* Includes every change in [Yoast SEO 3.3.2](/changelog/yoast-seo/3.3.2/).

## 3.3.1

Release date: 2016-06-15

* Fixes a bug with redirects on a subsite in a multisite installation, props [nicholas-eden](https://github.com/nicholas-eden).
* Fixes a bug where the tabs inside the metabox weren't aligned properly.
* Includes every change in [Yoast SEO 3.3.1](/changelog/yoast-seo/3.3.1/).

## 3.3.0

Release date: 2016-06-14

* Add author name support to the social previews.
* Add a tab inside the help center to contact support, this replaces the question mark at the bottom right of the page.
* Fixes a bug where the redirects couldn't be saved to the .htaccess in certain scenarios.
* Fixes a bug where subdomains would be stripped from target URLs in the redirects.
* Fixes a bug where the Redirection import wasn't present.
* Includes every change in [Yoast SEO 3.3.0](/changelog/yoast-seo/3.3/).

## 3.2.5

Release date: 2016-05-06

* Fixes "undefined index" notices when Facebook and/or Twitter have been disabled in settings.
* Fixes a bug when writing 4xx redirects into the .htaccess file on Apache.
* Includes every change in [Yoast SEO 3.2.5](/changelog/yoast-seo/3.2.5/).

## 3.2.4

Release date: 2016-04-28

* Fixes a regression where the post URL would be numerical when no post title was set.
* Fixes an issue that would cause notifications not to be dismissed even though they should be.
* These changes bring Yoast SEO Premium in line with Yoast SEO free 3.2.4.

## 3.2.2

Release date: 2016-04-21

* Fixes a bug where notification for a deleted post wasn't shown.
* Includes every change in [Yoast SEO 3.2.3](/changelog/yoast-seo/3.2.3/).

## 3.2.1

Release date: 2016-04-20

* Includes every change in [Yoast SEO 3.2.1](/changelog/yoast-seo/3.2.1/).

## 3.2.0

Release date: 2016-04-20

* Introduces social previews, you can now see what your posts will look like when they are shared on Facebook and Twitter.
* The previews will automatically show you when your image is too small.
* You can use all replace variables you are used to in the Facebook and Twitter previews.
* Removes the tutorial video page, the videos are now available on every tab.
* Fixes a bug where Yoast SEO Premium would fatal when activating while Yoast SEO was active.
* Fixes a bug where the home URL wasn't correctly stripped from the redirect old URL.
* Fixes a bug where clicking the 'Update now' button on the plugin page didn't update correctly.
* Includes every change in [Yoast SEO 3.2.0](/changelog/yoast-seo/3.2/).

## 3.1.3

Release date: 2016-03-23

* Fixes a few bugs related to term slugs that were altered by our plugin after they were saved. This especially caused issues for terms with parents. We will simply not touch term slugs anymore until the way terms are saved is fixed in WordPress, see also [https://core.trac.wordpress.org/ticket/22293](https://core.trac.wordpress.org/ticket/22293).
* Fixes a bug where we would create redirects if nav menu items were edited.
* Fixes a bug where redirects to urls with url parameters got appended with a slash.
* Fixes a bug where adding a parent to a page would cause the slug of that page to detected by us as non-unique and incremented with a number.
* Fixes a bug where the AJAX request for creating redirects in the search console integration was broken for search console issues for which a 4xx redirect already exists.
* Merge with [Yoast SEO 3.1.2](/changelog/yoast-seo/3.1.2/).

## 3.1.2

Release date: 2016-03-08

* Fixes a bug where PHP redirects were still broken on servers that disable accessing the server input by making use of the filter extension.
* Merge with [Yoast SEO 3.1.1](/changelog/yoast-seo/3.1.1/).

## 3.1.1

Release date: 2016-03-02

* Fixes a bug where PHP redirects were broken.
* Fixes a bug where users could (temporarily) lose their redirects if our upgrade routine would for some reason not be triggered while updating to versions greater than 3.0.7
* Fixes a bug where slashes were shown in the redirect manager for a redirect without a target url (ie. 410)
* Fixes a Fatal error that occurred when switching from Free to Premium.

## 3.1

Release date: 2016-03-01

* Made PHP redirects faster and more efficient.
* Added an interface to easily serve 410 (content deleted) headers for posts you have just deleted.
* Added support for creating 451 (legal takedown) headers in the redirect manager.
* Improved existing validations, ensuring redirects are complete and unique.
* Added a validation error that checks for a redirect loop.
* Added validation warnings for the following cases:
  * when a redirect points to an url that is redirected.
  * when a redirect point to a url that cannot be resolved.
  * when a redirect points to a url that doesn't return a 200 OK status code.
* Changed the interface for inline editing of redirects to resemble the redirect form used to add redirects.
* Fixes a possible fatal error on update.
* Replaced checkboxes and radio buttons with toggles on the Premium settings pages.
* Makes sure post / term slugs uniqueness checks also take into account redirects.
* Makes sure redirected are redirected both with and without trailing slash.
* Takes the WP permalink structure into account in deciding if we should redirect to a slug with or without trailing slash.
* Makes sure links to our knowledge base open in a new window.
* Added a few knowledge base suggestions to our support beacon on the redirects page.
* Merge with [Yoast SEO 3.1](/changelog/yoast-seo/3.1/).

## 3.0.7

Release date: 2015-12-23

* Merge with [Yoast SEO 3.0.7](/changelog/yoast-seo/3.0.7/).

## 3.0.6

Release date: 2015-12-01

* Merge with [Yoast SEO 3.0.6](/changelog/yoast-seo/3.0.6/).

## 3.0.5

Release date: 2015-12-01

* Fixed performance issues in custom fields integration.
* Merge with [Yoast SEO 3.0.5](/changelog/yoast-seo/3.0.5/).

## 3.0.4

Release date: 2015-11-25

* Merge with [Yoast SEO 3.0.4](/changelog/yoast-seo/3.0.4/).

## 3.0.3

Release date: 2015-11-19

* Merge with [Yoast SEO 3.0.3](/changelog/yoast-seo/3.0.3/).

## 3.0.2

Release date: 2015-11-19

* Merge with [Yoast SEO 3.0.2](/changelog/yoast-seo/3.0.2/).

## 3.0.1

Release date: 2015-11-18

* Merge with [Yoast SEO 3.0.1](/changelog/yoast-seo/3.0.1/).

## 3.0

Release date: 2015-11-18

* Merge with [Yoast SEO 3.0](/changelog/yoast-seo/3.0/), including the realtime content analysis tool and social settings for taxonomies.
* Added possibility to analyze multiple keywords per post/page.
* Added support beacon to all the Yoast SEO settings pages, allowing users to ask for support straight from their WordPress backends.

## 2.3.5

Release date: 2015-09-16

* Merge with [Yoast SEO 2.3.5](/changelog/yoast-seo/2.3.5/)

## 2.3.4

Release date: 2015-08-06

* Merge with [Yoast SEO 2.3.4](/changelog/yoast-seo/2.3.4/)

## 2.3.3

Release date: 2015-08-06

* Added a filter `wpseo_hide_version` that allows webmasters to hide the Yoast SEO Premium version number in the debug marker.
* Merge with [Yoast SEO 2.3.3](/changelog/yoast-seo/2.3.3/)

## 2.3.2

Release date: 2015-07-23

* Merge with [Yoast SEO 2.3.2](/changelog/yoast-seo/2.3.2/)

## 2.3.1

Release date: 2015-07-22

* Fixes a bug where the .htaccess redirect import was no longer available.
* Fixes a bug where upgrading to version 2.3 would occasionally cause WSOD's on both admin and frontend. We were unable to pinpoint the exact conflicting plugins and themes, but we are quite confident it was caused by us using, and others hooking into, WP_Query too early.
* Merge with [Yoast SEO 2.3.1](/changelog/yoast-seo/2.3.1/)

## 2.3

Release date: 2015-07-21

* Renamed plugin to "Yoast SEO Premium"
* Fixed compatibility issue with Post type order plugin.
* Merge with [Yoast SEO 2.3](/changelog/yoast-seo/2.3/)

## 2.2.2

Release date: 2015-06-17

* Fixed a bug that would create unnecessary (and sometimes even faulty) redirects.
* Added a Japanese translation and updated several other languages.

## 2.2.1

Release date: 2015-06-11

* Merge with [Yoast SEO 2.2.1](/changelog/yoast-seo/2.2.1/)

## 2.2

Release date: 2015-06-10

* Adds an X-Redirect-By header to redirects that were created using WordPress SEO Premium. Works for all PHP redirects and regular NGINX redirects. Doesn't work for Apache.
* Makes sure all AJAX notices become dismissible.
* Makes sure the redirect notice also shows the old and new url.
* Fixes a bug where the link in the redirect notice was not clickable in some cases.
* Fixes a bug where we offered the user the possibility to undo creating a redirect that was never created in the first place.
* Fixes a bug where clicking a link to our knowledge base about redirect types triggered a notice instead of taking the user to the right page.
* Fixes a bug where in some cases no tab was selected after reloading the crawl issues in the GWT settings.
* Fixes a bug where automatic redirects where being created for unpublished posts.
* Fixes a bug where automatic redirects where not being created on slug change when using quick edit for both posts and terms.
* Fixes a bug where where automatic redirects where not being created on slug change for custom taxonomies.
* Fixes a bug where a slug change could falsely be detected and redirected in case of a term update in the context of a post update
* Merge with [Yoast SEO 2.2](/changelog/yoast-seo/2.2/)

## 2.1.1

Release date: 2015-04-21

* Merge with [Yoast SEO 2.1.1](/changelog/yoast-seo/2.1.1/)

## 2.1

Release date: 2015-04-20

* Merge with WordPress SEO core 2.1

## 2.0.1

Release date: 2015-04-01

* Merge with WordPress SEO core 2.0.1

## 2.0

Release date: 2015-03-26

* Merge with WordPress SEO core 2.0
* Made the version number for the Premium plugin the same as for the Free plugin to avoid confusion.
* Contains several performance improvements, making the plugin much faster.

## 1.5.3

Release date: 2015-03-11

* Security hotfix: Merge with [Yoast SEO 1.7.4](/changelog/yoast-seo/1.7.4/).

## 1.5.2.2

Release date: 2015-02-23

* Merge with WordPress SEO core 1.7.3.2

## 1.5.2.1

Release date: 2015-02-19

* Merge with WordPress SEO core 1.7.3.1

## 1.5.2

Release date: 2015-02-17

* Added the possibility to add 410 status to redirects.
* Added a few validations to prevent circular redirects.
* Reuses translations from the free version of this plugin, thereby dramatically reducing the amount of strings that need to be translated for the premium plugin.
* Merge with WordPress SEO core 1.7.3

## 1.5.1

Release date: 2014-11-26

* Security hotfix: Merge with [Yoast SEO 1.7.1](/changelog/yoast-seo/1.7.1/).

## 1.5

Release date: 2014-11-18

* Merge with WordPress SEO core 1.7
* Fixes a bug where authentication with Google Webmaster Tools would fail silently.
* Fixes a bug where redirects weren't written to _.htaccess_.
* Added filters for hiding redirects notifications.

## 1.4.3

Release date: 2014-10-08

* Merge with WordPress SEO core 1.6.3

## 1.4.2

Release date: 2014-10-08

* Merge with WordPress SEO core 1.6.2
* Implement new filter for issue types on the Google Webmaster Tools issues screen

## 1.4.1

Release date: 2014-09-16

* Merge with WordPress SEO core 1.6.1

## 1.4

Release date: 2014-09-09

* Merge with WordPress SEO core 1.6

## 1.3.5

Release date: 2014-08-26

* Merge with WordPress SEO core 1.5.6, updated for WP 4.0

## 1.3.4

Release date: 2014-08-15

* Fix incomplete merge with WordPress SEO core to 1.5.5.3

## 1.3.3

Release date: 2014-08-14

* Updated WordPress SEO core to 1.5.5.3

## 1.3.2

Release date: 2014-08-14

* Fixed bug in core WordPress SEO that made SEO icon value wrong.
* Updated WordPress SEO core to 1.5.5.2

## 1.3.1

Release date: 2014-08-14

* Fix versioning issue

## 1.3

Release date: 2014-08-14

Contains all the changes done in WordPress SEO core, it's now equal to [Yoast SEO 1.5.5.1](/changelog/yoast-seo/1.5.5.1/).
This release adds a full set of Video Tutorials for both editors and the WP SEO settings, available in the WordPress admin:
<img class="alignnone size-large wp-image-201747" src="https://yoast.com/app/uploads/2014/01/video-tutorials-550x269.png" alt="video tutorials" width="550" height="269" />

#### Other enhancements

* The bulk title and bulk description editor pages are merged into one page.
* Added a feature to define custom fields that are taken into calculation for page analysis:<br /><img class="alignnone size-large wp-image-201742" src="https://yoast.com/app/uploads/2014/01/add-custom-fields-550x313.png" alt="add custom fields" width="550" height="313" />
* Give possibility to create a redirect when a post/page is trashed.
* Give possibility to delete a redirect when a post/page is restored.

#### Bugfixes

* Values for redirects will be trimmed, preventing invalid redirects.
* Fixed pagination on the redirects page.
* Fixed screen options on the redirects page.

## 1.2.2

Release date: 2014-07-04

* Added link to Yoast Knowledge Base to regex redirects.
* Fixed bug when creating redirects from Webmaster Tools.

## 1.2.1

Release date: 2014-06-06

* Fixed a REGEX redirect type bug that prevented REGEX redirects from working.
* Fixed a bug involving the &amp; sign in redirects.

## 1.2.0

Release date: 2014-06-03

* The redirect type (HTTP code) can now set per redirect.
* Redirects can now be imported from the .htaccess file.
* Redirects can now be written to the .htaccess file.
* A redirect is automatically added when a post slug change.
* The possibility to add a redirect is offered when a post is deleted.
* A redirect is automatically added when a category/term slug change.
* The possibility to add a redirect is offered when a category/term is deleted.
* Added support to redirect URL's with special characters.
* Response code of redirects is now checked while adding redirects to avoid incorrect redirects.
* Created a Yoast overlay for a more user friendly way of displaying errors.
* Implemented autoloader to enhance plugin performance.
* Updated WordPress SEO core to 1.5.3.3.

## 1.1.3

Release date: 2014-05-22

* Updated WordPress SEO core to 1.5.3.2

## 1.1.2

Release date: 2014-04-25

* Fixed notices when fetching remote crawl issues and there are now crawl issues from remote.
* Updated WordPress SEO core to 1.5.2.8

## 1.1.1

Release date: 2014-04-15

* Updated WordPress SEO core to 1.5.2.7

## 1.1.0

Release date: 2014-04-04

* Updated WordPress SEO core to 1.5.x
* Google Webmaster Tools crawl issues are now cached decreasing load time of issues dramatically.
* Google Webmaster Tools profile can now manually be selected.
* Added 'not redirected' filter to crawl issues table.
* Added option to ignore crawl issues.
* Added import option from Redirection plugin.
* Added a redirect link to WordPress toolbar on 404 pages.
* Added support for REGEX redirects.

## 1.0.8

Release date: 2014-03-21

* Updated WordPress SEO core to 1.5.2.5

## 1.0.7

Release date: 2014-03-14

* Updated WordPress SEO core to 1.5.2.2

## 1.0.6

Release date: 2014-03-12

* Updated WordPress SEO core to 1.5.2.1

## 1.0.5

Release date: 2014-03-11

* Updated WordPress SEO core to 1.5.2

## 1.0.4

Release date: 2014-03-11

* Updated WordPress SEO core to 1.5.0

## 1.0.3

Release date: 2014-02-26

* Fixed an incorrect constant define.
* Updated WordPress SEO core to 1.4.25.
* Now using the correct file reference (`WPSEO_FILE`) in main WPSEO file.

## 1.0.2

Release date: 2014-02-18

* Fixed a bug that prevented options on the WPSEO dashboard from saving.
* Updated WordPress SEO core to 1.4.24.

## 1.0.1

Release date: 2014-01-31

* Remove dependency on PHP 5.3 function DateTime `::getTimestamp()` so plugin works on PHP 5.2 installs too.

## 1.0

Release date: 2014-01-23

* Initial release.
