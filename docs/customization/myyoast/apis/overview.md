---
id: overview
title: "MyYoast: API overview"
sidebar_label: Overview
description: The public APIs of MyYoast, who can use them, and their OpenAPI specifications.
---

MyYoast is where customers manage their Yoast account, subscriptions, and sites. These are its APIs, and who can use them. Each API links to its OpenAPI specification, which you can explore in your browser.

| API | Description | Availability |
| --- | --- | --- |
| [Account API](https://my.yoast.com/api/spec/account) | Manage your own MyYoast account. You can currently activate and deactivate your subscriptions on your sites, up to 100 at a time. There's more to come. | Everyone with a MyYoast account, using a [personal access token](https://my.yoast.com/personal-access-tokens) |
| [Provisioning API](https://my.yoast.com/api/spec/provisioning) | Create and manage subscriptions for your customers. See our [Subscription API guide](subscription-api.md). | Yoast partners |
| [OAuth API](https://my.yoast.com/api/spec/oauth) | The OAuth 2.0 and OpenID Connect endpoints of MyYoast. | First-party clients like Yoast SEO; currently not accepting third-party clients |
| [AEO Agent API](https://my.yoast.com/api/spec/aeo) | Analyze how well AI assistants can find and quote a site (answer engine optimization), and read the resulting scores and findings. | Closed alpha |

You can also browse [all public APIs in one specification](https://my.yoast.com/api/spec).

To download a specification, for example to generate a client, add `.json` or `.yaml` to its URL: `https://my.yoast.com/api/spec/account.json`.
