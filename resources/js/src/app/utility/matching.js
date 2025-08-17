import diff_match_patch from "diff-match-patch";
import { toNode } from "simple-xpath-position";
import _get from "lodash.get";
import "promise-polyfill/src/polyfill";
let URL = require("url-parse");
var platform = require("platform");
import { fromNode } from "simple-xpath-position";
import { __ } from "@app/utility/translation-functions";

// how similar strings need to
let accuracy = ph.hooks.applyFilters("position_accuracy", 0.7);

export function clickedLocationData({ element, pageX, pageY, isNew = true }) {
  if (!element) {
    return;
  }

  let $element = jQuery(element);

  // make sure it's not a tag within an embedded svg
  if ($element.closest("svg").length) {
    element = $element.closest("svg")[0];
    console.log("is svg");
  }

  // get relative click position on element (where click occurred on element)
  let elementXpos = pageX - $element.offset().left,
    elementYpos = pageY - $element.offset().top;

  let xPath;
  try {
    xPath = fromNode(element, ph.parent.body[0]);
  } catch (e) {
    console.error(e);
    xPath = "";
  }
  
  return {
    ...{
      path: getCSSParents(element).join(" > "),
      xPath,
      html: element.outerHTML,
      x: parseFloat(pageX),
      y: parseFloat(pageY),
      pageX: parseFloat(Math.max(0, pageX) / ph.parent.window.outerWidth()),
      pageY: parseFloat(Math.max(0, pageY) / ph.parent.document.outerHeight()),
      relativeX: parseFloat(relativeX(elementXpos, $element)),
      relativeY: parseFloat(relativeY(elementYpos, $element)),
      screenPosition: [
        parseFloat(screenX / ph.parent.window.outerWidth()),
        parseFloat(screenY / ph.parent.window.outerHeight()),
      ],
    },

    ...(isNew
      ? {
          page_title: window.parent.document.title,
          page_url: window.parent.location.href
            .toString()
            .replace(window.parent.location.hash, ""),
          resX: ph.parent.window.outerWidth(),
          resY: ph.parent.window.outerHeight(),
          browser: platform.name,
          browserVersion: parseInt(platform.version),
          browserOS: platform.os.toString(),
        }
      : {}),
  };
}

export function clickedElementData(e) {
  let element = e.target ? e.target : e;

  // make sure it's not a tag within an embedded svg
  if (jQuery(element).closest("svg").length) {
    element = jQuery(element).closest("svg")[0];
  }

  var xpos = 0,
    ypos = 0,
    elementXpos = 0,
    elementYpos = 0,
    screenX = 0,
    screenY = 0;

  var htmlOffset =
    parseInt(ph.parent.html.css("padding-top")) +
    parseInt(ph.parent.html.css("margin-top"));

  // if click event, calculate offsets
  if (typeof e !== "undefined" && e) {
    xpos = e.pageX ? e.pageX : e.originalEvent.touches[0].pageX;
    ypos = e.pageY ? e.pageY : e.originalEvent.touches[0].pageY;
    screenX = e.clientX ? e.clientX : e.originalEvent.touches[0].clientX;
    screenY = e.clientY ? e.clientY : e.originalEvent.touches[0].clientY;
    elementXpos = xpos - jQuery(element).offset().left;
    elementYpos = ypos - jQuery(element).offset().top;
  }

  if (htmlOffset) {
    ypos = ypos - htmlOffset;
  }

  return {
    page_title: window.parent.document.title,
    page_url: window.parent.location.href
      .toString()
      .replace(window.parent.location.hash, ""),

    x: parseFloat(xpos), // set left click position
    y: parseFloat(ypos), // set top click position

    // store relative position on page for backup
    pageX: parseFloat(Math.max(0, xpos) / ph.parent.window.outerWidth()),
    pageY: parseFloat(Math.max(0, ypos) / ph.parent.document.outerHeight()),

    elementX: parseFloat(elementXpos),
    elementY: parseFloat(elementYpos),

    // store relative click position on element
    relativeX: parseFloat(relativeX(elementXpos, jQuery(element))),
    relativeY: parseFloat(relativeY(elementYpos, jQuery(element))),

    path: getCSSParents(element).join(" > "),
    xPath: fromNode(element, ph.parent.body[0]),
    html: element.outerHTML,
    resX: ph.parent.window.outerWidth(),
    resY: ph.parent.window.outerHeight(),
    screenPosition: [
      parseFloat(screenX / ph.parent.window.outerWidth()),
      parseFloat(screenY / ph.parent.window.outerHeight()),
    ],
    browser: platform.name,
    browserVersion: parseInt(platform.version),
    browserOS: platform.os.toString(),
  };
}

/**
 * Get relative X coordinate
 * @param xpos
 * @param element
 * @returns {number}
 */
export function relativeX(xpos, element) {
  var width = element.outerWidth();
  return xpos / width;
}

/**
 * Get relative Y coordinate
 * @param ypos
 * @param element
 * @returns {number}
 */
export function relativeY(ypos, element) {
  var height = element.outerHeight();
  return ypos / height;
}

