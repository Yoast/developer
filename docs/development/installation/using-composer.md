---
id: using-composer
title: "Yoast SEO: Install using Composer"
sidebar_label: Using Composer
---

[Composer](https://getcomposer.org/) is the PHP dependency manager. If you run a Composer-managed WordPress site, you can pull Yoast SEO and Yoast SEO Premium in as Composer dependencies.

Working on Yoast SEO itself rather than consuming it? See the [contributor setup](/development/environment/setup) instead.

## Requirement: your project must register a Composer autoloader

The Composer-distributed Yoast SEO package does not ship its own `vendor/autoload.php`. Yoast SEO's classes are loaded through your project's root autoloader, which must be registered before WordPress loads regular plugins. In practice this means a line equivalent to:

```php
require_once __DIR__ . '/vendor/autoload.php';
```

Most Composer-managed WordPress stacks already include such a line. If yours doesn't, add the line to `wp-config.php` (before `require_once ABSPATH . 'wp-settings.php';`), to your scaffold's pre-WP bootstrap file, or to a small must-use plugin, which WordPress loads before regular plugins. `__DIR__` is the directory of the file that contains the line, so adjust the path to point to the `vendor/autoload.php` file in the root of your project.

If no autoloader is registered, Yoast SEO detects this on the first admin request, displays a *"plugin installation is incomplete"* notice and deactivates itself. Yoast SEO Premium has no such check: without an autoloader, loading Premium causes a PHP fatal error, because PHP can't find the Premium classes.

## Yoast SEO

From the **root of your Composer-managed WordPress project**:

```shell
composer require yoast/wordpress-seo
```

The package is routed to `wp-content/plugins/wordpress-seo/`.

## Yoast SEO Premium

Premium is distributed via Yoast's private Composer repository at `https://my.yoast.com/packages/`. You will need a Composer install token from your MyYoast account.

```shell
composer config -g http-basic.my.yoast.com token <your-token>
composer config repositories.my-yoast composer https://my.yoast.com/packages/
composer require yoast/wordpress-seo-premium
```

This installs Yoast SEO Premium and Yoast SEO (which Premium depends on) into `wp-content/plugins/`. Premium relies on the same project-level autoloader as Yoast SEO. For details, see the [autoloader requirement](#requirement-your-project-must-register-a-composer-autoloader).

## Updating

```shell
composer update
```

Composer tracks the resolved state in `composer.lock`. Commit `composer.lock` so every environment installs the same versions.

:::caution

Updating Composer dependencies is a delicate process and may introduce regressions. Always test before committing an updated `composer.json` / `composer.lock`.

:::
