/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    "intro",
    {
      "type": "category",
      "label": "getting-started",
      "link": { "type": "generated-index" },
      "collapsed": false,
      "items": [
        "getting-started/prepare",
        {
          "type": "category",
          "label": "getting-started-install",
          "link": { "type": "generated-index" },
          "items": [
            "getting-started/install/docker-compose",
            "getting-started/install/fast-jar",
            "getting-started/install/1panel",
            "getting-started/install/flutter-app"
          ]
        }
      ]
    },
    {
      "type": "category",
      "label": "user-guide",
      "link": { "type": "generated-index" },
      "items": [
        "user-guide/common",
        "user-guide/attachments",
        "user-guide/attachment_drivers",
        "user-guide/subjects",
        "user-guide/subject-episodes-attachments",
        "user-guide/plugins",
        "user-guide/settings",
        "user-guide/users",
        "user-guide/collections",
        "user-guide/faq"
      ]
    },
    {
      "type": "category",
      "label": "developer-guide",
      "link": { "type": "generated-index" },
      "collapsed": false,
      "items": [
        "developer-guide/requirements",
        "developer-guide/architecture",
        "developer-guide/detailed-design",
        "developer-guide/data-model",
        "developer-guide/contribution-guide"
      ]
    },
    {
      "type": "category",
      "label": "v2",
      "collapsed": true,
      "items": [
        {
          "type": "category",
          "label": "App Interaction Design",
          "link": { "type": "doc", "id": "v2/app-interaction-design/index" },
          "collapsed": true,
          "items": [
            {
              "type": "category",
              "label": "Foundation",
              "collapsed": true,
              "items": [
                "v2/app-interaction-design/foundation/app-shell-and-navigation",
                "v2/app-interaction-design/foundation/responsive-layout-and-states"
              ]
            },
            {
              "type": "category",
              "label": "Authentication",
              "collapsed": true,
              "items": [
                "v2/app-interaction-design/authentication/login-and-server-connection"
              ]
            },
            {
              "type": "category",
              "label": "Subjects",
              "collapsed": true,
              "items": [
                "v2/app-interaction-design/subjects/subject-catalog-and-search",
                "v2/app-interaction-design/subjects/subject-detail",
                "v2/app-interaction-design/subjects/episode-browser"
              ]
            },
            {
              "type": "category",
              "label": "Collections",
              "collapsed": true,
              "items": [
                "v2/app-interaction-design/collections/collections-and-history"
              ]
            },
            {
              "type": "category",
              "label": "Media",
              "collapsed": true,
              "items": [
                "v2/app-interaction-design/media/video-player",
                "v2/app-interaction-design/media/music-and-audio"
              ]
            },
            {
              "type": "category",
              "label": "Readers",
              "collapsed": true,
              "items": [
                "v2/app-interaction-design/readers/comic-reader",
                "v2/app-interaction-design/readers/novel-reader"
              ]
            },
            {
              "type": "category",
              "label": "Account",
              "collapsed": true,
              "items": [
                "v2/app-interaction-design/account/profile-settings-update"
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "category",
      "label": "plugins",
      "link": { "type": "generated-index" },
      "items": [
        "plugins/common",
        "plugins/plugin-bgmtv",
        "plugins/plugin-pan115",
        "plugins/plugin-jellyfin",
        "plugins/plugin-mikan",
        "plugins/plugin-openlist"
      ]
    },
    "about"
  ]
};

module.exports = sidebars;