export function matchElement(data) {
  return new Promise((resolve, reject) => {
    try {
      var path = _.unescape(data.path);
      var lastPath = path.substring(path.lastIndexOf(">") + 1);
      var path_split = path.split(" > ");
      var parentHtml = _.unescape(data.html);
      var result = false;
      data.estimated = false;
    } catch (err) {
      console.error(err);
    }

    let strategy,
      orphaned = false,
      estimated = true;

    if (data.pageX > 0 && data.pageY > 0) {
      strategy = {
        slug: "screen",
        rendered: __("Screen Position", "project-huddle"),
        description:
          __(
            "The original screen selector timed out, so a screen position is being used",
            "project-huddle"
          ) +
          "(" +
          data.pageX.toFixed(4) * 100 +
          "%" +
          " x " +
          data.pageY.toFixed(4) * 100 +
          "%" +
          ")",
      };
    }

    // 250ms max timeout
    const timeout = setTimeout(function() {
      console.warn(
        "thread " + data.id + " timed out. Using screen position.",
        data
      );
      resolve({ result, strategy, estimated, orphaned });
    }, 250);

    // 1. do we have exact match? Use that!
    try {
      result = findElement(path, parentHtml);
    } catch (err) {
      // fail silently
      console.error(err);
      console.error(path);
    }

    if (result && result.length) {
      estimated = false;
      strategy = {
        slug: "exact-match",
        rendered: __("Exact Match", "project-huddle"),
        description: __(
          "The specific css selector was matched exactly.",
          "project-huddle"
        ),
      };
      clearTimeout(timeout);
      return resolve({ result, strategy, estimated, orphaned });
    }

    if (data.xPath) {
      result = jQuery(toNode(data.xPath, ph.parent.body[0]));
      if ( result && 
        result.is("#_projecthuddle-container") ||
        result.closest("#_projecthuddle-container").length
      ) {
        result = null;
      }
    }

    if (result && result.length) {
      result = jQuery(toNode(data.xPath, ph.parent.body[0]));
      var match = findSimilarPercentage(result, parentHtml);

      if (match > accuracy) {
        estimated = false;
        strategy = {
          slug: "xpath",
          rendered: __("xPath", "project-huddle"),
          description: __(
            "The content was found using an xPath which ignores class and ids uses only a tag hierarchy. Likely, classes and ids on the page have changed but structure has not.",
            "project-huddle"
          ),
          result: result.prop("outerHTML"),
        };
        clearTimeout(timeout);
        return resolve({ result, strategy, estimated, orphaned });
      }
    }

    // 3. Check just last selector on page with class (it has moved)
    // loop through and make sure it is accurate (80% match)
    result = findBestMatch(lastPath, parentHtml);

    if (result && result.length) {
      estimated = true;
      strategy = {
        slug: "last-selector",
        rendered: __("Last Selector", "project-huddle"),
        description:
          __(
            "The css class and tag was found on the page with matching content. Likely, the element was moved from it's original or parent selectors changed.",
            "project-huddle"
          ) +
          "(" +
          lastPath.trim() +
          ")",
        result: result.prop("outerHTML"),
      };
      clearTimeout(timeout);
      return resolve({ result, strategy, estimated, orphaned });
    }

    // 5. Go up dom tree until we can find some type of content match
    // go through all fuzzy matches
    for (var i = 0; i < path_split.length; i++) {
      result = findElement(
        path_split[path_split.length - i - 1],
        parentHtml,
        false
      );
      if (result && result.length) {
        estimated = true;
        strategy = {
          slug: "parent",
          rendered: __("Parents", "project-huddle"),
          description: __(
            "A match was found by bubbling up the dom tree, but is likely inaccurate.",
            "project-huddle"
          ),
          result: result.prop("outerHTML"),
        };
        clearTimeout(timeout);
        return resolve({ result, strategy, estimated, orphaned });
      }
    }

    // 6. Last resort, use screen relative positions.
    if (data.pageX > 0 && data.pageY > 0) {
      estimated = true;
      // // use relative as backup
      // data.x = ph.parent.body[0].scrollWidth * Math.min(1, data.pageX);
      // data.y = ph.parent.body[0].scrollHeight * Math.min(0.98, data.pageY);

      strategy = {
        slug: "screen",
        rendered: __("Screen Position", "project-huddle"),
        description:
          __(
            "The original css selector was not found, nor was the content found to be a close enough match on the page. An approximate screen position is used.",
            "project-huddle"
          ) +
          __("Position", "project-huddle") +
          ": (" +
          data.pageX.toFixed(4) * 100 +
          "%" +
          " x " +
          data.pageY.toFixed(4) * 100 +
          "%" +
          ")",
      };
      clearTimeout(timeout);
    } else {
      orphaned = true;
      clearTimeout(timeout);
    }

    return resolve({ result, strategy, estimated, orphaned });
  });
}

export function isHTML(str) {
  var a = document.createElement("div");
  a.innerHTML = str;

  for (var c = a.childNodes, i = c.length; i--; ) {
    if (c[i].nodeType == 1) return true;
  }

  return false;
}

