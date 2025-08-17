let mix = require("laravel-mix");
const path = require("path");
const sassSrc = "./resources/css/sass";
const jsSrc = "./resources/js/src";
const cssDist = "./resources/css/dist";
const jsDist = "./resources/js/dist";
let tailwindcss = require("tailwindcss");
const argv = require("yargs").argv;

// hmr settings
mix.options({
  legacyNodePolyfills: true,
  hmrOptions: {
    host: "127.0.0.1",
    port: 8081,
  },
});

mix.webpackConfig({
  resolve: {
    fallback: { path: require.resolve("path-browserify") },
  },
});

mix.disableSuccessNotifications();

/**
 * Directory Aliases
 */
mix.webpackConfig({
  resolve: {
    alias: {
      "@app": path.resolve(__dirname, "./resources/js/src/app/"),
      "@models": path.resolve(__dirname, "./resources/js/src/app/store/models/"),
      "@ui": path.resolve(__dirname, "./resources/js/src/app/components/ui/"),
      "@sass": path.resolve(__dirname, "./resources/css/sass/"),

      // mockups paths
      "@mockup": path.resolve(__dirname, "./resources/js/src/mockup/front-end/"),
      "@mockup-admin": path.resolve(__dirname, "./resources/js/src/mockup/admin/"),

      // website paths
      "@website": path.resolve(__dirname, "./resources/js/src/website/front-end/"),
      // website paths
      "@website-admin": path.resolve(
        __dirname,
        "./resources/js/src/website/admin/"
      ),
    },
  },
});

/*
|--------------------------------------------------------------------------
| CSS Assets
|--------------------------------------------------------------------------
*/
if (!argv || !argv.env || !argv.env.exclude_css) {
  mix
    .sass(sassSrc + "/project-huddle.scss", cssDist + "/project-huddle.css")
    .options({
      processCssUrls: false,
      postCss: [tailwindcss("./tailwind.config.js")],
    });

  mix.sass(
    sassSrc + "/project-huddle-admin.scss",
    cssDist + "/project-huddle-admin.css"
  );

  mix.sass(
    sassSrc + "/ph-extensions-admin.scss",
    cssDist + "/ph-extensions-admin.css"
  );

  mix.sass(
    sassSrc + "/ph-user-settings.scss",
    cssDist + "/ph-user-settings.css"
  );

  mix
    .sass(
      sassSrc + "/project-huddle-setup.scss",
      cssDist + "/project-huddle-setup.css"
    )
    .options({
      processCssUrls: false,
      postCss: [tailwindcss("./tailwind.config.js")],
    });

  mix
    .sass(
      sassSrc + "/ph-website-comments.scss",
      cssDist + "/ph-website-comments.css"
    )
    .options({
      processCssUrls: false,
      postCss: [tailwindcss("./tailwind.config.js")],
    });

  mix
    .sass(sassSrc + "/ph-dashboard.scss", cssDist + "/ph-dashboard.css")
    .options({
      processCssUrls: false,
      postCss: [tailwindcss("./tailwind.config.js")],
    });

  mix.sass(
    sassSrc + "/ph-website-admin.scss",
    cssDist + "/ph-website-comments-admin.css"
  );

  mix.sass(
    sassSrc + "/ph-website-comments-parent.scss",
    cssDist + "/ph-website-comments-parent.css"
  );

  mix.sass(
    sassSrc + "/token-generator/main.scss",
    cssDist + "/ph-key-pair.css"
  );

  mix.sass(
    sassSrc + "/project-huddle-shortcodes.scss",
    cssDist + "/project-huddle-shortcodes.css"
  );
}

/*
|--------------------------------------------------------------------------
| Javascript Assets
|--------------------------------------------------------------------------
*/
mix
  .js(jsSrc + "/mockup/front-end/main.js", jsDist + "/project-huddle.js")
  .vue();
mix
  .js(jsSrc + "/mockup/admin/main.js", jsDist + "/project-huddle.admin.js")
  .vue();
mix
  .js(jsSrc + "/shortcodes/main.js", jsDist + "/project-huddle-shortcodes.js")
  .vue();
mix
  .js(jsSrc + "/dashboard/main.js", jsDist + "/project-huddle-dashboard.js")
  .vue();
mix.js(jsSrc + "/wizard/main.js", jsDist + "/project-huddle-setup.js").vue();
mix.js(jsSrc + "/components/main.js", jsDist + "/ph-components.js").vue();
mix.babel(jsSrc + "/upgrades/main.js", jsDist + "/ph-upgrade-handler.js").vue();
mix.babel(jsSrc + "/token-generator/main.js", jsDist + "/ph-key-pair.js").vue();
mix
  .js(jsSrc + "/website/front-end/main.js", jsDist + "/ph-website-comments.js")
  .vue();
mix
  .js(
    jsSrc + "/website/admin/main.js",
    jsDist + "/ph-website-comments-admin.js"
  )
  .vue();