export function matchContent(parentHtml) {
  var text = isHTML(parentHtml) ? jQuery(parentHtml).text() : parentHtml;

  // finds text in the body based on closes match
  var dmp = new diff_match_patch();
  dmp.Match_MaxBits = 999999;
  dmp.Match_Threshold = 9999999;

  var match = dmp.match_main(ph.parent.body.text(), text, 0);

  if (match) {
    var quote = ph.parent.body.text().substring(match, match + text.length);
    quote = quote
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    quote = quote.replace(/\n/g, "&para;");
  }

  return ph.parent.body.find(":contains(" + quote + ")");
}

/**
 * Get element classlist
 *
 * @param target
 * @returns {string}
 */
export function classList(target) {
  let classArray = [...target.classList];
  if (classArray.length) {
    return "." + classArray.join(".");
  }
}

/**
 * Get right arrow parents
 * i.e. body > div.some-class > {target}
 *
 * @param target Html element on page
 * @returns {Array} of parents
 */
export function getCSSParents(elem) {
  var idx, path, tagName;
  path = [];

  var wp_admin_bar = jQuery("#wpadminbar").length || jQuery(elem).closest("body").hasClass('admin-bar');

  while (
    (elem != null ? elem.nodeType : void 0) === Node.ELEMENT_NODE &&
    elem.tagName !== "BODY" &&
    elem.tagName !== "HTML" && elem.id !== 'page'
  ) {
    tagName = elem.tagName.replace(":", "\\:");
    idx =
      jQuery(elem.parentNode)
        .children(tagName)
        .index(elem) + 1;

    // tagname
    var entry = tagName.toLowerCase();

    // classname
    if (elem.className) {
      entry += classList(elem);
    }

    // id
    if (elem.id) {
      entry += "#" + elem.id.replace(/ /g, "#");
    }

    // nth-of-type if more than one
    if (idx > 1 && !wp_admin_bar) {
      entry += ":nth-of-type(" + idx + ")";
    }

    // css path
    path.push(entry);

    // set parent node
    elem = elem.parentNode;
  }

  return path.reverse();
}

/**
 * Get the best match on the page using html and path of clicked element.
 * Bubbles up to next element if nothing is found.
 *
 * @param path string CSS path of clicked element
 * @param html string InnerHTML of clicked element
 * @returns Dom result
 */
export function findElement(path = "", html, parentFuzzy = false) {
  // get parent fuzzy match
  if (!parentFuzzy && path) {
    parentFuzzy = ph.parent.document.find(
      path.replace(/(\[|\]|,|=|@)/g, "\\$1")
    );
  }

  var match = 0;
  var percentage = null;
  var result = false;
  var largest = false;

  // if there's matches in the dom (classes/tags are the same)
  if (parentFuzzy.length) {
    // pick best match based on content if more than one
    if (parentFuzzy.length > 1) {
      parentFuzzy.each(function() {
        match = findSimilarPercentage(this, html);
        // if match is better than previous
        if (match > percentage || percentage === null) {
          // return result if passes accuracy test
          if (match >= accuracy) {
            result = this; // use this item
            percentage = match; // update percentage to beat
          }
        }
      });
    } else {
        result = parentFuzzy;
    }
    return jQuery(result);
  }

  return false;
}

function findSimilarPercentage(domElement, html) {
  var parentElementHTML = jQuery(domElement)[0]
    .outerHTML.substring(0, 800)
    .replace(/\u2029/, "/r")
    .replace(/\u2028/, "/r");

  // find distance between both strings
  let match = levenshtein(
    _.escape(parentElementHTML).replace(/\s/g, ""),
    _.escape(html).replace(/\s/g, "")
  );
  // convert to percentage
  return 1 - match / Math.max(parentElementHTML.length, html.length);
}

/**
 * Find the best match between selectors and an html string
 * go through all fuzzy matches until we find a good match
 *
 * @param {string} selectors
 * @param {string} html
 */
export function findBestMatch(selector, html, domElements = false) {
  // find by selector
  if (selector) {
    var result = findElement(selector, html, false);
    if (result) {
      return result;
    }
  }
  // find by dom element
  if (domElements) {
    var dom_result = findElement(false, html, domElements);
    if (dom_result) {
      return dom_result;
    }
  }
}

/**
 * Find the difference between two strings using the
 * Levenshtein method
 *
 * @param a
 * @param b
 * @returns match distance
 */
export function levenshtein(a, b) {
  var tmp;
  if (a.length === 0) {
    return b.length;
  }
  if (b.length === 0) {
    return a.length;
  }
  if (a.length > b.length) {
    tmp = a;
    a = b;
    b = tmp;
  }

  var i,
    j,
    res,
    alen = a.length,
    blen = b.length,
    row = Array(alen);
  for (i = 0; i <= alen; i++) {
    row[i] = i;
  }

  for (i = 1; i <= blen; i++) {
    res = i;
    for (j = 1; j <= alen; j++) {
      tmp = row[j - 1];
      row[j - 1] = res;
      res =
        b[i - 1] === a[j - 1]
          ? tmp
          : Math.min(tmp + 1, Math.min(res + 1, row[j] + 1));
    }
  }
  return res;
}
